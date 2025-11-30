import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';
import bcrypt from "bcryptjs";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// Legacy OAuth functions - kept for compatibility but not used
export async function upsertUser(user: any): Promise<void> {
  console.warn("[Database] OAuth upsertUser called but not implemented for custom auth");
}

export async function getUserByOpenId(openId: string) {
  console.warn("[Database] OAuth getUserByOpenId called but not implemented for custom auth");
  return undefined;
}

// Custom Authentication Functions

/**
 * Create a new user with hashed password
 */
export async function createUser(userData: {
  username: string;
  email: string;
  password: string;
  name?: string;
}): Promise<{ id: number; username: string; email: string; name: string | null }> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Check if user already exists
  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, userData.email))
    .limit(1);

  if (existingUser.length > 0) {
    throw new Error("User with this email already exists");
  }

  const existingUsername = await db
    .select()
    .from(users)
    .where(eq(users.username, userData.username))
    .limit(1);

  if (existingUsername.length > 0) {
    throw new Error("Username already taken");
  }

  // Hash password
  const passwordHash = await bcrypt.hash(userData.password, 10);

  // Insert user
  const result = await db.insert(users).values({
    username: userData.username,
    email: userData.email,
    passwordHash,
    name: userData.name || null,
    lastSignedIn: new Date(),
  });

  const userId = Number(result[0].insertId);

  return {
    id: userId,
    username: userData.username,
    email: userData.email,
    name: userData.name || null,
  };
}

/**
 * Authenticate user with email/username and password
 */
export async function authenticateUser(
  emailOrUsername: string,
  password: string
): Promise<{ id: number; username: string; email: string; name: string | null; role: string } | null> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Find user by email or username
  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, emailOrUsername))
    .limit(1);

  let user = result.length > 0 ? result[0] : null;

  // If not found by email, try username
  if (!user) {
    const usernameResult = await db
      .select()
      .from(users)
      .where(eq(users.username, emailOrUsername))
      .limit(1);
    user = usernameResult.length > 0 ? usernameResult[0] : null;
  }

  if (!user) {
    return null;
  }

  // Verify password
  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    return null;
  }

  // Update last signed in
  await db
    .update(users)
    .set({ lastSignedIn: new Date() })
    .where(eq(users.id, user.id));

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    name: user.name,
    role: user.role,
  };
}

/**
 * Get user by ID
 */
export async function getUserById(userId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Update user profile
 */
export async function updateUserProfile(
  userId: number,
  updates: { name?: string; avatar?: string }
) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db
    .update(users)
    .set({ ...updates, updatedAt: new Date() })
    .where(eq(users.id, userId));
}

/**
 * Password Reset Functions
 */
import { passwordResetTokens } from "../drizzle/schema";
import crypto from "crypto";

/**
 * Create a password reset token for a user
 */
export async function createPasswordResetToken(email: string): Promise<string | null> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Check if user exists
  const userResult = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (userResult.length === 0) {
    return null; // User not found
  }

  const user = userResult[0];

  // Generate a secure random token
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now

  // Delete any existing tokens for this user
  await db
    .delete(passwordResetTokens)
    .where(eq(passwordResetTokens.userId, user.id));

  // Create new token
  await db.insert(passwordResetTokens).values({
    userId: user.id,
    token,
    expiresAt,
  });

  return token;
}

/**
 * Verify password reset token and return user ID if valid
 */
export async function verifyPasswordResetToken(token: string): Promise<number | null> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db
    .select()
    .from(passwordResetTokens)
    .where(eq(passwordResetTokens.token, token))
    .limit(1);

  if (result.length === 0) {
    return null; // Token not found
  }

  const resetToken = result[0];

  // Check if token is expired
  if (resetToken.expiresAt < new Date()) {
    // Delete expired token
    await db
      .delete(passwordResetTokens)
      .where(eq(passwordResetTokens.id, resetToken.id));
    return null;
  }

  return resetToken.userId;
}

/**
 * Reset user password using a valid token
 */
export async function resetPassword(token: string, newPassword: string): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Verify token and get user ID
  const userId = await verifyPasswordResetToken(token);
  if (!userId) {
    return false;
  }

  // Hash new password
  const passwordHash = await bcrypt.hash(newPassword, 10);

  // Update user password
  await db
    .update(users)
    .set({ passwordHash, updatedAt: new Date() })
    .where(eq(users.id, userId));

  // Delete the used token
  await db
    .delete(passwordResetTokens)
    .where(eq(passwordResetTokens.token, token));

  return true;
}

CREATE TABLE `contests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`matchId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`contestType` enum('public','private','headtohead') NOT NULL DEFAULT 'public',
	`entryCode` varchar(20),
	`maxTeams` int NOT NULL,
	`currentTeams` int NOT NULL DEFAULT 0,
	`prizePool` int NOT NULL DEFAULT 0,
	`status` enum('open','full','live','completed','cancelled') NOT NULL DEFAULT 'open',
	`createdBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `contests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leaderboards` (
	`id` int AUTO_INCREMENT NOT NULL,
	`contestId` int NOT NULL,
	`teamId` int NOT NULL,
	`userId` int NOT NULL,
	`rank` int NOT NULL,
	`points` decimal(8,2) NOT NULL,
	`prize` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leaderboards_id` PRIMARY KEY(`id`),
	CONSTRAINT `contest_team_unique` UNIQUE(`contestId`,`teamId`)
);
--> statement-breakpoint
CREATE TABLE `match_players` (
	`id` int AUTO_INCREMENT NOT NULL,
	`matchId` int NOT NULL,
	`playerId` int NOT NULL,
	`isPlaying` boolean NOT NULL DEFAULT true,
	`runs` int NOT NULL DEFAULT 0,
	`ballsFaced` int NOT NULL DEFAULT 0,
	`fours` int NOT NULL DEFAULT 0,
	`sixes` int NOT NULL DEFAULT 0,
	`wickets` int NOT NULL DEFAULT 0,
	`ballsBowled` int NOT NULL DEFAULT 0,
	`runsConceded` int NOT NULL DEFAULT 0,
	`catches` int NOT NULL DEFAULT 0,
	`stumpings` int NOT NULL DEFAULT 0,
	`runOuts` int NOT NULL DEFAULT 0,
	`totalPoints` decimal(6,2) NOT NULL DEFAULT '0',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `match_players_id` PRIMARY KEY(`id`),
	CONSTRAINT `match_player_unique` UNIQUE(`matchId`,`playerId`)
);
--> statement-breakpoint
CREATE TABLE `matches` (
	`id` int AUTO_INCREMENT NOT NULL,
	`matchKey` varchar(100) NOT NULL,
	`title` varchar(255) NOT NULL,
	`shortTitle` varchar(100),
	`matchType` enum('test','odi','t20','t10','hundred') NOT NULL,
	`status` enum('upcoming','live','completed','cancelled') NOT NULL DEFAULT 'upcoming',
	`venue` varchar(255),
	`team1` varchar(100) NOT NULL,
	`team2` varchar(100) NOT NULL,
	`team1Logo` text,
	`team2Logo` text,
	`startTime` timestamp NOT NULL,
	`endTime` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `matches_id` PRIMARY KEY(`id`),
	CONSTRAINT `matches_matchKey_unique` UNIQUE(`matchKey`)
);
--> statement-breakpoint
CREATE TABLE `players` (
	`id` int AUTO_INCREMENT NOT NULL,
	`playerKey` varchar(100) NOT NULL,
	`name` varchar(100) NOT NULL,
	`team` varchar(100) NOT NULL,
	`role` enum('batsman','bowler','allrounder','wicketkeeper') NOT NULL,
	`credits` decimal(4,1) NOT NULL,
	`image` text,
	`isPlaying` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `players_id` PRIMARY KEY(`id`),
	CONSTRAINT `players_playerKey_unique` UNIQUE(`playerKey`)
);
--> statement-breakpoint
CREATE TABLE `team_players` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teamId` int NOT NULL,
	`playerId` int NOT NULL,
	`isCaptain` boolean NOT NULL DEFAULT false,
	`isViceCaptain` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `team_players_id` PRIMARY KEY(`id`),
	CONSTRAINT `team_player_unique` UNIQUE(`teamId`,`playerId`)
);
--> statement-breakpoint
CREATE TABLE `user_teams` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`contestId` int NOT NULL,
	`matchId` int NOT NULL,
	`teamName` varchar(100) NOT NULL,
	`captainId` int NOT NULL,
	`viceCaptainId` int NOT NULL,
	`totalCredits` decimal(5,1) NOT NULL,
	`totalPoints` decimal(8,2) NOT NULL DEFAULT '0',
	`rank` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_teams_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_contest_unique` UNIQUE(`userId`,`contestId`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`username` varchar(50) NOT NULL,
	`email` varchar(320) NOT NULL,
	`passwordHash` varchar(255) NOT NULL,
	`name` text,
	`avatar` text,
	`role` enum('user','admin') NOT NULL DEFAULT 'user',
	`totalPoints` int NOT NULL DEFAULT 0,
	`contestsJoined` int NOT NULL DEFAULT 0,
	`contestsWon` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`lastSignedIn` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_username_unique` UNIQUE(`username`),
	CONSTRAINT `users_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE INDEX `match_idx` ON `contests` (`matchId`);--> statement-breakpoint
CREATE INDEX `status_idx` ON `contests` (`status`);--> statement-breakpoint
CREATE INDEX `created_by_idx` ON `contests` (`createdBy`);--> statement-breakpoint
CREATE INDEX `contest_idx` ON `leaderboards` (`contestId`);--> statement-breakpoint
CREATE INDEX `user_idx` ON `leaderboards` (`userId`);--> statement-breakpoint
CREATE INDEX `rank_idx` ON `leaderboards` (`rank`);--> statement-breakpoint
CREATE INDEX `match_idx` ON `match_players` (`matchId`);--> statement-breakpoint
CREATE INDEX `player_idx` ON `match_players` (`playerId`);--> statement-breakpoint
CREATE INDEX `status_idx` ON `matches` (`status`);--> statement-breakpoint
CREATE INDEX `start_time_idx` ON `matches` (`startTime`);--> statement-breakpoint
CREATE INDEX `role_idx` ON `players` (`role`);--> statement-breakpoint
CREATE INDEX `team_idx` ON `players` (`team`);--> statement-breakpoint
CREATE INDEX `team_idx` ON `team_players` (`teamId`);--> statement-breakpoint
CREATE INDEX `player_idx` ON `team_players` (`playerId`);--> statement-breakpoint
CREATE INDEX `user_idx` ON `user_teams` (`userId`);--> statement-breakpoint
CREATE INDEX `contest_idx` ON `user_teams` (`contestId`);--> statement-breakpoint
CREATE INDEX `match_idx` ON `user_teams` (`matchId`);
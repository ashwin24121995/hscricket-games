import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { 
  User, Mail, Trophy, Target, TrendingUp, Award, 
  Edit2, Save, X, Loader2, Home
} from "lucide-react";
import PageFooter from "@/components/PageFooter";
import SEO from "@/components/SEO";

export default function Profile() {
  const { user, isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");

  const updateProfileMutation = trpc.auth.updateProfile.useMutation({
    onSuccess: () => {
      toast.success("Profile updated successfully!");
      setIsEditing(false);
      window.location.reload();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update profile");
    },
  });

  const handleSaveProfile = () => {
    updateProfileMutation.mutate({
      name: name || undefined,
    });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setName(user?.name || "");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-green-500" />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    setLocation("/login");
    return null;
  }

  const winRate = user.contestsJoined > 0 
    ? ((user.contestsWon / user.contestsJoined) * 100).toFixed(1)
    : "0.0";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEO
        title="My Profile"
        description="View and edit your HS Cricket profile. Update your information, view statistics, and track your achievements."
        keywords="profile, user profile, cricket statistics, achievements"
      />
      
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img src="/logo-hero.png" alt="HS Cricket" className="h-12" />
              <h1 className="text-xl font-bold text-white">My Profile</h1>
            </div>
            <Button
              variant="outline"
              onClick={() => setLocation("/")}
              className="border-slate-600 text-slate-200 hover:bg-slate-700"
            >
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Profile Header Card */}
        <Card className="mb-8 border-slate-700 bg-slate-800/50 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center text-white text-4xl font-bold">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name || user.username} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span>{(user.name || user.username).charAt(0).toUpperCase()}</span>
                  )}
                </div>
              </div>

              {/* User Info */}
              <div className="flex-1 text-center md:text-left">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-slate-200">Display Name</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-slate-700/50 border-slate-600 text-white"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleSaveProfile}
                        disabled={updateProfileMutation.isPending}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {updateProfileMutation.isPending ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={handleCancelEdit}
                        className="border-slate-600 text-slate-200 hover:bg-slate-700"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl font-bold text-white mb-2">{user.name || user.username}</h2>
                    <p className="text-slate-400 mb-4">@{user.username}</p>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                      <Badge variant="outline" className="border-green-500 text-green-400">
                        <Mail className="h-3 w-3 mr-1" />
                        {user.email}
                      </Badge>
                      <Badge variant="outline" className="border-blue-500 text-blue-400">
                        <Trophy className="h-3 w-3 mr-1" />
                        {user.totalPoints} Points
                      </Badge>
                    </div>
                    <Button
                      onClick={() => setIsEditing(true)}
                      className="mt-4 bg-green-600 hover:bg-green-700"
                    >
                      <Edit2 className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics and Details */}
        <Tabs defaultValue="stats" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 border border-slate-700">
            <TabsTrigger value="stats" className="data-[state=active]:bg-green-600">Statistics</TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-green-600">Achievements</TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-green-600">Activity</TabsTrigger>
          </TabsList>

          {/* Statistics Tab */}
          <TabsContent value="stats" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-slate-700 bg-slate-800/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-400">Total Points</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    <span className="text-2xl font-bold text-white">{user.totalPoints}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-700 bg-slate-800/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-400">Contests Joined</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-500" />
                    <span className="text-2xl font-bold text-white">{user.contestsJoined}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-700 bg-slate-800/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-400">Contests Won</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-green-500" />
                    <span className="text-2xl font-bold text-white">{user.contestsWon}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-700 bg-slate-800/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-400">Success Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-purple-500" />
                    <span className="text-2xl font-bold text-white">{winRate}%</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <CardTitle className="text-white">Performance Overview</CardTitle>
                <CardDescription className="text-slate-400">Your cricket fantasy journey</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">Success Rate</span>
                      <span className="text-white font-semibold">{winRate}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${winRate}%` }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="text-center p-4 bg-slate-700/30 rounded-lg">
                      <p className="text-slate-400 text-sm">Avg Points/Contest</p>
                      <p className="text-2xl font-bold text-white mt-1">
                        {user.contestsJoined > 0 ? Math.round(user.totalPoints / user.contestsJoined) : 0}
                      </p>
                    </div>
                    <div className="text-center p-4 bg-slate-700/30 rounded-lg">
                      <p className="text-slate-400 text-sm">Best Rank</p>
                      <p className="text-2xl font-bold text-white mt-1">#1</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <Card className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <CardTitle className="text-white">Achievements</CardTitle>
                <CardDescription className="text-slate-400">Unlock badges as you master the game</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {user.contestsJoined >= 1 && (
                    <div className="text-center p-4 bg-slate-700/30 rounded-lg border-2 border-green-500">
                      <Trophy className="h-12 w-12 mx-auto mb-2 text-green-500" />
                      <p className="font-semibold text-white">First Challenge</p>
                      <p className="text-xs text-slate-400 mt-1">Joined your first challenge</p>
                    </div>
                  )}
                  {user.contestsWon >= 1 && (
                    <div className="text-center p-4 bg-slate-700/30 rounded-lg border-2 border-yellow-500">
                      <Award className="h-12 w-12 mx-auto mb-2 text-yellow-500" />
                      <p className="font-semibold text-white">First Victory</p>
                      <p className="text-xs text-slate-400 mt-1">Achieved first success</p>
                    </div>
                  )}
                  {user.totalPoints >= 100 && (
                    <div className="text-center p-4 bg-slate-700/30 rounded-lg border-2 border-blue-500">
                      <Target className="h-12 w-12 mx-auto mb-2 text-blue-500" />
                      <p className="font-semibold text-white">Century</p>
                      <p className="text-xs text-slate-400 mt-1">Scored 100+ points</p>
                    </div>
                  )}
                  {user.contestsJoined >= 10 && (
                    <div className="text-center p-4 bg-slate-700/30 rounded-lg border-2 border-purple-500">
                      <TrendingUp className="h-12 w-12 mx-auto mb-2 text-purple-500" />
                      <p className="font-semibold text-white">Regular Player</p>
                      <p className="text-xs text-slate-400 mt-1">Joined 10+ challenges</p>
                    </div>
                  )}
                  {/* Locked achievements */}
                  <div className="text-center p-4 bg-slate-700/10 rounded-lg border-2 border-slate-600 opacity-50">
                    <Trophy className="h-12 w-12 mx-auto mb-2 text-slate-500" />
                    <p className="font-semibold text-slate-400">Champion</p>
                    <p className="text-xs text-slate-500 mt-1">Achieve 10 successes</p>
                  </div>
                  <div className="text-center p-4 bg-slate-700/10 rounded-lg border-2 border-slate-600 opacity-50">
                    <Award className="h-12 w-12 mx-auto mb-2 text-slate-500" />
                    <p className="font-semibold text-slate-400">Legend</p>
                    <p className="text-xs text-slate-500 mt-1">Score 1000+ points</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity">
            <Card className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
                <CardDescription className="text-slate-400">Your latest actions on HS Cricket</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-slate-400 text-center py-8">
                    Activity history coming soon! Track your challenge participation, team creations, and more.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <PageFooter />
    </div>
  );
}

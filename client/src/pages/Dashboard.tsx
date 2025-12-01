import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Trophy, Users, Target, TrendingUp, Plus, Calendar, 
  Clock, MapPin, Award, Star, Loader2, ArrowRight, Home
} from "lucide-react";
import { useLocation } from "wouter";
import PageFooter from "@/components/PageFooter";

export default function Dashboard() {
  const { user, isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  const { data: userTeams, isLoading: teamsLoading } = trpc.teams.getUserTeams.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: userContests, isLoading: contestsLoading } = trpc.contests.getUserContests.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: upcomingMatches } = trpc.matches.list.useQuery({
    status: "upcoming",
    limit: 5,
  });

  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      setLocation("/");
      window.location.reload();
    },
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Loader2 className="h-8 w-8 animate-spin text-green-500" />
      </div>
    );
  }

  if (!isAuthenticated) {
    setLocation("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img src="/logo-hero.png" alt="HS Cricket" className="h-12" />
              <div>
                <h1 className="text-xl font-bold text-white">Dashboard</h1>
                <p className="text-sm text-slate-400">Welcome back, {user?.username}!</p>
              </div>
            </div>
            <nav className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-300 hover:text-white"
                onClick={() => setLocation("/")}
              >
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-700 text-white hover:bg-slate-700/50"
                onClick={() => logoutMutation.mutate()}
              >
                Logout
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                <Trophy className="h-4 w-4 mr-2 text-green-500" />
                Total Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{user?.totalPoints || 0}</div>
              <p className="text-xs text-slate-500 mt-1">Lifetime earnings</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                <Users className="h-4 w-4 mr-2 text-blue-500" />
                Challenges Joined
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{user?.contestsJoined || 0}</div>
              <p className="text-xs text-slate-500 mt-1">Total participation</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-yellow-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                <Award className="h-4 w-4 mr-2 text-yellow-500" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{user?.contestsWon || 0}</div>
              <p className="text-xs text-slate-500 mt-1">Victory count</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-purple-500" />
                Success Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {user?.contestsJoined ? Math.round(((user?.contestsWon || 0) / user.contestsJoined) * 100) : 0}%
              </div>
              <p className="text-xs text-slate-500 mt-1">Success ratio</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="teams" className="space-y-6">
          <TabsList className="bg-slate-800/50 border border-slate-700">
            <TabsTrigger value="teams" className="data-[state=active]:bg-green-600">
              My Teams
            </TabsTrigger>
            <TabsTrigger value="contests" className="data-[state=active]:bg-green-600">
              Challenge History
            </TabsTrigger>
            <TabsTrigger value="upcoming" className="data-[state=active]:bg-green-600">
              Upcoming Matches
            </TabsTrigger>
          </TabsList>

          {/* My Teams Tab */}
          <TabsContent value="teams" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">My Teams</h2>
              <Button
                className="bg-green-600 hover:bg-green-700"
                onClick={() => setLocation("/")}
              >
                <Plus className="h-4 w-4 mr-2" />
                Create New Team
              </Button>
            </div>

            {teamsLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-green-500" />
              </div>
            ) : userTeams && userTeams.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userTeams.map((team: any) => (
                  <Card key={team.id} className="bg-slate-800/50 border-slate-700 hover:border-green-500/50 transition-colors">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-white">{team.name}</CardTitle>
                          <CardDescription className="text-slate-400">
                            {team.matchTitle}
                          </CardDescription>
                        </div>
                        <Badge variant="outline" className="border-green-500/50 text-green-500">
                          {team.totalPoints} pts
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-slate-400">
                          <span>Captain:</span>
                          <span className="text-white font-medium">{team.captainName}</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Vice Captain:</span>
                          <span className="text-white font-medium">{team.viceCaptainName}</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Players:</span>
                          <span className="text-white font-medium">11</span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full mt-4 border-slate-700 text-white hover:bg-slate-700/50"
                        onClick={() => setLocation(`/team/${team.id}`)}
                      >
                        View Details
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Alert className="bg-slate-800/50 border-slate-700">
                <Target className="h-4 w-4 text-slate-400" />
                <AlertDescription className="text-slate-300">
                  You haven't created any teams yet. Create your first team to start playing!
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>

          {/* Contest History Tab */}
          <TabsContent value="contests" className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Challenge History</h2>

            {contestsLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-green-500" />
              </div>
            ) : userContests && userContests.length > 0 ? (
              <div className="space-y-4">
                {userContests.map((contest: any) => (
                  <Card key={contest.id} className="bg-slate-800/50 border-slate-700">
                    <CardContent className="pt-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="space-y-2">
                          <h3 className="text-lg font-semibold text-white">{contest.name}</h3>
                          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {new Date(contest.createdAt).toLocaleDateString()}
                            </span>
                            <span className="flex items-center">
                              <Users className="h-4 w-4 mr-1" />
                              {contest.currentParticipants}/{contest.maxParticipants} participants
                            </span>
                            <span className="flex items-center">
                              <Trophy className="h-4 w-4 mr-1" />
                              {contest.prizePool} points available
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge
                            variant={contest.status === "completed" ? "default" : "secondary"}
                            className={
                              contest.status === "completed"
                                ? "bg-green-500/20 text-green-500 border-green-500/50"
                                : "bg-blue-500/20 text-blue-500 border-blue-500/50"
                            }
                          >
                            {contest.status}
                          </Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-slate-700 text-white hover:bg-slate-700/50"
                            onClick={() => setLocation(`/contest/${contest.id}`)}
                          >
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Alert className="bg-slate-800/50 border-slate-700">
                <Trophy className="h-4 w-4 text-slate-400" />
                <AlertDescription className="text-slate-300">
                  You haven't joined any challenges yet. Browse upcoming matches to join challenges!
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>

          {/* Upcoming Matches Tab */}
          <TabsContent value="upcoming" className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Upcoming Matches</h2>

            {upcomingMatches && upcomingMatches.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {upcomingMatches.map((match: any) => (
                  <Card key={match.id} className="bg-slate-800/50 border-slate-700 hover:border-green-500/50 transition-colors">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-white">{match.title}</CardTitle>
                        <Badge variant="outline" className="border-blue-500/50 text-blue-500">
                          {match.format}
                        </Badge>
                      </div>
                      <CardDescription className="text-slate-400">
                        {match.series}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm text-slate-400">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {new Date(match.startTime).toLocaleString()}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {match.venue}
                        </span>
                      </div>
                      <Button
                        className="w-full bg-green-600 hover:bg-green-700"
                        onClick={() => setLocation(`/match/${match.id}`)}
                      >
                        Create Team
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Alert className="bg-slate-800/50 border-slate-700">
                <Calendar className="h-4 w-4 text-slate-400" />
                <AlertDescription className="text-slate-300">
                  No upcoming matches at the moment. Check back soon!
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <PageFooter />
    </div>
  );
}

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trophy, Medal, Award, Star, Crown, Loader2, Search, TrendingUp, Users } from "lucide-react";
import { useLocation } from "wouter";
import PageFooter from "@/components/PageFooter";

export default function Leaderboard() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [contestId, setContestId] = useState("");

  const { data: contests } = trpc.contests.getByMatch.useQuery(
    { matchId: 1 }, // TODO: Make this dynamic
    { enabled: false }
  );

  const { data: contestLeaderboard, isLoading: contestLoading } = trpc.leaderboards.getByContest.useQuery(
    { contestId: Number(contestId) },
    { enabled: !!contestId && !isNaN(Number(contestId)) }
  );

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-orange-600" />;
      default:
        return <span className="text-slate-400 font-bold">#{rank}</span>;
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white";
    if (rank === 2) return "bg-gradient-to-r from-gray-400 to-gray-500 text-white";
    if (rank === 3) return "bg-gradient-to-r from-orange-500 to-orange-600 text-white";
    return "bg-slate-700 text-slate-300";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img src="/logo-hero.png" alt="HS Cricket" className="h-12" />
              <div>
                <h1 className="text-xl font-bold text-white">Leaderboard</h1>
                <p className="text-sm text-slate-400">Top performers and rankings</p>
              </div>
            </div>
            <nav className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-300 hover:text-white"
                onClick={() => setLocation("/")}
              >
                Home
              </Button>
              {isAuthenticated && (
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-700 text-white hover:bg-slate-700/50"
                  onClick={() => setLocation("/dashboard")}
                >
                  Dashboard
                </Button>
              )}
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-500 to-orange-600 mb-4">
            <Trophy className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">Leaderboards</h2>
          <p className="text-slate-400 text-lg">
            Compete with the best fantasy cricket players
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="contest" className="space-y-6">
          <TabsList className="bg-slate-800/50 border border-slate-700 grid w-full grid-cols-2">
            <TabsTrigger value="contest" className="data-[state=active]:bg-green-600">
              Challenge Leaderboard
            </TabsTrigger>
            <TabsTrigger value="global" className="data-[state=active]:bg-green-600">
              Global Rankings
            </TabsTrigger>
          </TabsList>

          {/* Contest Leaderboard */}
          <TabsContent value="contest" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Search Challenge</CardTitle>
                <CardDescription className="text-slate-400">
                  Enter a challenge ID to view its leaderboard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <Label htmlFor="contestId" className="text-slate-300 mb-2 block">
                      Challenge ID
                    </Label>
                    <Input
                      id="contestId"
                      type="number"
                      placeholder="Enter challenge ID"
                      value={contestId}
                      onChange={(e) => setContestId(e.target.value)}
                      className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500"
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      className="bg-green-600 hover:bg-green-700"
                      disabled={!contestId || contestLoading}
                    >
                      {contestLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <Search className="h-4 w-4 mr-2" />
                          Search
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {contestLeaderboard && contestLeaderboard.length > 0 ? (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                    Contest Rankings
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    {contestLeaderboard.length} participants
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {contestLeaderboard.map((entry: any, index: number) => {
                      const rank = index + 1;
                      const isCurrentUser = user && entry.userId === user.id;
                      
                      return (
                        <div
                          key={entry.id}
                          className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
                            isCurrentUser
                              ? "bg-green-500/10 border-2 border-green-500/50"
                              : "bg-slate-900/50 border border-slate-700 hover:border-slate-600"
                          }`}
                        >
                          <div className="flex items-center gap-4 flex-1">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getRankBadge(rank)}`}>
                              {getRankIcon(rank)}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="text-white font-semibold">
                                  {entry.username || `User ${entry.userId}`}
                                </h3>
                                {isCurrentUser && (
                                  <Badge variant="outline" className="border-green-500/50 text-green-500 text-xs">
                                    You
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-slate-400">{entry.teamName}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-white">{entry.totalPoints}</div>
                            <p className="text-xs text-slate-400">points</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ) : contestId && !contestLoading ? (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="py-12 text-center">
                  <Trophy className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">No leaderboard data found for this challenge</p>
                </CardContent>
              </Card>
            ) : null}
          </TabsContent>

          {/* Global Rankings */}
          <TabsContent value="global" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2 text-green-500" />
                    Total Players
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">1,247</div>
                  <p className="text-xs text-slate-500 mt-1">Active users</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                    <Users className="h-4 w-4 mr-2 text-blue-500" />
                    Contests Today
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">42</div>
                  <p className="text-xs text-slate-500 mt-1">Live & upcoming</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-yellow-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                    <Star className="h-4 w-4 mr-2 text-yellow-500" />
                    Top Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">1,842</div>
                  <p className="text-xs text-slate-500 mt-1">Highest points</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Crown className="h-5 w-5 mr-2 text-yellow-500" />
                  Top 100 Players
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Based on lifetime points earned
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Trophy className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">Coming Soon</h3>
                  <p className="text-slate-400 mb-6">
                    Global leaderboard will be available once we have enough players!
                  </p>
                  <Button
                    className="bg-green-600 hover:bg-green-700"
                    onClick={() => setLocation("/")}
                  >
                    Join a Contest
                  </Button>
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

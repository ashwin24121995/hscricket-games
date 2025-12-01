import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, Trophy } from "lucide-react";

export default function ContestDetails() {
  const [, params] = useRoute("/contest/:id");
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const contestId = params?.id ? parseInt(params.id) : 0;

  const { data: contest, isLoading: contestLoading } = trpc.contests.getById.useQuery(
    { id: contestId },
    { enabled: contestId > 0 }
  );

  const { data: leaderboard, isLoading: leaderboardLoading } = trpc.leaderboards.getByContest.useQuery(
    { contestId },
    { enabled: contestId > 0 }
  );

  if (contestLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <Loader2 className="h-8 w-8 animate-spin text-green-600" />
      </div>
    );
  }

  if (!contest) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500 mb-4">Contest not found</p>
            <Button onClick={() => setLocation("/")}>Go Home</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <header className="bg-white border-b border-green-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => setLocation(`/match/${contest.matchId}`)}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Match
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Contest Info */}
        <Card className="border-green-200 mb-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">{contest.title}</CardTitle>
                {contest.match && (
                  <p className="text-gray-600 mt-2">{contest.match.title}</p>
                )}
              </div>
              <Badge className="bg-green-600">{contest.contestType}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600">Spots</p>
                <p className="text-2xl font-bold text-green-700">
                  {contest.currentTeams}/{contest.maxTeams}
                </p>
              </div>
              {contest.prizePool > 0 && (
                <div>
                  <p className="text-sm text-gray-600">Learning Points</p>
                  <p className="text-2xl font-bold text-green-700">{contest.prizePool} pts</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <Badge
                  className={
                    contest.status === "open"
                      ? "bg-green-500"
                      : contest.status === "live"
                      ? "bg-blue-500"
                      : "bg-gray-500"
                  }
                >
                  {contest.status.toUpperCase()}
                </Badge>
              </div>
            </div>

            {isAuthenticated && contest.status === "open" && (
              <div className="mt-6">
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => setLocation(`/create-team/${contest.matchId}`)}
                >
                  Create Team & Join Contest
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Leaderboard */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Trophy className="mr-2 h-5 w-5 text-yellow-500" />
              Leaderboard
            </CardTitle>
          </CardHeader>
          <CardContent>
            {leaderboardLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-6 w-6 animate-spin text-green-600" />
              </div>
            ) : leaderboard && leaderboard.length > 0 ? (
              <div className="space-y-2">
                {leaderboard.map((entry, index) => (
                  <div
                    key={entry.leaderboard.id}
                    className={`flex items-center justify-between p-4 rounded-lg ${
                      index === 0
                        ? "bg-yellow-50 border-2 border-yellow-300"
                        : index === 1
                        ? "bg-gray-50 border-2 border-gray-300"
                        : index === 2
                        ? "bg-orange-50 border-2 border-orange-300"
                        : "bg-white border border-gray-200"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 flex items-center justify-center">
                        {index === 0 ? (
                          <Trophy className="h-6 w-6 text-yellow-500" />
                        ) : index === 1 ? (
                          <Trophy className="h-6 w-6 text-gray-400" />
                        ) : index === 2 ? (
                          <Trophy className="h-6 w-6 text-orange-500" />
                        ) : (
                          <span className="font-bold text-gray-600">#{entry.leaderboard.rank}</span>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold">{entry.user?.username || "Unknown"}</p>
                        <p className="text-sm text-gray-600">{entry.team?.teamName || "Team"}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-700">{Number(entry.leaderboard.points).toFixed(2)}</p>
                      <p className="text-sm text-gray-600">points</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">No teams have joined yet. Be the first!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

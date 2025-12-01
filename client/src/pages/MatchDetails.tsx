import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, Trophy, Users } from "lucide-react";

export default function MatchDetails() {
  const [, params] = useRoute("/match/:id");
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const matchId = params?.id ? parseInt(params.id) : 0;

  const { data: match, isLoading: matchLoading } = trpc.matches.getById.useQuery(
    { id: matchId },
    { enabled: matchId > 0 }
  );

  const { data: contests, isLoading: contestsLoading } = trpc.contests.getByMatch.useQuery(
    { matchId },
    { enabled: matchId > 0 }
  );

  if (matchLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <Loader2 className="h-8 w-8 animate-spin text-green-600" />
      </div>
    );
  }

  if (!match) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <Card>
          <CardContent className="py-12">
            <p className="text-center text-gray-500">Match not found</p>
            <Button className="mt-4" onClick={() => setLocation("/")}>
              Go Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-green-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => setLocation("/")} className="mb-2">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Match Info */}
        <Card className="border-green-200 mb-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">{match.title}</CardTitle>
                <CardDescription className="text-lg mt-2">{match.venue}</CardDescription>
              </div>
              <Badge className={match.status === "live" ? "bg-red-500" : "bg-green-600"}>
                {match.status.toUpperCase()}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="text-xl font-bold text-green-700">{match.team1}</h3>
              </div>
              <div className="flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-400">VS</span>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-green-700">{match.team2}</h3>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t text-center">
              <p className="text-gray-600">
                {new Date(match.startTime).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}{" "}
                at {new Date(match.startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
              <Badge variant="outline" className="mt-2">
                {match.matchType.toUpperCase()}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Contests */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-green-700">Available Challenges</h2>
            {isAuthenticated && (
              <Button
                className="bg-green-600 hover:bg-green-700"
                onClick={() => setLocation(`/create-team/${matchId}`)}
              >
                Create Team
              </Button>
            )}
          </div>

          {contestsLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            </div>
          ) : contests && contests.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {contests.map((contest) => (
                <Card key={contest.id} className="border-green-200 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{contest.title}</CardTitle>
                    <CardDescription>
                      <Badge variant="outline" className="mt-1">
                        {contest.contestType}
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          Spots
                        </span>
                        <span className="font-semibold">
                          {contest.currentTeams}/{contest.maxTeams}
                        </span>
                      </div>
                      {contest.prizePool > 0 && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 flex items-center">
                            <Trophy className="h-4 w-4 mr-1" />
                            Learning Points
                          </span>
                          <span className="font-semibold text-green-600">{contest.prizePool} pts</span>
                        </div>
                      )}
                      <div className="pt-2">
                        <Badge
                          className={
                            contest.status === "open"
                              ? "bg-green-500"
                              : contest.status === "full"
                              ? "bg-orange-500"
                              : "bg-gray-500"
                          }
                        >
                          {contest.status.toUpperCase()}
                        </Badge>
                      </div>
                      <Button
                        className="w-full bg-green-600 hover:bg-green-700 mt-2"
                        onClick={() => setLocation(`/contest/${contest.id}`)}
                        disabled={contest.status !== "open"}
                      >
                        {contest.status === "open" ? "View Challenge" : "Challenge Full"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-green-200">
              <CardContent className="py-12 text-center">
                <p className="text-gray-500 mb-4">No challenges available for this match yet.</p>
                {isAuthenticated && (
                  <Button className="bg-green-600 hover:bg-green-700" onClick={() => setLocation(`/create-team/${matchId}`)}>
                    Be the first to create a team!
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

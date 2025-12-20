import { useParams, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, MapPin, Calendar, Trophy, Users, TrendingUp, Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

export default function MatchDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const matchId = params.id as string;

  // Fetch match info
  const { data: matchInfo, isLoading: matchLoading, error: matchError } = trpc.cricket.getMatchInfo.useQuery(
    { matchId },
    { refetchInterval: 30000 } // Refresh every 30 seconds for live matches
  );

  // Fetch fantasy squad (optional - may not be available for all matches)
  const { data: fantasySquad, isLoading: squadLoading, error: squadError } = trpc.cricket.getFantasySquad.useQuery(
    { matchId },
    { 
      enabled: !!matchInfo?.fantasyEnabled,
      retry: false, // Don't retry if it fails
      refetchOnWindowFocus: false // Don't refetch on focus
    }
  );

  // Fetch fantasy scorecard (optional - may not be available for all matches)
  const { data: scorecard, isLoading: scorecardLoading, error: scorecardError } = trpc.cricket.getFantasyScorecard.useQuery(
    { matchId },
    { 
      enabled: !!matchInfo?.matchStarted,
      retry: false, // Don't retry if it fails
      refetchOnWindowFocus: false // Don't refetch on focus
    }
  );

  if (matchLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-green-600" />
      </div>
    );
  }

  if (matchError || !matchInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <div className="container mx-auto max-w-4xl">
          <Alert className="border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              Unable to load match details. The match may not exist or the API is temporarily unavailable.
            </AlertDescription>
          </Alert>
          <Button 
            onClick={() => setLocation("/")} 
            className="mt-4"
            variant="outline"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const isLive = matchInfo.matchStarted && !matchInfo.matchEnded;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <Button 
            onClick={() => setLocation("/")} 
            variant="ghost" 
            className="text-white hover:bg-white/10 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Matches
          </Button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">{matchInfo.name}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-300">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {matchInfo.venue}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {new Date(matchInfo.dateTimeGMT).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Badge className={isLive ? "bg-red-500 text-white animate-pulse" : "bg-gray-500"}>
                {isLive ? "🔴 LIVE" : matchInfo.matchEnded ? "COMPLETED" : "UPCOMING"}
              </Badge>
              <Badge className="bg-blue-600">
                {matchInfo.matchType.toUpperCase()}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Score Card */}
        <Card className="mb-6 border-2 border-green-200">
          <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardTitle className="flex items-center">
              <Trophy className="h-5 w-5 mr-2 text-green-600" />
              Match Score
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {matchInfo.score && matchInfo.score.length > 0 ? (
                matchInfo.score.map((inning: any, idx: number) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {matchInfo.teamInfo && matchInfo.teamInfo[idx]?.img && (
                          <img 
                            src={matchInfo.teamInfo[idx].img} 
                            alt={matchInfo.teamInfo[idx].shortname}
                            className="w-10 h-10 rounded-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        )}
                        <div>
                          <p className="font-bold text-lg text-gray-800">{inning.inning}</p>
                          <p className="text-sm text-gray-500">Innings {idx + 1}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">
                          {inning.r}/{inning.w}
                        </p>
                        <p className="text-sm text-gray-500">({inning.o} overs)</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 py-4">
                  {matchInfo.matchStarted ? "Score details not available" : "Match hasn't started yet"}
                </p>
              )}
            </div>
            
            {matchInfo.status && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center">
                <p className="text-sm font-medium text-blue-800">{matchInfo.status}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tabs for different sections */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="squad" disabled={!matchInfo.hasSquad}>
              <Users className="h-4 w-4 mr-2" />
              Squad
            </TabsTrigger>
            <TabsTrigger value="scorecard" disabled={!matchInfo.matchStarted}>
              <TrendingUp className="h-4 w-4 mr-2" />
              Scorecard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Match Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Match Type</p>
                    <p className="font-semibold">{matchInfo.matchType.toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Venue</p>
                    <p className="font-semibold">{matchInfo.venue}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Date & Time</p>
                    <p className="font-semibold">
                      {new Date(matchInfo.dateTimeGMT).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Teams</p>
                    <p className="font-semibold">{matchInfo.teams?.join(' vs ')}</p>
                  </div>
                  {matchInfo.fantasyEnabled && (
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Fantasy Enabled</p>
                      <Badge className="bg-green-600">Yes</Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="squad" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Fantasy Squad</CardTitle>
              </CardHeader>
              <CardContent>
                {squadLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-green-600" />
                  </div>
                ) : squadError ? (
                  <Alert className="border-amber-200 bg-amber-50">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-amber-800">
                      Fantasy squad data is not available for this match. This feature may not be supported for all match types or may require a premium API subscription.
                    </AlertDescription>
                  </Alert>
                ) : fantasySquad ? (
                  <div className="space-y-6">
                    {Object.entries(fantasySquad).map(([teamName, players]: [string, any]) => (
                      <div key={teamName}>
                        <h3 className="font-bold text-lg mb-3 text-gray-800">{teamName}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {players?.map((player: any, idx: number) => (
                            <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                              <div>
                                <p className="font-semibold text-gray-800">{player.name || player.player}</p>
                                <p className="text-sm text-gray-500">{player.role || 'Player'}</p>
                              </div>
                              {player.fantasyPlayerRating && (
                                <Badge variant="outline">{player.fantasyPlayerRating}</Badge>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">Squad information not available</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scorecard" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Fantasy Scorecard</CardTitle>
              </CardHeader>
              <CardContent>
                {scorecardLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-green-600" />
                  </div>
                ) : scorecardError ? (
                  <Alert className="border-amber-200 bg-amber-50">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-amber-800">
                      Fantasy scorecard data is not available for this match. This feature may not be supported for all match types or may require a premium API subscription.
                    </AlertDescription>
                  </Alert>
                ) : scorecard ? (
                  <div className="space-y-4">
                    {Object.entries(scorecard).map(([category, players]: [string, any]) => (
                      <div key={category}>
                        <h3 className="font-bold text-lg mb-3 text-gray-800">{category}</h3>
                        <div className="space-y-2">
                          {players?.map((player: any, idx: number) => (
                            <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                              <div>
                                <p className="font-semibold text-gray-800">{player.name || player.player}</p>
                                <p className="text-sm text-gray-500">
                                  {player.runs !== undefined && `${player.runs} runs`}
                                  {player.wickets !== undefined && ` • ${player.wickets} wickets`}
                                </p>
                              </div>
                              {player.fantasyPoints && (
                                <Badge className="bg-green-600">{player.fantasyPoints} pts</Badge>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">Scorecard not available yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

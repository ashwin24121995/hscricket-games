import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Trophy, MapPin, Calendar, Clock, AlertTriangle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Matches() {
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Fetch live matches with 30-second auto-refresh
  const { 
    data: liveMatches, 
    isLoading: liveLoading, 
    error: liveError,
    refetch: refetchLive 
  } = trpc.cricket.getLiveMatches.useQuery(undefined, {
    refetchInterval: autoRefresh ? 30000 : false, // 30 seconds
    refetchIntervalInBackground: true,
  });

  // Fetch upcoming matches with 5-minute refresh
  const { 
    data: upcomingMatches, 
    isLoading: upcomingLoading, 
    error: upcomingError,
    refetch: refetchUpcoming 
  } = trpc.cricket.getUpcomingMatches.useQuery(undefined, {
    refetchInterval: 5 * 60 * 1000, // 5 minutes
  });

  // Log refresh activity
  useEffect(() => {
    if (autoRefresh && liveMatches) {
      console.log(`[Auto-Refresh] Live matches updated: ${liveMatches.length} matches`);
    }
  }, [liveMatches, autoRefresh]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">Cricket Matches</h1>
              <p className="text-green-100 text-lg">Live scores and upcoming fixtures</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={autoRefresh ? "default" : "outline"} className="text-sm px-4 py-2">
                {autoRefresh ? "🔄 Auto-refresh ON" : "⏸️ Auto-refresh OFF"}
              </Badge>
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
              >
                Toggle
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Matches Content */}
      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="live" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="live" className="text-lg">
              🔴 Live Matches {liveMatches && `(${liveMatches.length})`}
            </TabsTrigger>
            <TabsTrigger value="upcoming" className="text-lg">
              📅 Upcoming {upcomingMatches && `(${upcomingMatches.length})`}
            </TabsTrigger>
          </TabsList>

          {/* Live Matches Tab */}
          <TabsContent value="live">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Live Matches</h2>
              <p className="text-gray-600">Updates every 30 seconds automatically</p>
            </div>

            {liveError ? (
              <Alert className="border-yellow-200 bg-yellow-50">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800">
                  Unable to load live matches. The API may be temporarily unavailable. 
                  {autoRefresh && " Will retry automatically in 30 seconds."}
                </AlertDescription>
              </Alert>
            ) : liveLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
              </div>
            ) : liveMatches && liveMatches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveMatches.map((match) => (
                  <Card 
                    key={match.id} 
                    className="overflow-hidden border-2 border-red-200 hover:border-red-400 hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                  >
                    {/* Match Header with Live Badge */}
                    <div className="relative h-32 bg-gradient-to-br from-red-600 to-red-800 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-red-500 text-white font-bold animate-pulse">
                          🔴 LIVE
                        </Badge>
                      </div>
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-black/50 text-white">
                          {match.matchType.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <h4 className="text-white font-bold text-lg truncate">{match.name}</h4>
                      </div>
                    </div>

                    <CardContent className="p-4">
                      {/* Venue */}
                      <div className="flex items-center text-sm text-gray-600 mb-4">
                        <MapPin className="h-4 w-4 mr-1 text-red-600" />
                        <span className="truncate">{match.venue}</span>
                      </div>

                      {/* Teams with Flags */}
                      <div className="space-y-3 mb-4">
                        {match.teamInfo.map((team, idx) => {
                          const teamScore = match.score?.find(s => 
                            s.inning.toLowerCase().includes(team.name.toLowerCase())
                          );
                          
                          return (
                            <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                              <div className="flex items-center gap-3">
                                {team.img && (
                                  <img 
                                    src={team.img} 
                                    alt={team.shortname}
                                    className="w-8 h-8 rounded-full object-cover"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                  />
                                )}
                                <span className="font-semibold text-gray-800">
                                  {team.shortname || team.name}
                                </span>
                              </div>
                              {teamScore && (
                                <span className="text-sm font-bold text-red-600">
                                  {teamScore.r}/{teamScore.w} ({teamScore.o})
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Match Status */}
                      {match.status && (
                        <div className="text-center text-sm text-gray-600 pt-3 border-t border-gray-200">
                          {match.status}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-2 border-red-200">
                <CardContent className="py-12 text-center">
                  <Trophy className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500 text-lg">No live matches at the moment.</p>
                  <p className="text-gray-400 text-sm mt-2">Check upcoming matches below!</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Upcoming Matches Tab */}
          <TabsContent value="upcoming">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Upcoming Matches</h2>
              <p className="text-gray-600">Schedule your fantasy teams for future matches</p>
            </div>

            {upcomingError ? (
              <Alert className="border-yellow-200 bg-yellow-50">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800">
                  Unable to load upcoming matches. Please try again later.
                </AlertDescription>
              </Alert>
            ) : upcomingLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
              </div>
            ) : upcomingMatches && upcomingMatches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingMatches.map((match) => (
                  <Card 
                    key={match.id} 
                    className="overflow-hidden border-2 border-green-200 hover:border-green-400 hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                  >
                    {/* Match Header */}
                    <div className="relative h-32 bg-gradient-to-br from-green-600 to-green-800 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-green-500 text-white font-bold">
                          {match.matchType.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <h4 className="text-white font-bold text-lg truncate">{match.name}</h4>
                      </div>
                    </div>

                    <CardContent className="p-4">
                      {/* Venue */}
                      <div className="flex items-center text-sm text-gray-600 mb-4">
                        <MapPin className="h-4 w-4 mr-1 text-green-600" />
                        <span className="truncate">{match.venue}</span>
                      </div>

                      {/* Teams with Flags */}
                      <div className="space-y-3 mb-4">
                        {match.teamInfo.map((team, idx) => (
                          <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                            <div className="flex items-center gap-3">
                              {team.img && (
                                <img 
                                  src={team.img} 
                                  alt={team.shortname}
                                  className="w-8 h-8 rounded-full object-cover"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                  }}
                                />
                              )}
                              <span className="font-semibold text-gray-800">
                                {team.shortname || team.name}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Date & Time */}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-1 text-green-600" />
                          <span>{new Date(match.dateTimeGMT).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-1 text-green-600" />
                          <span>{new Date(match.dateTimeGMT).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-2 border-green-200">
                <CardContent className="py-12 text-center">
                  <Trophy className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500 text-lg">No upcoming matches scheduled.</p>
                  <p className="text-gray-400 text-sm mt-2">Check back soon for new fixtures!</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

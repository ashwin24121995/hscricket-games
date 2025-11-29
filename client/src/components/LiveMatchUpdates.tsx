import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Radio, TrendingUp, TrendingDown, Activity } from "lucide-react";

interface LiveMatchUpdatesProps {
  matchId: number;
  matchTitle: string;
}

interface MatchStatus {
  status: "live" | "upcoming" | "completed";
  currentInnings: string;
  score: string;
  overs: string;
  recentBalls: string[];
  lastUpdate: string;
}

export default function LiveMatchUpdates({ matchId, matchTitle }: LiveMatchUpdatesProps) {
  const [matchStatus, setMatchStatus] = useState<MatchStatus | null>(null);
  const [loading, setLoading] = useState(true);

  // Simulate live updates (in production, this would be a WebSocket or polling)
  useEffect(() => {
    // Simulated initial data
    setTimeout(() => {
      setMatchStatus({
        status: "live",
        currentInnings: "India - 1st Innings",
        score: "156/3",
        overs: "24.2",
        recentBalls: ["4", "1", "0", "6", "2", "W"],
        lastUpdate: new Date().toLocaleTimeString(),
      });
      setLoading(false);
    }, 1000);

    // Simulate periodic updates
    const interval = setInterval(() => {
      setMatchStatus((prev) => {
        if (!prev) return prev;
        
        // Simulate score changes
        const runs = Math.floor(Math.random() * 7); // 0-6
        const balls = ["0", "1", "2", "3", "4", "6", "W"];
        const newBall = runs === 7 ? "W" : runs.toString();
        
        return {
          ...prev,
          recentBalls: [newBall, ...prev.recentBalls.slice(0, 5)],
          lastUpdate: new Date().toLocaleTimeString(),
        };
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [matchId]);

  if (loading) {
    return (
      <Card className="bg-slate-800/50 border-slate-700">
        <CardContent className="py-12 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-green-500 mx-auto" />
          <p className="text-slate-400 mt-4">Loading live updates...</p>
        </CardContent>
      </Card>
    );
  }

  if (!matchStatus) {
    return (
      <Card className="bg-slate-800/50 border-slate-700">
        <CardContent className="py-12 text-center">
          <Activity className="h-12 w-12 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400">No live updates available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-green-500/30 shadow-lg shadow-green-500/10">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white flex items-center">
            <Radio className="h-5 w-5 mr-2 text-red-500 animate-pulse" />
            Live Match Updates
          </CardTitle>
          <Badge variant="outline" className="border-red-500/50 text-red-500 animate-pulse">
            LIVE
          </Badge>
        </div>
        <p className="text-sm text-slate-400 mt-1">{matchTitle}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Score */}
        <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
          <div className="text-center">
            <p className="text-sm text-slate-400 mb-2">{matchStatus.currentInnings}</p>
            <div className="text-5xl font-bold text-white mb-2">{matchStatus.score}</div>
            <p className="text-lg text-slate-300">
              Overs: <span className="font-semibold">{matchStatus.overs}</span>
            </p>
          </div>
        </div>

        {/* Recent Balls */}
        <div>
          <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center">
            <Activity className="h-4 w-4 mr-2" />
            Recent Balls
          </h4>
          <div className="flex gap-2 flex-wrap">
            {matchStatus.recentBalls.map((ball, index) => (
              <div
                key={index}
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                  ball === "W"
                    ? "bg-red-500/20 text-red-500 border-2 border-red-500"
                    : ball === "6"
                    ? "bg-green-500/20 text-green-500 border-2 border-green-500"
                    : ball === "4"
                    ? "bg-blue-500/20 text-blue-500 border-2 border-blue-500"
                    : "bg-slate-700 text-slate-300 border border-slate-600"
                } ${index === 0 ? "scale-110 ring-2 ring-green-500/50" : ""}`}
              >
                {ball}
              </div>
            ))}
          </div>
        </div>

        {/* Player Performance Indicators */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">Top Scorer</span>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <p className="text-lg font-semibold text-white">R. Sharma</p>
            <p className="text-sm text-slate-300">68 (45)</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">Top Bowler</span>
              <TrendingDown className="h-4 w-4 text-red-500" />
            </div>
            <p className="text-lg font-semibold text-white">P. Cummins</p>
            <p className="text-sm text-slate-300">2/28 (8.2)</p>
          </div>
        </div>

        {/* Last Update */}
        <div className="text-center pt-4 border-t border-slate-700">
          <p className="text-xs text-slate-500">
            Last updated: {matchStatus.lastUpdate}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

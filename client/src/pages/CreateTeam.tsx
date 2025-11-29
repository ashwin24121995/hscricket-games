import { useState, useMemo } from "react";
import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Loader2, ArrowLeft, Star, Users } from "lucide-react";

type Player = {
  id: number;
  name: string;
  team: string;
  role: string;
  credits: string;
  image: string | null;
};

export default function CreateTeam() {
  const [, params] = useRoute("/create-team/:matchId");
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const matchId = params?.matchId ? parseInt(params.matchId) : 0;

  const [selectedPlayers, setSelectedPlayers] = useState<Player[]>([]);
  const [captainId, setCaptainId] = useState<number | null>(null);
  const [viceCaptainId, setViceCaptainId] = useState<number | null>(null);
  const [teamName, setTeamName] = useState("");

  const { data: match } = trpc.matches.getById.useQuery({ id: matchId }, { enabled: matchId > 0 });
  const { data: playersData, isLoading: playersLoading } = trpc.players.getByMatch.useQuery(
    { matchId },
    { enabled: matchId > 0 }
  );

  const totalCredits = useMemo(() => {
    return selectedPlayers.reduce((sum, p) => sum + Number(p.credits), 0);
  }, [selectedPlayers]);

  const roleCounts = useMemo(() => {
    const counts = { batsman: 0, bowler: 0, allrounder: 0, wicketkeeper: 0 };
    selectedPlayers.forEach((p) => {
      counts[p.role as keyof typeof counts]++;
    });
    return counts;
  }, [selectedPlayers]);

  const togglePlayer = (player: Player) => {
    if (selectedPlayers.find((p) => p.id === player.id)) {
      setSelectedPlayers(selectedPlayers.filter((p) => p.id !== player.id));
      if (captainId === player.id) setCaptainId(null);
      if (viceCaptainId === player.id) setViceCaptainId(null);
    } else {
      if (selectedPlayers.length >= 11) {
        toast.error("You can only select 11 players");
        return;
      }
      if (totalCredits + Number(player.credits) > 100) {
        toast.error("Exceeds credit limit of 100");
        return;
      }
      setSelectedPlayers([...selectedPlayers, player]);
    }
  };

  const createTeamMutation = trpc.teams.create.useMutation({
    onSuccess: (data) => {
      toast.success("Team created successfully!");
      setLocation(`/team/${data.id}`);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleCreateTeam = () => {
    if (!isAuthenticated) {
      toast.error("Please login to create a team");
      setLocation("/login");
      return;
    }

    if (selectedPlayers.length !== 11) {
      toast.error("Please select exactly 11 players");
      return;
    }

    if (!captainId || !viceCaptainId) {
      toast.error("Please select captain and vice-captain");
      return;
    }

    if (!teamName.trim()) {
      toast.error("Please enter a team name");
      return;
    }

    createTeamMutation.mutate({
      contestId: 0,
      matchId,
      teamName: teamName.trim(),
      captainId,
      viceCaptainId,
      playerIds: selectedPlayers.map((p) => p.id),
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500 mb-4">Please login to create a team</p>
            <Button className="bg-green-600 hover:bg-green-700" onClick={() => setLocation("/login")}>
              Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (playersLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <Loader2 className="h-8 w-8 animate-spin text-green-600" />
      </div>
    );
  }

  const allPlayers = playersData?.all || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <header className="bg-white border-b border-green-200 shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => setLocation(`/match/${matchId}`)}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div className="mt-2">
            <h1 className="text-xl font-bold text-green-700">{match?.title}</h1>
            <div className="flex items-center gap-4 mt-2 text-sm">
              <span className="text-gray-600">
                Players: {selectedPlayers.length}/11
              </span>
              <span className={totalCredits > 100 ? "text-red-600 font-semibold" : "text-gray-600"}>
                Credits: {totalCredits.toFixed(1)}/100
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Player Selection */}
          <div className="lg:col-span-2">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle>Select Players</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all">
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="wicketkeeper">WK</TabsTrigger>
                    <TabsTrigger value="batsman">BAT</TabsTrigger>
                    <TabsTrigger value="allrounder">AR</TabsTrigger>
                    <TabsTrigger value="bowler">BOWL</TabsTrigger>
                  </TabsList>

                  {["all", "wicketkeeper", "batsman", "allrounder", "bowler"].map((role) => (
                    <TabsContent key={role} value={role} className="space-y-2">
                      {allPlayers
                        .filter((p) => role === "all" || p.role === role)
                        .map((player) => {
                          const isSelected = selectedPlayers.find((p) => p.id === player.id);
                          const isCaptain = captainId === player.id;
                          const isViceCaptain = viceCaptainId === player.id;

                          return (
                            <div
                              key={player.id}
                              className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all ${
                                isSelected
                                  ? "border-green-500 bg-green-50"
                                  : "border-gray-200 hover:border-green-300"
                              }`}
                              onClick={() => togglePlayer(player)}
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                  {player.name.charAt(0)}
                                </div>
                                <div>
                                  <p className="font-semibold">{player.name}</p>
                                  <p className="text-sm text-gray-600">{player.team}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {isCaptain && <Badge className="bg-yellow-500">C</Badge>}
                                {isViceCaptain && <Badge className="bg-orange-500">VC</Badge>}
                                <Badge variant="outline">{player.credits} CR</Badge>
                              </div>
                            </div>
                          );
                        })}
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Team Preview */}
          <div>
            <Card className="border-green-200 sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  Your Team
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Team Name</Label>
                  <Input
                    placeholder="Enter team name"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="border-green-300"
                  />
                </div>

                <div className="grid grid-cols-4 gap-2 text-sm">
                  <div className="text-center">
                    <p className="text-gray-600">WK</p>
                    <p className="font-bold">{roleCounts.wicketkeeper}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-600">BAT</p>
                    <p className="font-bold">{roleCounts.batsman}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-600">AR</p>
                    <p className="font-bold">{roleCounts.allrounder}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-600">BOWL</p>
                    <p className="font-bold">{roleCounts.bowler}</p>
                  </div>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {selectedPlayers.map((player) => (
                    <div key={player.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm">{player.name}</span>
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant={captainId === player.id ? "default" : "outline"}
                          className={captainId === player.id ? "bg-yellow-500 hover:bg-yellow-600" : ""}
                          onClick={() => setCaptainId(player.id)}
                        >
                          C
                        </Button>
                        <Button
                          size="sm"
                          variant={viceCaptainId === player.id ? "default" : "outline"}
                          className={viceCaptainId === player.id ? "bg-orange-500 hover:bg-orange-600" : ""}
                          onClick={() => setViceCaptainId(player.id)}
                        >
                          VC
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-full bg-green-600 hover:bg-green-700"
                  onClick={handleCreateTeam}
                  disabled={createTeamMutation.isPending || selectedPlayers.length !== 11}
                >
                  {createTeamMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Team"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

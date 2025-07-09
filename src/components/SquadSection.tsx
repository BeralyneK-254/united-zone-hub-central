import { Users, Award, Target, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const SquadSection = () => {
  const players = [
    {
      id: 1,
      name: "Marcus Rashford",
      position: "Forward",
      number: 10,
      nationality: "England",
      age: 26,
      goals: 15,
      assists: 8,
      appearances: 28,
      form: "excellent"
    },
    {
      id: 2,
      name: "Bruno Fernandes",
      position: "Midfielder",
      number: 8,
      nationality: "Portugal",
      age: 29,
      goals: 12,
      assists: 14,
      appearances: 32,
      form: "good"
    },
    {
      id: 3,
      name: "Harry Maguire",
      position: "Defender",
      number: 5,
      nationality: "England",
      age: 31,
      goals: 2,
      assists: 1,
      appearances: 25,
      form: "good"
    },
    {
      id: 4,
      name: "André Onana",
      position: "Goalkeeper",
      number: 24,
      nationality: "Cameroon",
      age: 27,
      goals: 0,
      assists: 0,
      appearances: 30,
      form: "excellent"
    },
    {
      id: 5,
      name: "Alejandro Garnacho",
      position: "Forward",
      number: 17,
      nationality: "Argentina",
      age: 19,
      goals: 8,
      assists: 5,
      appearances: 24,
      form: "rising"
    },
    {
      id: 6,
      name: "Casemiro",
      position: "Midfielder",
      number: 18,
      nationality: "Brazil",
      age: 32,
      goals: 3,
      assists: 3,
      appearances: 26,
      form: "average"
    }
  ];

  const positions = {
    "Goalkeeper": players.filter(p => p.position === "Goalkeeper"),
    "Defender": players.filter(p => p.position === "Defender"),
    "Midfielder": players.filter(p => p.position === "Midfielder"),
    "Forward": players.filter(p => p.position === "Forward")
  };

  const getFormColor = (form: string) => {
    switch (form) {
      case 'excellent': return 'bg-green-100 text-green-800 border-green-200';
      case 'good': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'rising': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'average': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPositionIcon = (position: string) => {
    switch (position) {
      case 'Goalkeeper': return '🥅';
      case 'Defender': return '🛡️';
      case 'Midfielder': return '⚽';
      case 'Forward': return '🎯';
      default: return '👤';
    }
  };

  return (
    <section id="squad" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            First Team <span className="text-gradient">Squad</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Meet the talented players representing Manchester United across all competitions
          </p>
        </div>

        {/* Squad Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <Card className="card-feature text-center">
            <CardContent className="p-6">
              <Users className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">26</div>
              <div className="text-sm text-muted-foreground">Squad Players</div>
            </CardContent>
          </Card>
          <Card className="card-feature text-center">
            <CardContent className="p-6">
              <Award className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">8</div>
              <div className="text-sm text-muted-foreground">Internationals</div>
            </CardContent>
          </Card>
          <Card className="card-feature text-center">
            <CardContent className="p-6">
              <Target className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">45</div>
              <div className="text-sm text-muted-foreground">Total Goals</div>
            </CardContent>
          </Card>
          <Card className="card-feature text-center">
            <CardContent className="p-6">
              <TrendingUp className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">24.8</div>
              <div className="text-sm text-muted-foreground">Avg Age</div>
            </CardContent>
          </Card>
        </div>

        {/* Squad by Position */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="all">All Players</TabsTrigger>
            <TabsTrigger value="Goalkeeper">Goalkeepers</TabsTrigger>
            <TabsTrigger value="Defender">Defenders</TabsTrigger>
            <TabsTrigger value="Midfielder">Midfielders</TabsTrigger>
            <TabsTrigger value="Forward">Forwards</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {players.map((player) => (
                <Card key={player.id} className="card-united group cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {player.number}
                        </div>
                        <div>
                          <CardTitle className="text-lg group-hover:text-red-600 transition-colors">
                            {player.name}
                          </CardTitle>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <span className="mr-2">{getPositionIcon(player.position)}</span>
                            {player.position}
                          </div>
                        </div>
                      </div>
                      <Badge className={getFormColor(player.form)} variant="outline">
                        {player.form}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 text-center mb-4">
                      <div>
                        <div className="font-bold text-lg text-foreground">{player.goals}</div>
                        <div className="text-xs text-muted-foreground">Goals</div>
                      </div>
                      <div>
                        <div className="font-bold text-lg text-foreground">{player.assists}</div>
                        <div className="text-xs text-muted-foreground">Assists</div>
                      </div>
                      <div>
                        <div className="font-bold text-lg text-foreground">{player.appearances}</div>
                        <div className="text-xs text-muted-foreground">Apps</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>🌍 {player.nationality}</span>
                      <span>Age: {player.age}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {Object.entries(positions).map(([position, positionPlayers]) => (
            <TabsContent key={position} value={position}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {positionPlayers.map((player) => (
                  <Card key={player.id} className="card-united group cursor-pointer">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
                            {player.number}
                          </div>
                          <div>
                            <CardTitle className="text-lg group-hover:text-red-600 transition-colors">
                              {player.name}
                            </CardTitle>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <span className="mr-2">{getPositionIcon(player.position)}</span>
                              {player.position}
                            </div>
                          </div>
                        </div>
                        <Badge className={getFormColor(player.form)} variant="outline">
                          {player.form}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-4 text-center mb-4">
                        <div>
                          <div className="font-bold text-lg text-foreground">{player.goals}</div>
                          <div className="text-xs text-muted-foreground">Goals</div>
                        </div>
                        <div>
                          <div className="font-bold text-lg text-foreground">{player.assists}</div>
                          <div className="text-xs text-muted-foreground">Assists</div>
                        </div>
                        <div>
                          <div className="font-bold text-lg text-foreground">{player.appearances}</div>
                          <div className="text-xs text-muted-foreground">Apps</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>🌍 {player.nationality}</span>
                        <span>Age: {player.age}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-12">
          <Button className="btn-hero">
            View Full Squad Details
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SquadSection;
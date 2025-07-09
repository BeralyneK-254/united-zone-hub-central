import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const EPLTable = () => {
  // Sample EPL table data - this will be fetched from your backend
  const tableData = [
    { position: 1, team: "Manchester City", played: 15, won: 11, drawn: 3, lost: 1, gf: 35, ga: 15, gd: 20, points: 36, form: ["W", "W", "D", "W", "W"] },
    { position: 2, team: "Arsenal", played: 15, won: 11, drawn: 2, lost: 2, gf: 33, ga: 16, gd: 17, points: 35, form: ["W", "L", "W", "W", "D"] },
    { position: 3, team: "Liverpool", played: 14, won: 10, drawn: 3, lost: 1, gf: 34, ga: 17, gd: 17, points: 33, form: ["W", "W", "W", "D", "W"] },
    { position: 4, team: "Manchester United", played: 15, won: 9, drawn: 3, lost: 3, gf: 28, ga: 20, gd: 8, points: 30, form: ["W", "D", "L", "W", "W"] },
    { position: 5, team: "Newcastle United", played: 15, won: 8, drawn: 3, lost: 4, gf: 33, ga: 21, gd: 12, points: 27, form: ["L", "W", "W", "D", "W"] },
  ];

  const getFormIcon = (result: string) => {
    if (result === "W") return <TrendingUp className="w-3 h-3 text-green-600" />;
    if (result === "L") return <TrendingDown className="w-3 h-3 text-red-600" />;
    return <Minus className="w-3 h-3 text-yellow-600" />;
  };

  const getPositionBadge = (position: number) => {
    if (position <= 4) return "bg-green-500";
    if (position <= 6) return "bg-blue-500";
    if (position >= 18) return "bg-red-500";
    return "bg-gray-500";
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-4">Premier League Table</h1>
          <p className="text-lg text-muted-foreground">2023/24 Season Standings</p>
        </div>

        <Card className="card-united">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Current Standings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Pos</TableHead>
                    <TableHead>Team</TableHead>
                    <TableHead className="text-center">P</TableHead>
                    <TableHead className="text-center">W</TableHead>
                    <TableHead className="text-center">D</TableHead>
                    <TableHead className="text-center">L</TableHead>
                    <TableHead className="text-center">GF</TableHead>
                    <TableHead className="text-center">GA</TableHead>
                    <TableHead className="text-center">GD</TableHead>
                    <TableHead className="text-center">Pts</TableHead>
                    <TableHead className="text-center">Form</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tableData.map((team) => (
                    <TableRow 
                      key={team.position} 
                      className={team.team === "Manchester United" ? "bg-red-50 dark:bg-red-950/20" : ""}
                    >
                      <TableCell>
                        <Badge className={`${getPositionBadge(team.position)} text-white`}>
                          {team.position}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {team.team.charAt(0)}
                            </span>
                          </div>
                          <span className={team.team === "Manchester United" ? "font-bold text-red-600" : ""}>
                            {team.team}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">{team.played}</TableCell>
                      <TableCell className="text-center text-green-600 font-medium">{team.won}</TableCell>
                      <TableCell className="text-center text-yellow-600 font-medium">{team.drawn}</TableCell>
                      <TableCell className="text-center text-red-600 font-medium">{team.lost}</TableCell>
                      <TableCell className="text-center">{team.gf}</TableCell>
                      <TableCell className="text-center">{team.ga}</TableCell>
                      <TableCell className="text-center font-medium">
                        <span className={team.gd > 0 ? "text-green-600" : team.gd < 0 ? "text-red-600" : ""}>
                          {team.gd > 0 ? `+${team.gd}` : team.gd}
                        </span>
                      </TableCell>
                      <TableCell className="text-center font-bold text-lg">{team.points}</TableCell>
                      <TableCell>
                        <div className="flex justify-center space-x-1">
                          {team.form.map((result, index) => (
                            <div key={index} className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                              {getFormIcon(result)}
                            </div>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="card-united">
            <CardContent className="p-6 text-center">
              <div className="w-4 h-4 bg-green-500 rounded-full mx-auto mb-2"></div>
              <p className="text-sm text-muted-foreground">Champions League</p>
              <p className="text-xs text-muted-foreground">Positions 1-4</p>
            </CardContent>
          </Card>
          <Card className="card-united">
            <CardContent className="p-6 text-center">
              <div className="w-4 h-4 bg-blue-500 rounded-full mx-auto mb-2"></div>
              <p className="text-sm text-muted-foreground">Europa League</p>
              <p className="text-xs text-muted-foreground">Positions 5-6</p>
            </CardContent>
          </Card>
          <Card className="card-united">
            <CardContent className="p-6 text-center">
              <div className="w-4 h-4 bg-red-500 rounded-full mx-auto mb-2"></div>
              <p className="text-sm text-muted-foreground">Relegation</p>
              <p className="text-xs text-muted-foreground">Positions 18-20</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EPLTable;
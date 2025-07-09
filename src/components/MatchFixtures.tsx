import { Calendar, MapPin, Trophy, Clock, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const MatchFixtures = () => {
  const upcomingMatches = [
    {
      id: 1,
      opponent: "Arsenal",
      date: "2024-03-15",
      time: "17:30",
      venue: "Old Trafford",
      competition: "Premier League",
      matchday: "Matchday 29",
      isHome: true,
      ticketsAvailable: true
    },
    {
      id: 2,
      opponent: "Liverpool",
      date: "2024-03-22",
      time: "16:00",
      venue: "Anfield",
      competition: "Premier League",
      matchday: "Matchday 30",
      isHome: false,
      ticketsAvailable: false
    },
    {
      id: 3,
      opponent: "Chelsea",
      date: "2024-03-29",
      time: "19:45",
      venue: "Old Trafford",
      competition: "FA Cup",
      matchday: "Quarter Final",
      isHome: true,
      ticketsAvailable: true
    }
  ];

  const recentResults = [
    {
      id: 1,
      opponent: "Newcastle",
      result: "2-1",
      date: "2024-03-08",
      venue: "St. James' Park",
      competition: "Premier League",
      won: true
    },
    {
      id: 2,
      opponent: "Brighton",
      result: "3-0",
      date: "2024-03-05",
      venue: "Old Trafford",
      competition: "Premier League",
      won: true
    }
  ];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <section id="fixtures" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Match <span className="text-gradient">Centre</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Follow all Manchester United fixtures, results, and upcoming matches across all competitions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Upcoming Fixtures */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <Calendar className="w-6 h-6 mr-2 text-red-600" />
              Upcoming Fixtures
            </h3>
            
            <div className="space-y-4">
              {upcomingMatches.map((match) => (
                <Card key={match.id} className="card-united">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="outline" className="text-xs">
                        {match.competition}
                      </Badge>
                      <div className="text-sm text-muted-foreground">
                        {match.matchday}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">MU</span>
                        </div>
                        <span className="text-2xl font-bold text-muted-foreground">vs</span>
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-gray-600 font-bold text-xs">
                            {match.opponent.substring(0, 2).toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-foreground">{match.opponent}</div>
                        <div className="text-sm text-muted-foreground">{formatDate(match.date)}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {match.time}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {match.venue}
                      </div>
                    </div>

                    {match.ticketsAvailable && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <Button size="sm" className="w-full" variant="outline">
                          <Trophy className="w-4 h-4 mr-2" />
                          Get Tickets
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Recent Results */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 mr-2 text-red-600" />
              Recent Results
            </h3>
            
            <div className="space-y-4">
              {recentResults.map((match) => (
                <Card key={match.id} className="card-united">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="outline" className="text-xs">
                        {match.competition}
                      </Badge>
                      <div className="text-sm text-muted-foreground">
                        {formatDate(match.date)}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">MU</span>
                        </div>
                        <div className={`text-2xl font-bold ${match.won ? 'text-green-600' : 'text-red-600'}`}>
                          {match.result}
                        </div>
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-gray-600 font-bold text-xs">
                            {match.opponent.substring(0, 2).toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-foreground">{match.opponent}</div>
                        <div className="text-sm text-muted-foreground flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {match.venue}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* View All Results Button */}
              <Button variant="outline" className="w-full">
                View All Results
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MatchFixtures;
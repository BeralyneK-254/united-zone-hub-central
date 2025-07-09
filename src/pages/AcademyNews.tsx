import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trophy, Users, TrendingUp, Star, Calendar } from 'lucide-react';

const AcademyNews = () => {
  // Sample academy news data - this will be fetched from your backend
  const academyNews = [
    {
      id: 1,
      title: "U18s Reach FA Youth Cup Semi-Finals",
      excerpt: "Manchester United's Under-18s secured their place in the FA Youth Cup semi-finals with an impressive 3-1 victory over Arsenal.",
      category: "Match Result",
      ageGroup: "U18",
      date: "2024-01-15",
      featured: true
    },
    {
      id: 2,
      title: "Three Academy Players Called Up for England Youth Teams",
      excerpt: "Promising talents from United's academy receive international recognition with call-ups to various England youth squads.",
      category: "International Call-up",
      ageGroup: "Various",
      date: "2024-01-14",
      featured: false
    },
    {
      id: 3,
      title: "Academy Graduate Makes Professional Debut",
      excerpt: "Former academy star Alex Morrison made his professional debut in the Premier League 2, showcasing exceptional skills.",
      category: "Player Development",
      ageGroup: "Graduate",
      date: "2024-01-13",
      featured: true
    },
    {
      id: 4,
      title: "U21s Win Manchester Derby in Style",
      excerpt: "The Under-21s produced a masterclass performance to defeat Manchester City 4-2 in a thrilling derby encounter.",
      category: "Match Result",
      ageGroup: "U21",
      date: "2024-01-12",
      featured: false
    }
  ];

  const upcomingFixtures = [
    { team: "U18", opponent: "Liverpool", date: "Jan 22", time: "11:00", venue: "Carrington" },
    { team: "U21", opponent: "Chelsea", date: "Jan 24", time: "19:00", venue: "Leigh Sports Village" },
    { team: "U16", opponent: "Arsenal", date: "Jan 26", time: "14:00", venue: "Carrington" }
  ];

  const recentResults = [
    { team: "U18", opponent: "Arsenal", result: "3-1", status: "W" },
    { team: "U21", opponent: "Man City", result: "4-2", status: "W" },
    { team: "U16", opponent: "Tottenham", result: "1-1", status: "D" }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Match Result": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "International Call-up": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Player Development": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getResultColor = (status: string) => {
    switch (status) {
      case "W": return "bg-green-500";
      case "D": return "bg-yellow-500";
      case "L": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-4">Academy News</h1>
          <p className="text-lg text-muted-foreground">
            Nurturing the next generation of Manchester United stars
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Featured News */}
            <div className="space-y-4">
              {academyNews.filter(news => news.featured).map((news) => (
                <Card key={news.id} className="card-feature">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Badge className={getCategoryColor(news.category)}>
                          {news.category}
                        </Badge>
                        <Badge variant="outline">{news.ageGroup}</Badge>
                      </div>
                      <Star className="w-5 h-5 text-yellow-500" />
                    </div>
                    <CardTitle className="text-xl hover:text-red-600 transition-colors duration-200 cursor-pointer">
                      {news.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {news.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{news.date}</span>
                      <Button variant="outline" size="sm">
                        Read Full Story
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Other News */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold mb-4">Latest Updates</h2>
              {academyNews.filter(news => !news.featured).map((news) => (
                <Card key={news.id} className="card-united">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Badge className={getCategoryColor(news.category)} variant="secondary">
                          {news.category}
                        </Badge>
                        <Badge variant="outline">{news.ageGroup}</Badge>
                      </div>
                      <span className="text-sm text-muted-foreground">{news.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 hover:text-red-600 transition-colors duration-200 cursor-pointer">
                      {news.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      {news.excerpt}
                    </p>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                      Read More →
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <span>Academy Highlights</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-2">
                  <div className="text-2xl font-bold text-red-600">15</div>
                  <div className="text-sm text-muted-foreground">Players in First Team Squad</div>
                </div>
                <div className="text-center py-2">
                  <div className="text-2xl font-bold text-green-600">8</div>
                  <div className="text-sm text-muted-foreground">International Call-ups This Season</div>
                </div>
                <div className="text-center py-2">
                  <div className="text-2xl font-bold text-blue-600">3</div>
                  <div className="text-sm text-muted-foreground">Trophies Won This Season</div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Fixtures */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Upcoming Fixtures</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingFixtures.map((fixture, index) => (
                  <div key={index} className="border-l-4 border-red-600 pl-3 py-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-sm">{fixture.team} vs {fixture.opponent}</div>
                        <div className="text-xs text-muted-foreground">{fixture.venue}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{fixture.date}</div>
                        <div className="text-xs text-muted-foreground">{fixture.time}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Results */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Recent Results</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full ${getResultColor(result.status)} flex items-center justify-center text-white text-xs font-bold`}>
                        {result.status}
                      </div>
                      <div>
                        <div className="font-medium text-sm">{result.team} vs {result.opponent}</div>
                        <div className="text-xs text-muted-foreground">Final Score: {result.result}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Player Spotlight */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Player Spotlight</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-xl">JT</span>
                  </div>
                  <h3 className="font-semibold">Jamie Thompson</h3>
                  <p className="text-sm text-muted-foreground mb-2">Midfielder • U18</p>
                  <p className="text-xs text-muted-foreground">
                    Recently signed professional contract after impressive performances in the youth cup.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademyNews;

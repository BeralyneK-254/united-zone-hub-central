import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, Activity } from 'lucide-react';

const TeamNews = () => {
  // Sample team news data - this will be fetched from your backend
  const teamNews = [
    {
      id: 1,
      title: "Rashford Returns to Training After Injury Layoff",
      excerpt: "Marcus Rashford has returned to full training and is expected to be available for selection for the upcoming Premier League fixture.",
      category: "Injury Update",
      author: "United Zone Reporter",
      publishedAt: "2024-01-15T10:30:00Z",
      image: "/placeholder-news.jpg",
      priority: "high"
    },
    {
      id: 2,
      title: "Ten Hag Provides Update on January Transfer Plans",
      excerpt: "The United manager discusses the club's approach to the January transfer window and potential new signings.",
      category: "Transfer Update",
      author: "Football Correspondent",
      publishedAt: "2024-01-14T14:15:00Z",
      image: "/placeholder-news.jpg",
      priority: "medium"
    },
    {
      id: 3,
      title: "Youth Academy Graduate Signs Professional Contract",
      excerpt: "Promising midfielder Jamie Thompson has committed his future to Manchester United with a new professional deal.",
      category: "Academy News",
      author: "Youth Reporter",
      publishedAt: "2024-01-13T09:45:00Z",
      image: "/placeholder-news.jpg",
      priority: "low"
    },
    {
      id: 4,
      title: "Pre-Match Press Conference: Manager's Team Selection Hints",
      excerpt: "Erik ten Hag discusses team selection and tactical approach for the upcoming crucial Premier League match.",
      category: "Match Preview",
      author: "Press Team",
      publishedAt: "2024-01-12T16:00:00Z",
      image: "/placeholder-news.jpg",
      priority: "high"
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Injury Update": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "Transfer Update": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Academy News": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Match Preview": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getPriorityIcon = (priority: string) => {
    if (priority === "high") return <Activity className="w-4 h-4 text-red-600" />;
    if (priority === "medium") return <Activity className="w-4 h-4 text-yellow-600" />;
    return <Activity className="w-4 h-4 text-green-600" />;
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-4">Team News</h1>
          <p className="text-lg text-muted-foreground">
            Latest updates on squad fitness, team selection, and match preparations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main News Feed */}
          <div className="lg:col-span-2 space-y-6">
            {teamNews.map((news) => (
              <Card key={news.id} className="card-united hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={getCategoryColor(news.category)}>
                      {news.category}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      {getPriorityIcon(news.priority)}
                    </div>
                  </div>
                  <CardTitle className="text-xl hover:text-red-600 transition-colors duration-200 cursor-pointer">
                    {news.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {news.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{news.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{formatDate(news.publishedAt)}</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="hover:bg-red-50 hover:border-red-200">
                      Read More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg">Team Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Available Players</span>
                  <Badge className="bg-green-100 text-green-800">23</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Injured Players</span>
                  <Badge className="bg-red-100 text-red-800">3</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">On International Duty</span>
                  <Badge className="bg-blue-100 text-blue-800">0</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Fixtures */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg">Next Fixture</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <div className="flex items-center justify-center space-x-4 mb-3">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center mb-1">
                        <span className="text-white text-xs font-bold">U</span>
                      </div>
                      <span className="text-xs text-muted-foreground">United</span>
                    </div>
                    <span className="text-lg font-bold">vs</span>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mb-1">
                        <span className="text-white text-xs font-bold">C</span>
                      </div>
                      <span className="text-xs text-muted-foreground">Chelsea</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Saturday, Jan 20 • 15:00</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Old Trafford</p>
                </div>
              </CardContent>
            </Card>

            {/* Recent Form */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg">Recent Form</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center space-x-2">
                  {['W', 'W', 'D', 'L', 'W'].map((result, index) => (
                    <div
                      key={index}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                        result === 'W' ? 'bg-green-500' : 
                        result === 'D' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                    >
                      {result}
                    </div>
                  ))}
                </div>
                <p className="text-center text-xs text-muted-foreground mt-2">Last 5 matches</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamNews;
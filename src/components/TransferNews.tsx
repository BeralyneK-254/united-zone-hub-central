import { Clock, TrendingUp, ArrowRight, Heart, MessageCircle, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const TransferNews = () => {
  const transferNews = [
    {
      id: 1,
      title: "BREAKING: Manchester United Complete Signing of Star Midfielder",
      summary: "The Red Devils have secured the signature of the highly-rated midfielder in a deal worth £85 million...",
      type: "CONFIRMED",
      time: "2 hours ago",
      likes: 1247,
      comments: 89,
      urgent: true
    },
    {
      id: 2,
      title: "Transfer Rumor: United Monitoring Bundesliga Striker",
      summary: "Reports suggest Manchester United are keeping close tabs on the prolific striker who has scored 25 goals this season...",
      type: "RUMOR",
      time: "5 hours ago",
      likes: 892,
      comments: 156,
      urgent: false
    },
    {
      id: 3,
      title: "Departure Confirmed: Academy Graduate Joins Championship Club",
      summary: "The promising defender has completed his move to gain regular first-team experience...",
      type: "DEPARTURE",
      time: "1 day ago",
      likes: 445,
      comments: 23,
      urgent: false
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'CONFIRMED': return 'bg-green-100 text-green-800 border-green-200';
      case 'RUMOR': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'DEPARTURE': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <section id="transfers" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Transfer <span className="text-gradient">Central</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay up-to-date with all the latest Manchester United transfer news, rumors, and confirmed signings
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {transferNews.map((news) => (
            <Card key={news.id} className="card-united group cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-3">
                  <Badge className={getTypeColor(news.type)}>
                    {news.type}
                  </Badge>
                  {news.urgent && (
                    <div className="flex items-center text-red-600">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      <span className="text-xs font-medium">BREAKING</span>
                    </div>
                  )}
                </div>
                <CardTitle className="text-lg leading-tight group-hover:text-red-600 transition-colors duration-200">
                  {news.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {news.summary}
                </p>
                
                <div className="flex items-center text-xs text-muted-foreground mb-4">
                  <Clock className="w-3 h-3 mr-1" />
                  {news.time}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center hover:text-red-600 cursor-pointer transition-colors">
                      <Heart className="w-4 h-4 mr-1" />
                      {news.likes}
                    </div>
                    <div className="flex items-center hover:text-red-600 cursor-pointer transition-colors">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      {news.comments}
                    </div>
                    <div className="flex items-center hover:text-red-600 cursor-pointer transition-colors">
                      <Share2 className="w-4 h-4" />
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="group-hover:text-red-600">
                    Read More
                    <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="btn-hero">
            View All Transfer News
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TransferNews;
import { MessageCircle, Heart, Share2, User, Clock, Eye, ThumbsUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const FanBlog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Why This Transfer Window Could Define Our Season",
      author: "RedDevil1999",
      content: "After watching our recent performances, I truly believe that the upcoming transfer window will be crucial for our success next season. The squad depth issues have been evident...",
      timestamp: "3 hours ago",
      likes: 234,
      comments: 45,
      views: 1205,
      category: "Transfer Talk",
      trending: true
    },
    {
      id: 2,
      title: "Match Analysis: Our Best Performance This Season?",
      author: "UnitedTactician",
      content: "Last night's performance was absolutely magnificent. The way we pressed high up the pitch and created chances was reminiscent of our glory days. Let me break down what made it special...",
      timestamp: "6 hours ago",
      likes: 189,
      comments: 67,
      views: 892,
      category: "Match Analysis",
      trending: false
    },
    {
      id: 3,
      title: "Young Talents: Academy Graduates Making Their Mark",
      author: "AcademyWatcher",
      content: "The recent performances from our academy graduates have been nothing short of spectacular. It's clear that the investment in youth development is paying dividends...",
      timestamp: "1 day ago",
      likes: 156,
      comments: 23,
      views: 654,
      category: "Academy",
      trending: false
    },
    {
      id: 4,
      title: "Old Trafford Atmosphere: How We Can Make It Better",
      author: "StretchfordEnd",
      content: "As someone who's been going to Old Trafford for over 20 years, I've noticed changes in the atmosphere. Here are some ideas on how we as fans can bring back the magic...",
      timestamp: "2 days ago",
      likes: 298,
      comments: 89,
      views: 1534,
      category: "Fan Culture",
      trending: false
    }
  ];

  const topComments = [
    {
      id: 1,
      postId: 1,
      author: "TopRed2010",
      content: "Absolutely agree! We need a proven striker and defensive reinforcement.",
      likes: 34,
      timestamp: "2 hours ago"
    },
    {
      id: 2,
      postId: 2,
      author: "TacticalGenius",
      content: "The pressing was incredible. Haven't seen us play with such intensity in years!",
      likes: 28,
      timestamp: "4 hours ago"
    }
  ];

  const categories = [
    { name: "Transfer Talk", count: 45, color: "bg-red-100 text-red-800" },
    { name: "Match Analysis", count: 32, color: "bg-blue-100 text-blue-800" },
    { name: "Academy", count: 18, color: "bg-green-100 text-green-800" },
    { name: "Fan Culture", count: 27, color: "bg-purple-100 text-purple-800" },
    { name: "History", count: 12, color: "bg-yellow-100 text-yellow-800" }
  ];

  return (
    <section id="blog" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Fan <span className="text-gradient">Community</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join the conversation with fellow Manchester United supporters. Share your thoughts, analysis, and passion for the club
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Blog Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-foreground">Latest Discussions</h3>
              <Button className="btn-hero">
                Create Post
              </Button>
            </div>

            {blogPosts.map((post) => (
              <Card key={post.id} className="card-united group cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-red-600 text-white text-sm">
                          {post.author.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-sm text-foreground">{post.author}</div>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="w-3 h-3 mr-1" />
                          {post.timestamp}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {post.category}
                      </Badge>
                      {post.trending && (
                        <Badge className="bg-red-100 text-red-800 text-xs">
                          🔥 Trending
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight group-hover:text-red-600 transition-colors duration-200">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {post.content}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                      <div className="flex items-center hover:text-red-600 cursor-pointer transition-colors">
                        <Heart className="w-4 h-4 mr-1" />
                        {post.likes}
                      </div>
                      <div className="flex items-center hover:text-red-600 cursor-pointer transition-colors">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        {post.comments}
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {post.views}
                      </div>
                      <div className="flex items-center hover:text-red-600 cursor-pointer transition-colors">
                        <Share2 className="w-4 h-4" />
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50">
                      Read More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Categories */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg">Discussion Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {categories.map((category) => (
                  <div key={category.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                    <div className="flex items-center space-x-2">
                      <Badge className={category.color} variant="outline">
                        {category.name}
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">{category.count}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Top Comments */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg">Popular Comments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topComments.map((comment) => (
                  <div key={comment.id} className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="bg-gray-200 text-gray-600 text-xs">
                          {comment.author.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-sm text-foreground">{comment.author}</div>
                        <div className="text-xs text-muted-foreground">{comment.timestamp}</div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed pl-8">
                      {comment.content}
                    </p>
                    <div className="flex items-center space-x-2 pl-8">
                      <button className="flex items-center text-xs text-muted-foreground hover:text-red-600 transition-colors">
                        <ThumbsUp className="w-3 h-3 mr-1" />
                        {comment.likes}
                      </button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Community Stats */}
            <Card className="card-united">
              <CardHeader>
                <CardTitle className="text-lg">Community Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Members</span>
                  <span className="font-bold text-foreground">12,847</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Posts Today</span>
                  <span className="font-bold text-foreground">156</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Online Now</span>
                  <span className="font-bold text-green-600">2,341</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FanBlog;
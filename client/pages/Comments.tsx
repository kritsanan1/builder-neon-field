import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  Reply,
  Heart,
  MessageCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";

const platformIcons = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
};

const sentimentIcons = {
  positive: TrendingUp,
  negative: TrendingDown,
  neutral: Minus,
};

const mockComments = [
  {
    id: "1",
    postId: "post-1",
    platform: "instagram",
    author: "Jennifer Wilson",
    authorAvatar: "",
    content:
      "This product looks amazing! Can't wait to try it out. The design is absolutely beautiful! 😍",
    timestamp: "5 minutes ago",
    likes: 12,
    replies: 2,
    sentiment: "positive",
    isReplied: false,
  },
  {
    id: "2",
    postId: "post-2",
    platform: "twitter",
    author: "David Martinez",
    authorAvatar: "",
    content:
      "Not sure about the pricing. Seems a bit expensive compared to competitors.",
    timestamp: "10 minutes ago",
    likes: 3,
    replies: 1,
    sentiment: "negative",
    isReplied: false,
  },
  {
    id: "3",
    postId: "post-1",
    platform: "instagram",
    author: "Rachel Green",
    authorAvatar: "",
    content: "Great tutorial! Very helpful for beginners.",
    timestamp: "20 minutes ago",
    likes: 8,
    replies: 0,
    sentiment: "positive",
    isReplied: true,
  },
  {
    id: "4",
    postId: "post-3",
    platform: "facebook",
    author: "Tom Anderson",
    authorAvatar: "",
    content: "When will this be available in stores?",
    timestamp: "35 minutes ago",
    likes: 5,
    replies: 0,
    sentiment: "neutral",
    isReplied: false,
  },
  {
    id: "5",
    postId: "post-2",
    platform: "twitter",
    author: "Sophie Clark",
    authorAvatar: "",
    content: "Love the new features! The UI improvement is fantastic.",
    timestamp: "1 hour ago",
    likes: 15,
    replies: 3,
    sentiment: "positive",
    isReplied: true,
  },
];

const getSentimentColor = (sentiment: string) => {
  switch (sentiment) {
    case "positive":
      return "bg-green-100 text-green-800";
    case "negative":
      return "bg-red-100 text-red-800";
    case "neutral":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function Comments() {
  const unrepliedCount = mockComments.filter(
    (comment) => !comment.isReplied,
  ).length;
  const positiveCount = mockComments.filter(
    (comment) => comment.sentiment === "positive",
  ).length;
  const negativeCount = mockComments.filter(
    (comment) => comment.sentiment === "negative",
  ).length;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Social Comments</h1>
          <p className="text-muted-foreground mt-2">
            Monitor and respond to comments across all your social media posts.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button size="sm">Bulk Actions</Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Needs Reply</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {unrepliedCount}
            </div>
            <p className="text-xs text-muted-foreground">Pending responses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Positive</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {positiveCount}
            </div>
            <p className="text-xs text-muted-foreground">Happy customers</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Negative</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {negativeCount}
            </div>
            <p className="text-xs text-muted-foreground">Issues to address</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Engagement Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.4%</div>
            <p className="text-xs text-muted-foreground">
              Average across posts
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Comments Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Comments</CardTitle>
              <CardDescription>
                All comments across your social media posts
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search comments..." className="pl-10" />
            </div>
            <div className="flex gap-2">
              <Badge variant="outline">All</Badge>
              <Badge variant="secondary">Needs Reply ({unrepliedCount})</Badge>
              <Badge variant="outline" className="bg-green-100 text-green-800">
                Positive
              </Badge>
              <Badge variant="outline" className="bg-red-100 text-red-800">
                Negative
              </Badge>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {mockComments.map((comment) => {
              const Icon =
                platformIcons[comment.platform as keyof typeof platformIcons];
              const SentimentIcon =
                sentimentIcons[
                  comment.sentiment as keyof typeof sentimentIcons
                ];

              return (
                <div
                  key={comment.id}
                  className={`p-4 rounded-lg border transition-colors hover:bg-accent/50 ${
                    !comment.isReplied ? "bg-yellow-50 border-yellow-200" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={comment.authorAvatar} />
                      <AvatarFallback>
                        {comment.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{comment.author}</h4>
                        <div className="flex items-center gap-1">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                          <Badge
                            variant="secondary"
                            className={`text-xs ${getSentimentColor(comment.sentiment)}`}
                          >
                            <SentimentIcon className="h-3 w-3 mr-1" />
                            {comment.sentiment}
                          </Badge>
                        </div>
                        {!comment.isReplied && (
                          <Badge variant="destructive" className="text-xs">
                            Needs Reply
                          </Badge>
                        )}
                        {comment.isReplied && (
                          <Badge variant="secondary" className="text-xs">
                            Replied
                          </Badge>
                        )}
                      </div>

                      <p className="text-sm mb-3 leading-relaxed">
                        {comment.content}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{comment.timestamp}</span>
                          <div className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {comment.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="h-3 w-3" />
                            {comment.replies}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="gap-1">
                            <Reply className="h-4 w-4" />
                            Reply
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

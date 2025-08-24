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
  MoreHorizontal,
  Instagram,
  Twitter,
  MessageSquare,
  Clock,
} from "lucide-react";

const platformIcons = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: MessageSquare,
};

const mockMessages = [
  {
    id: "1",
    platform: "instagram",
    sender: "Sarah Johnson",
    senderAvatar: "",
    content:
      "Hi! I love your latest product launch. When will it be available in Europe?",
    timestamp: "2 minutes ago",
    isRead: false,
    type: "dm",
  },
  {
    id: "2",
    platform: "twitter",
    sender: "Mike Chen",
    senderAvatar: "",
    content:
      "@yourhandle This tutorial was exactly what I needed! Thank you so much for sharing.",
    timestamp: "15 minutes ago",
    isRead: false,
    type: "mention",
  },
  {
    id: "3",
    platform: "instagram",
    sender: "Emma Davis",
    senderAvatar: "",
    content: "Could you share more details about the pricing plans?",
    timestamp: "1 hour ago",
    isRead: true,
    type: "dm",
  },
  {
    id: "4",
    platform: "twitter",
    sender: "Alex Rivera",
    senderAvatar: "",
    content:
      "@yourhandle Great insights in your latest thread! Would love to collaborate.",
    timestamp: "2 hours ago",
    isRead: true,
    type: "mention",
  },
  {
    id: "5",
    platform: "instagram",
    sender: "Lisa Park",
    senderAvatar: "",
    content: "Thank you for your reply! That solved my issue perfectly.",
    timestamp: "3 hours ago",
    isRead: true,
    type: "comment_reply",
  },
];

const getTypeColor = (type: string) => {
  switch (type) {
    case "dm":
      return "default";
    case "mention":
      return "secondary";
    case "comment_reply":
      return "outline";
    default:
      return "secondary";
  }
};

export default function Messages() {
  const unreadCount = mockMessages.filter((msg) => !msg.isRead).length;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Social Messages</h1>
          <p className="text-muted-foreground mt-2">
            Manage direct messages, mentions, and social interactions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button size="sm">Mark All Read</Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Unread Messages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{unreadCount}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">New messages</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12m</div>
            <p className="text-xs text-muted-foreground">Average response</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">Customer rating</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Message Inbox</CardTitle>
              <CardDescription>
                All your social media conversations in one place
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages..." className="pl-10" />
            </div>
            <div className="flex gap-2">
              <Badge variant="outline">All</Badge>
              <Badge variant="secondary">Unread ({unreadCount})</Badge>
              <Badge variant="outline">DMs</Badge>
              <Badge variant="outline">Mentions</Badge>
            </div>
          </div>

          {/* Messages List */}
          <div className="space-y-3">
            {mockMessages.map((message) => {
              const Icon =
                platformIcons[message.platform as keyof typeof platformIcons];
              return (
                <div
                  key={message.id}
                  className={`flex items-start gap-4 p-4 rounded-lg border transition-colors hover:bg-accent/50 ${
                    !message.isRead ? "bg-blue-50 border-blue-200" : ""
                  }`}
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={message.senderAvatar} />
                    <AvatarFallback>
                      {message.sender
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{message.sender}</h4>
                      <div className="flex items-center gap-1">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <Badge
                          variant={getTypeColor(message.type) as any}
                          className="text-xs"
                        >
                          {message.type.replace("_", " ")}
                        </Badge>
                      </div>
                      {!message.isRead && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {message.content}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {message.timestamp}
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Reply className="h-4 w-4" />
                      Reply
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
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

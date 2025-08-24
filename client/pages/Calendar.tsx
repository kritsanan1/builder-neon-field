import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Plus,
  Calendar as CalendarIcon,
  Clock,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
} from "lucide-react";

const platformIcons = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
  linkedin: Linkedin,
};

const mockEvents = [
  {
    id: "1",
    title: "Product Launch Announcement",
    date: "2024-01-15",
    time: "10:00 AM",
    platforms: ["instagram", "twitter", "facebook"],
    type: "post",
    status: "scheduled",
  },
  {
    id: "2",
    title: "Behind the Scenes Story",
    date: "2024-01-15",
    time: "2:30 PM",
    platforms: ["instagram"],
    type: "story",
    status: "scheduled",
  },
  {
    id: "3",
    title: "Tutorial Reel",
    date: "2024-01-16",
    time: "11:00 AM",
    platforms: ["instagram"],
    type: "reel",
    status: "scheduled",
  },
  {
    id: "4",
    title: "Industry Insights Thread",
    date: "2024-01-16",
    time: "4:00 PM",
    platforms: ["twitter", "linkedin"],
    type: "post",
    status: "scheduled",
  },
  {
    id: "5",
    title: "Weekly Roundup",
    date: "2024-01-17",
    time: "9:00 AM",
    platforms: ["facebook", "linkedin"],
    type: "post",
    status: "published",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "scheduled":
      return "default";
    case "published":
      return "secondary";
    case "failed":
      return "destructive";
    default:
      return "secondary";
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "post":
      return "bg-blue-100 text-blue-800";
    case "story":
      return "bg-purple-100 text-purple-800";
    case "reel":
      return "bg-pink-100 text-pink-800";
    case "campaign":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function Calendar() {
  const today = new Date().toISOString().split("T")[0];
  const groupedEvents = mockEvents.reduce(
    (acc, event) => {
      if (!acc[event.date]) {
        acc[event.date] = [];
      }
      acc[event.date].push(event);
      return acc;
    },
    {} as Record<string, typeof mockEvents>,
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Content Calendar</h1>
          <p className="text-muted-foreground mt-2">
            Schedule and manage your social media posts across platforms.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Schedule Post
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Scheduled posts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Posts to publish</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Draft</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">Content ideas</p>
          </CardContent>
        </Card>
      </div>

      {/* Calendar View */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5" />
            Upcoming Posts
          </CardTitle>
          <CardDescription>
            Your scheduled content for the next few days
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {Object.entries(groupedEvents)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([date, events]) => (
              <div key={date} className="space-y-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">
                    {new Date(date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}
                  </h3>
                  {date === today && (
                    <Badge variant="secondary" className="text-xs">
                      Today
                    </Badge>
                  )}
                </div>

                <div className="space-y-2">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {event.time}
                        </div>

                        <div className="flex-1">
                          <h4 className="font-medium">{event.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge
                              variant="secondary"
                              className={`text-xs ${getTypeColor(event.type)}`}
                            >
                              {event.type}
                            </Badge>
                            <div className="flex items-center gap-1">
                              {event.platforms.map((platform) => {
                                const Icon =
                                  platformIcons[
                                    platform as keyof typeof platformIcons
                                  ];
                                return (
                                  <Avatar key={platform} className="w-5 h-5">
                                    <AvatarFallback className="text-xs">
                                      <Icon className="h-3 w-3" />
                                    </AvatarFallback>
                                  </Avatar>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge variant={getStatusColor(event.status) as any}>
                          {event.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  TrendingUp,
  Users,
  MessageSquare,
  Calendar,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  Activity,
} from "lucide-react";

const platformIcons = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
  linkedin: Linkedin,
};

const mockMetrics = {
  totalPosts: 42,
  totalEngagement: 15420,
  totalFollowers: 8340,
  monthlyGrowth: 12.5,
  platformStats: [
    {
      platform: "instagram",
      followers: 3200,
      posts: 18,
      engagement: 8450,
      growth: 15.2,
    },
    {
      platform: "twitter",
      followers: 2800,
      posts: 12,
      engagement: 4200,
      growth: 8.1,
    },
    {
      platform: "facebook",
      followers: 1640,
      posts: 8,
      engagement: 2100,
      growth: 5.3,
    },
    {
      platform: "linkedin",
      followers: 700,
      posts: 4,
      engagement: 670,
      growth: 22.1,
    },
  ],
};

const recentPosts = [
  {
    id: "1",
    title: "Summer Collection Launch",
    platform: "instagram",
    engagement: 234,
    time: "2 hours ago",
    status: "published",
  },
  {
    id: "2",
    title: "AI Marketing Tips Thread",
    platform: "twitter",
    engagement: 89,
    time: "4 hours ago",
    status: "published",
  },
  {
    id: "3",
    title: "Product Demo Video",
    platform: "facebook",
    engagement: 156,
    time: "6 hours ago",
    status: "published",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back! Here's your social media performance overview.
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMetrics.totalPosts}</div>
            <p className="text-xs text-muted-foreground">+4 from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Engagement
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockMetrics.totalEngagement.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              +18% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Followers
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockMetrics.totalFollowers.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              +{mockMetrics.monthlyGrowth}% this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockMetrics.monthlyGrowth}%
            </div>
            <p className="text-xs text-muted-foreground">Monthly average</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Platform Performance */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Platform Performance</CardTitle>
            <CardDescription>
              Your social media presence across platforms
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockMetrics.platformStats.map((stat) => {
              const Icon =
                platformIcons[stat.platform as keyof typeof platformIcons];
              return (
                <div
                  key={stat.platform}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium capitalize">{stat.platform}</p>
                      <p className="text-sm text-muted-foreground">
                        {stat.followers.toLocaleString()} followers
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={stat.growth > 10 ? "default" : "secondary"}>
                      +{stat.growth}%
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      {stat.engagement.toLocaleString()} engagement
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Recent Posts */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Recent Posts</CardTitle>
            <CardDescription>Your latest published content</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentPosts.map((post) => {
              const Icon =
                platformIcons[post.platform as keyof typeof platformIcons];
              return (
                <div
                  key={post.id}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        <Icon className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{post.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {post.time} • {post.engagement} engagements
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary">{post.status}</Badge>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

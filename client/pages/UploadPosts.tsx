import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Upload,
  Image as ImageIcon,
  Video,
  Calendar,
  Clock,
  Hash,
  AtSign,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  Sparkles,
  Send,
} from "lucide-react";
import { useState } from "react";

const platforms = [
  {
    id: "instagram",
    name: "Instagram",
    icon: Instagram,
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
  },
  { id: "twitter", name: "Twitter", icon: Twitter, color: "bg-blue-500" },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "bg-blue-600" },
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "bg-blue-700" },
];

export default function UploadPosts() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    "instagram",
  ]);
  const [content, setContent] = useState("");
  const [isScheduled, setIsScheduled] = useState(false);
  const [hashtags, setHashtags] = useState("");
  const [mentions, setMentions] = useState("");

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((id) => id !== platformId)
        : [...prev, platformId],
    );
  };

  const contentLength = content.length;
  const maxLength = 280; // Twitter limit as example

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Upload Posts</h1>
          <p className="text-muted-foreground mt-2">
            Create and schedule your social media content across multiple
            platforms.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Sparkles className="h-4 w-4" />
            AI Assistant
          </Button>
          <Button variant="outline">Save Draft</Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Content Creation */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create Your Post</CardTitle>
              <CardDescription>
                Craft engaging content for your social media audience
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Content Input */}
              <div className="space-y-2">
                <Label htmlFor="content">Post Content</Label>
                <Textarea
                  id="content"
                  placeholder="What's on your mind? Share your thoughts, updates, or insights..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="min-h-32 resize-none"
                />
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>Characters: {contentLength}</span>
                  <span
                    className={contentLength > maxLength ? "text-red-500" : ""}
                  >
                    Max: {maxLength}
                  </span>
                </div>
              </div>

              {/* Media Upload */}
              <div className="space-y-4">
                <Label>Media</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8">
                  <div className="text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4">
                      <Button variant="outline" className="gap-2">
                        <ImageIcon className="h-4 w-4" />
                        Upload Images
                      </Button>
                      <Button variant="outline" className="gap-2 ml-2">
                        <Video className="h-4 w-4" />
                        Upload Videos
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Drop files here or click to browse
                    </p>
                  </div>
                </div>
              </div>

              {/* Hashtags and Mentions */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="hashtags" className="flex items-center gap-2">
                    <Hash className="h-4 w-4" />
                    Hashtags
                  </Label>
                  <Input
                    id="hashtags"
                    placeholder="#marketing #socialmedia #AI"
                    value={hashtags}
                    onChange={(e) => setHashtags(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mentions" className="flex items-center gap-2">
                    <AtSign className="h-4 w-4" />
                    Mentions
                  </Label>
                  <Input
                    id="mentions"
                    placeholder="@username @brand"
                    value={mentions}
                    onChange={(e) => setMentions(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Scheduling */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Schedule Post
              </CardTitle>
              <CardDescription>
                Choose when to publish your content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="schedule"
                  checked={isScheduled}
                  onCheckedChange={setIsScheduled}
                />
                <Label htmlFor="schedule">Schedule for later</Label>
              </div>

              {isScheduled && (
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" type="time" />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Platform Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Platforms</CardTitle>
              <CardDescription>
                Choose where to publish your content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {platforms.map((platform) => {
                const Icon = platform.icon;
                const isSelected = selectedPlatforms.includes(platform.id);

                return (
                  <div
                    key={platform.id}
                    className="flex items-center space-x-3"
                  >
                    <Checkbox
                      id={platform.id}
                      checked={isSelected}
                      onCheckedChange={() => handlePlatformToggle(platform.id)}
                    />
                    <Label
                      htmlFor={platform.id}
                      className="flex items-center gap-3 cursor-pointer flex-1"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg ${platform.color} flex items-center justify-center`}
                      >
                        <Icon className="h-4 w-4 text-white" />
                      </div>
                      <span>{platform.name}</span>
                    </Label>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>How your post will appear</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg p-4 bg-gray-50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">YB</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Your Brand</p>
                    <p className="text-xs text-muted-foreground">Just now</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed">
                  {content || "Your post content will appear here..."}
                </p>
                {hashtags && (
                  <p className="text-sm text-blue-600 mt-2">{hashtags}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* AI Suggestions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                AI Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Recommended Hashtags</h4>
                <div className="flex flex-wrap gap-1">
                  {["#SocialMedia", "#Marketing", "#AI", "#ContentCreator"].map(
                    (tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs cursor-pointer hover:bg-secondary/80"
                      >
                        {tag}
                      </Badge>
                    ),
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium">Best Time to Post</h4>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Today at 2:30 PM
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="space-y-2">
            <Button
              className="w-full gap-2"
              disabled={!content.trim() || selectedPlatforms.length === 0}
            >
              <Send className="h-4 w-4" />
              {isScheduled ? "Schedule Post" : "Publish Now"}
            </Button>
            <Button variant="outline" className="w-full">
              Save as Draft
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

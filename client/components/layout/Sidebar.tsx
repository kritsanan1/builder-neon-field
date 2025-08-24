import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  LayoutDashboard,
  Calendar,
  MessageSquare,
  MessageCircle,
  Upload,
  Settings,
  BarChart3,
  Zap,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const sidebarItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/",
    description: "Overview and analytics",
  },
  {
    title: "Content Calendar",
    icon: Calendar,
    href: "/calendar",
    description: "Schedule your posts",
  },
  {
    title: "Social Messages",
    icon: MessageSquare,
    href: "/messages",
    description: "DMs and mentions",
  },
  {
    title: "Social Comments",
    icon: MessageCircle,
    href: "/comments",
    description: "Manage comments",
  },
  {
    title: "Upload Posts",
    icon: Upload,
    href: "/upload",
    description: "Create new content",
  },
  {
    title: "Analytics",
    icon: BarChart3,
    href: "/analytics",
    description: "Performance insights",
  },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const location = useLocation();

  return (
    <div className={cn("pb-12 min-h-screen", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex items-center gap-2 mb-8 px-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                Airshare AI
              </h2>
              <p className="text-xs text-muted-foreground">
                Social Media Manager
              </p>
            </div>
          </div>
          <div className="space-y-1">
            <ScrollArea className="h-[calc(100vh-8rem)]">
              {sidebarItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Button
                    key={item.href}
                    variant={isActive ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3 h-12 px-4",
                      isActive && "bg-secondary font-medium",
                    )}
                    asChild
                  >
                    <Link to={item.href}>
                      <item.icon className="h-4 w-4" />
                      <div className="flex flex-col items-start">
                        <span className="text-sm">{item.title}</span>
                        <span className="text-xs text-muted-foreground hidden lg:block">
                          {item.description}
                        </span>
                      </div>
                    </Link>
                  </Button>
                );
              })}
            </ScrollArea>
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-3 right-3">
        <Button variant="ghost" className="w-full justify-start gap-3" asChild>
          <Link to="/settings">
            <Settings className="h-4 w-4" />
            Settings
          </Link>
        </Button>
      </div>
    </div>
  );
}

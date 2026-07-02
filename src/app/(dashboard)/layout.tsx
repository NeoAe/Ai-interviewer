"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Video,
  History,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Terminal,
  User,
  Menu,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/features/auth/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent } from "@/components/ui/sheet";

interface SidebarItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/interviews", label: "Mock Interviews", icon: Video },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/history", label: "History & Feedback", icon: History },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);
  const { user, signOut: authSignOut } = useAuth();

  const handleSignOut = async () => {
    await authSignOut();
    router.push("/login");
  };

  const fullName = user?.user_metadata?.full_name ?? "";
  const initials = fullName
    ? fullName
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : (user?.email?.slice(0, 2).toUpperCase() ?? "US");

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between py-4">
      <div className="space-y-6 px-3">
        {/* Branding header */}
        <div className="flex items-center space-x-3 px-3">
          <div className="bg-primary text-primary-foreground shadow-primary/20 flex h-9 w-9 items-center justify-center rounded-lg shadow-md">
            <Terminal className="h-5 w-5" />
          </div>
          {!isCollapsed && (
            <span className="font-heading text-lg font-bold tracking-tight">Interviews AI</span>
          )}
        </div>

        {/* Sidebar Links */}
        <nav className="space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={cn(
                  "group relative flex items-center space-x-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-primary/10 shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 shrink-0",
                    isActive
                      ? "text-current"
                      : "text-muted-foreground/80 group-hover:text-accent-foreground"
                  )}
                />
                {!isCollapsed && <span>{item.label}</span>}
                {isCollapsed && (
                  <span className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-md bg-zinc-950 px-2.5 py-1.5 text-xs text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 dark:bg-white dark:text-black">
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="px-3">
        <Button
          variant="ghost"
          onClick={handleSignOut}
          className={cn(
            "text-muted-foreground hover:bg-destructive/10 hover:text-destructive w-full justify-start space-x-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
            isCollapsed && "justify-center"
          )}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!isCollapsed && <span>Sign Out</span>}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "border-border/40 bg-card text-card-foreground relative hidden shrink-0 border-r transition-all duration-300 md:block",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        {renderSidebarContent()}
        {/* Toggle Collapse Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="border-border bg-card hover:bg-accent text-muted-foreground absolute -right-3 top-6 hidden h-6 w-6 items-center justify-center rounded-full border shadow-sm md:flex"
        >
          {isCollapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </button>
      </aside>

      {/* Mobile Drawer Navigation */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent side="left" className="w-[280px] p-0">
          {renderSidebarContent()}
        </SheetContent>
      </Sheet>

      {/* Main Container */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navbar */}
        <header className="border-border/40 bg-card/85 sticky top-0 z-40 w-full border-b px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileOpen(true)}
                className="text-muted-foreground h-9 w-9 md:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
              {/* Dynamic Breadcrumbs placeholder */}
              <div className="text-foreground text-sm font-semibold capitalize tracking-tight">
                {pathname.split("/").pop() || "Overview"}
              </div>
            </div>

            {/* Profile Dropdown & Theme Settings */}
            <div className="flex items-center space-x-3">
              <ThemeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger className="relative h-9 w-9 cursor-pointer rounded-full outline-none transition-all hover:opacity-85">
                  <Avatar className="border-border h-9 w-9 border">
                    <AvatarImage src="/avatar-placeholder.png" alt="User avatar" />
                    <AvatarFallback className="bg-primary/5 text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-foreground text-sm font-medium leading-none">
                        {fullName || "AI User"}
                      </p>
                      <p className="text-muted-foreground text-xs leading-none">
                        {user?.email ?? "loading..."}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => router.push("/dashboard/settings")}
                    className="cursor-pointer"
                  >
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleSignOut}
                    className="text-destructive focus:bg-destructive/10 cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Dynamic Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

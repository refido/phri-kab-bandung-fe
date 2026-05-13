import type { ReactNode } from "react";
import Link from "next/link";
import {
  Bell,
  Building2,
  CalendarDays,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Search,
  Settings2,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

import { AdminLogoutButton } from "@/components/admin/admin-logout-button";
import { buttonVariants, Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { AuthUser } from "@/types/auth";

type AdminDashboardShellProps = {
  children: ReactNode;
  title: string;
  description: string;
  user: AuthUser;
  sessionNotice?: string;
};

type NavSection = {
  label: string;
  items: Array<{
    title: string;
    href?: string;
    icon: typeof LayoutDashboard;
    active?: boolean;
  }>;
};

const navSections: NavSection[] = [
  {
    label: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
        active: true,
      },
      {
        title: "Members",
        icon: UsersRound,
      },
      {
        title: "Listings",
        icon: Building2,
      },
    ],
  },
  {
    label: "Management",
    items: [
      {
        title: "Events",
        icon: CalendarDays,
      },
      {
        title: "Messages",
        icon: MessageSquareText,
      },
      {
        title: "Settings",
        icon: Settings2,
      },
    ],
  },
];

export function AdminDashboardShell({
  children,
  title,
  description,
  user,
  sessionNotice,
}: AdminDashboardShellProps) {
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r bg-background lg:flex lg:flex-col">
          <SidebarContent user={user} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <header className="flex h-16 items-center gap-4 border-b bg-background px-4 lg:px-6">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon-sm" className="lg:hidden">
                  <Menu className="size-4" />
                  <span className="sr-only">Open sidebar</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <SheetHeader className="border-b px-6 py-4 text-left">
                  <SheetTitle>PHRI Admin</SheetTitle>
                  <SheetDescription>
                    Template-aligned admin navigation.
                  </SheetDescription>
                </SheetHeader>
                <SidebarContent user={user} mobile />
              </SheetContent>
            </Sheet>

            <div className="min-w-0">
              <p className="text-muted-foreground text-xs">Dashboard / Overview</p>
              <h1 className="truncate text-lg font-semibold">{title}</h1>
            </div>

            <div className="relative ml-auto hidden w-full max-w-sm md:block">
              <Search className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2" />
              <Input
                placeholder="Search members, listings, or events..."
                className="pl-9"
              />
            </div>

            <Button variant="outline" size="sm" className="hidden md:inline-flex">
              Download
            </Button>
            <Button variant="outline" size="icon-sm">
              <Bell className="size-4" />
              <span className="sr-only">Notifications</span>
            </Button>
          </header>

          <main className="flex-1 p-4 lg:p-6">
            <div className="mb-6">
              <p className="text-muted-foreground text-sm">{description}</p>
              {sessionNotice ? (
                <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                  {sessionNotice}
                </div>
              ) : null}
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

function SidebarContent({
  mobile = false,
  user,
}: {
  mobile?: boolean;
  user: AuthUser;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <ShieldCheck className="size-4" />
        </div>
        <div>
          <div className="text-sm font-semibold">PHRI Admin</div>
          <div className="text-muted-foreground text-xs">
            {user.role} session active
          </div>
        </div>
      </div>

      <div className={cn("flex-1 overflow-auto px-4 py-4", mobile && "pb-2")}>
        <div className="space-y-6">
          {navSections.map((section) => (
            <div key={section.label}>
              <h2 className="text-muted-foreground mb-2 px-2 text-xs font-medium tracking-wide uppercase">
                {section.label}
              </h2>
              <nav className="grid gap-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const className = cn(
                    buttonVariants({
                      variant: item.active ? "secondary" : "ghost",
                    }),
                    "w-full justify-start gap-3 px-3",
                  );

                  if (item.href) {
                    return (
                      <Link key={item.title} href={item.href} className={className}>
                        <Icon className="size-4" />
                        {item.title}
                      </Link>
                    );
                  }

                  return (
                    <button
                      key={item.title}
                      type="button"
                      className={cn(className, "text-muted-foreground")}
                    >
                      <Icon className="size-4" />
                      {item.title}
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t p-4">
        <div className="rounded-xl border bg-card p-4">
          <div className="text-sm font-medium">
            {user.fullname ?? user.username}
          </div>
          <p className="text-muted-foreground mt-1 text-sm">
            {user.email
              ? `${user.email} • ${user.role}`
              : `${user.role} account connected to the admin workspace.`}
          </p>
          <div className="mt-4 flex gap-2">
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}
            >
              Website
            </Link>
            <AdminLogoutButton className="flex-1" variant="ghost" />
          </div>
        </div>
      </div>
    </div>
  );
}

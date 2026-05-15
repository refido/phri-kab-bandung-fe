import type { ReactNode } from "react";
import Link from "next/link";
import {
  Bell,
  BookOpenText,
  Building2,
  CalendarDays,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Search,
  Settings2,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import { buttonVariants, Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type AdminDashboardShellProps = {
  children: ReactNode;
  title: string;
  description: string;
  breadcrumb?: string;
  activeHref?: string;
};

type NavSection = {
  label: string;
  items: Array<{
    title: string;
    href: string;
    icon: LucideIcon;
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
      },
      {
        title: "Members",
        href: "/admin/members",
        icon: UsersRound,
      },
      {
        title: "Listings",
        href: "/admin/listings",
        icon: Building2,
      },
    ],
  },
  {
    label: "Content",
    items: [
      {
        title: "Articles",
        href: "/admin/articles",
        icon: Newspaper,
      },
      {
        title: "Events",
        href: "/admin/events",
        icon: CalendarDays,
      },
      {
        title: "Gallery",
        href: "/admin/gallery",
        icon: Images,
      },
      {
        title: "Pages",
        href: "/admin/pages",
        icon: BookOpenText,
      },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        title: "Messages",
        href: "/admin/messages",
        icon: Inbox,
      },
      {
        title: "Files",
        href: "/admin/files",
        icon: FileText,
      },
      {
        title: "Settings",
        href: "/admin/settings",
        icon: Settings2,
      },
    ],
  },
];

export function AdminDashboardShell({
  children,
  title,
  description,
  breadcrumb = "Dashboard / Overview",
  activeHref = "/admin/dashboard",
}: AdminDashboardShellProps) {
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r bg-background lg:flex lg:flex-col">
          <SidebarContent activeHref={activeHref} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <header className="flex h-16 items-center gap-4 border-b bg-background px-4 lg:px-6">
            <details className="group relative lg:hidden">
              <summary
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon-sm" }),
                  "list-none [&::-webkit-details-marker]:hidden",
                )}
              >
                <Menu className="size-4" />
                <span className="sr-only">Open sidebar</span>
              </summary>
              <div className="absolute left-0 top-10 z-50 h-[calc(100dvh-5rem)] w-72 overflow-hidden rounded-lg border bg-background shadow-lg">
                <SidebarContent activeHref={activeHref} mobile />
              </div>
            </details>

            <div className="min-w-0">
              <p className="text-muted-foreground text-xs">{breadcrumb}</p>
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
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

function SidebarContent({
  activeHref,
  mobile = false,
}: {
  activeHref: string;
  mobile?: boolean;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <ShieldCheck className="size-4" />
        </div>
        <div>
          <div className="text-sm font-semibold">PHRI Admin</div>
          <div className="text-muted-foreground text-xs">Operations console</div>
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
                  const isActive = activeHref === item.href;
                  const className = cn(
                    buttonVariants({
                      variant: isActive ? "secondary" : "ghost",
                    }),
                    "w-full justify-start gap-3 px-3",
                  );

                  return (
                    <Link key={item.title} href={item.href} className={className}>
                      <Icon className="size-4" />
                      {item.title}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t p-4">
        <div className="rounded-xl border bg-card p-4">
          <div className="text-sm font-medium">PHRI Operations</div>
          <p className="text-muted-foreground mt-1 text-sm">
            Manage member records, public content, and inquiry workflows from a
            consistent admin workspace.
          </p>
          <div className="mt-4 flex gap-2">
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}
            >
              Website
            </Link>
            <Link
              href="/admin/login"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "flex-1")}
            >
              <LogOut className="size-4" />
              Logout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

import {
  ArrowUpRight,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { AdminSession } from "@/types/auth";

type SummaryCard = {
  title: string;
  value: string;
  trendLabel: string;
  description: string;
  trend: "up" | "down";
};

const summaryCards: SummaryCard[] = [
  {
    title: "Active Members",
    value: "278",
    trendLabel: "+12.5%",
    description: "More hospitality businesses joined this month.",
    trend: "up",
  },
  {
    title: "New Listings",
    value: "24",
    trendLabel: "+6 today",
    description: "Company profile submissions waiting for admin review.",
    trend: "up",
  },
  {
    title: "Open Requests",
    value: "39",
    trendLabel: "-8.1%",
    description: "Inbound admin messages dropped from last week.",
    trend: "down",
  },
  {
    title: "Event Agenda",
    value: "11",
    trendLabel: "+2 scheduled",
    description: "Upcoming PHRI activities ready for coordination.",
    trend: "up",
  },
];

const monthlyBars = [44, 55, 68, 71, 77, 84, 73, 88];

const recentApprovals = [
  {
    initials: "HP",
    name: "Hotel Puncak Lestari",
    detail: "Waiting for legal document review",
    amount: "High priority",
  },
  {
    initials: "SC",
    name: "Saung Cendana",
    detail: "Restaurant listing ready for follow-up",
    amount: "Needs contact",
  },
  {
    initials: "BA",
    name: "Bale Arsa Hall",
    detail: "Venue profile complete and ready to approve",
    amount: "Ready",
  },
  {
    initials: "RH",
    name: "Rancabali Hospitality",
    detail: "Membership package verification in progress",
    amount: "On review",
  },
];

const areaPoints = [28, 34, 31, 42, 45, 52, 48, 59, 65, 61, 72, 80];

const categoryBreakdown = [
  { label: "Hotels", value: "42%", color: "bg-slate-900" },
  { label: "Restaurants", value: "33%", color: "bg-slate-500" },
  { label: "Venues", value: "15%", color: "bg-slate-300" },
  { label: "Others", value: "10%", color: "bg-slate-200" },
];

const approvalsTable = [
  {
    company: "Hotel Puncak Lestari",
    type: "Hotel",
    status: "Waiting review",
    submitted: "18 Mar 2026",
  },
  {
    company: "Resto Saung Cendana",
    type: "Restaurant",
    status: "Revision needed",
    submitted: "17 Mar 2026",
  },
  {
    company: "Bale Arsa Venue",
    type: "Venue",
    status: "Ready to approve",
    submitted: "16 Mar 2026",
  },
  {
    company: "Rancabali Catering",
    type: "Culinary",
    status: "Waiting review",
    submitted: "15 Mar 2026",
  },
];

const sessionSourceLabels = {
  login: "Fresh login response",
  session: "Current backend session",
  profile: "Profile fallback",
  snapshot: "Saved session snapshot",
} as const;

function formatSessionDate(value?: string) {
  if (!value) {
    return "Not provided by backend";
  }

  const date = new Date(value);

  if (Number.isNaN(date.valueOf())) {
    return value;
  }

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function previewToken(token: string) {
  return token.length > 24
    ? `${token.slice(0, 12)}...${token.slice(-8)}`
    : token;
}

export function AdminDashboardOverview({ session }: { session: AdminSession }) {
  const user = session.user;
  const greetingName = user.fullname?.split(" ")[0] ?? user.username;
  const sessionSource = session.source
    ? sessionSourceLabels[session.source]
    : "Current backend session";

  return (
    <div className="flex flex-1 flex-col space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">
          Hi, {greetingName}
        </h2>
        <div className="hidden items-center space-x-2 md:flex">
          <Button>Download Report</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardDescription>Current Session</CardDescription>
          <CardTitle className="flex items-center gap-2">
            {user.fullname ?? user.username}
            <Badge variant="outline">{user.role}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-1">
            <div className="text-muted-foreground text-sm">Username</div>
            <div className="font-medium">{user.username}</div>
          </div>
          <div className="space-y-1">
            <div className="text-muted-foreground text-sm">Session Source</div>
            <div className="font-medium">{sessionSource}</div>
          </div>
          <div className="space-y-1">
            <div className="text-muted-foreground text-sm">Session Expires</div>
            <div className="font-medium">{formatSessionDate(session.sessionExpiry)}</div>
          </div>
          <div className="space-y-1">
            <div className="text-muted-foreground text-sm">Token Preview</div>
            <div className="font-mono text-sm">{previewToken(session.token)}</div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics" disabled>
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs md:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((card) => (
              <SummaryStatCard key={card.title} card={card} />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Membership Flow</CardTitle>
                <CardDescription>
                  Monthly admin throughput based on frontend mock data.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex h-[240px] items-end gap-3">
                  {monthlyBars.map((value, index) => (
                    <div key={index} className="flex h-full flex-1 items-end">
                      <div
                        className="w-full rounded-md bg-primary/80"
                        style={{ height: `${value}%` }}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-4 md:col-span-3">
              <CardHeader>
                <CardTitle>Recent Review Queue</CardTitle>
                <CardDescription>
                  A template-style recent activity panel for admin approval work.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {recentApprovals.map((item) => (
                    <div key={item.name} className="flex items-center">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border bg-muted text-xs font-medium">
                        {item.initials}
                      </div>
                      <div className="ml-4 space-y-1">
                        <p className="text-sm leading-none font-medium">{item.name}</p>
                        <p className="text-muted-foreground text-sm">{item.detail}</p>
                      </div>
                      <div className="ml-auto text-sm font-medium">{item.amount}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Approval Trend</CardTitle>
                <CardDescription>
                  Visual placeholder matching the template dashboard rhythm.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative h-[240px] overflow-hidden rounded-xl border bg-muted/40 p-4">
                  <div className="absolute inset-x-4 bottom-4 top-4">
                    <div className="absolute inset-0 grid grid-cols-6 gap-4">
                      {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="border-l border-dashed border-border" />
                      ))}
                    </div>
                    <div className="absolute inset-0 flex items-end gap-2">
                      {areaPoints.map((point, index) => (
                        <div key={index} className="flex-1">
                          <div
                            className="rounded-full bg-primary/20"
                            style={{ height: `${point}%` }}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 top-0 flex items-end">
                      <svg viewBox="0 0 100 100" className="h-full w-full">
                        <polyline
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-primary"
                          points="0,72 9,66 18,69 27,58 36,55 45,48 54,52 63,41 72,35 81,39 90,28 100,20"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-4 md:col-span-3">
              <CardHeader>
                <CardTitle>Member Category</CardTitle>
                <CardDescription>
                  Simple breakdown card styled after the template panels.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="mx-auto h-44 w-44 rounded-full bg-[conic-gradient(var(--color-primary)_0_42%,color-mix(in_oklab,var(--color-primary)_70%,white)_42%_75%,color-mix(in_oklab,var(--color-primary)_45%,white)_75%_90%,color-mix(in_oklab,var(--color-primary)_20%,white)_90%_100%)] p-5">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-background">
                    <div className="text-center">
                      <div className="text-3xl font-semibold">278</div>
                      <div className="text-muted-foreground text-sm">members</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {categoryBreakdown.map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <span className={cn("size-3 rounded-full", item.color)} />
                      <div className="flex flex-1 items-center justify-between text-sm">
                        <span>{item.label}</span>
                        <span className="text-muted-foreground">{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Latest Approval Table</CardTitle>
              <CardDescription>
                Static admin data using the same table/card spacing system.
              </CardDescription>
              <CardAction>
                <Button variant="outline" size="sm">
                  Export
                  <ArrowUpRight className="size-4" />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {approvalsTable.map((row) => (
                    <TableRow key={row.company}>
                      <TableCell className="font-medium">{row.company}</TableCell>
                      <TableCell>{row.type}</TableCell>
                      <TableCell>
                        <StatusPill status={row.status} />
                      </TableCell>
                      <TableCell>{row.submitted}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SummaryStatCard({ card }: { card: SummaryCard }) {
  const isUp = card.trend === "up";

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>{card.title}</CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {card.value}
        </CardTitle>
        <CardAction>
          <Badge variant="outline">
            {isUp ? <TrendingUp /> : <TrendingDown />}
            {card.trendLabel}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="line-clamp-1 flex gap-2 font-medium">
          {isUp ? "Trending up this period" : "Needs attention this period"}
          {isUp ? (
            <TrendingUp className="size-4" />
          ) : (
            <TrendingDown className="size-4" />
          )}
        </div>
        <div className="text-muted-foreground">{card.description}</div>
      </CardFooter>
    </Card>
  );
}

function StatusPill({ status }: { status: string }) {
  const className = cn(
    "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
    status === "Ready to approve" &&
      "border-emerald-200 bg-emerald-50 text-emerald-700",
    status === "Revision needed" &&
      "border-amber-200 bg-amber-50 text-amber-700",
    status === "Waiting review" &&
      "border-slate-200 bg-slate-100 text-slate-700",
  );

  return (
    <span className={className}>
      {status === "Ready to approve" ? <CheckCircle2 className="mr-1 size-3.5" /> : null}
      {status}
    </span>
  );
}

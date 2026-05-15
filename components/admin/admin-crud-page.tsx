import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FileImage,
  ImagePlus,
  Pencil,
  Plus,
  Search,
  Trash2,
  UploadCloud,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import type {
  AdminContentPageConfig,
  AdminFormField,
  AdminMetric,
  AdminRecord,
  AdminStatusTone,
  AdminWorkflowItem,
} from "./admin-content-data";

type AdminCrudPageProps = {
  config: AdminContentPageConfig;
};

const statusToneClass: Record<AdminStatusTone, string> = {
  default: "border-slate-200 bg-slate-100 text-slate-700",
  danger: "border-red-200 bg-red-50 text-red-700",
  muted: "border-muted bg-muted text-muted-foreground",
  success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  warning: "border-amber-200 bg-amber-50 text-amber-700",
};

export function AdminCrudPage({ config }: AdminCrudPageProps) {
  return (
    <div className="flex flex-1 flex-col space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">{config.heading}</h2>
          <p className="text-muted-foreground text-sm">{config.description}</p>
        </div>
        <Button>
          <Plus className="size-4" />
          {config.createLabel}
        </Button>
      </div>

      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs md:grid-cols-3">
        {config.metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>

      <Tabs defaultValue="records" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 sm:w-auto">
          <TabsTrigger value="records">Records</TabsTrigger>
          <TabsTrigger value="editor">Editor</TabsTrigger>
          <TabsTrigger value="workflow">Workflow</TabsTrigger>
        </TabsList>

        <TabsContent value="records" className="space-y-4">
          <RecordsTable config={config} />
        </TabsContent>

        <TabsContent value="editor" className="space-y-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_340px]">
            <EditorForm config={config} />
            <EditorAside config={config} />
          </div>
        </TabsContent>

        <TabsContent value="workflow" className="space-y-4">
          <WorkflowGrid workflow={config.workflow} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MetricCard({ metric }: { metric: AdminMetric }) {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>{metric.label}</CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {metric.value}
        </CardTitle>
        <CardAction>
          <Badge variant="outline" className={statusToneClass[metric.tone]}>
            {metric.tone === "success" ? (
              <CheckCircle2 className="size-3.5" />
            ) : (
              <Clock3 className="size-3.5" />
            )}
            {metric.trend}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="font-medium">{metric.helper}</div>
        <div className="text-muted-foreground">
          Current operational snapshot for this section.
        </div>
      </CardFooter>
    </Card>
  );
}

function RecordsTable({ config }: AdminCrudPageProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{config.tableTitle}</CardTitle>
        <CardDescription>{config.tableDescription}</CardDescription>
        <CardAction className="hidden gap-2 md:flex">
          <div className="relative w-64">
            <Search className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2" />
            <Input placeholder={config.searchPlaceholder} className="pl-9" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue placeholder={config.filterLabel} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="review">Review</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Record</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {config.records.map((record) => (
              <RecordRow key={record.id} record={record} />
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function RecordRow({ record }: { record: AdminRecord }) {
  return (
    <TableRow>
      <TableCell className="min-w-[280px] whitespace-normal">
        <div className="flex items-center gap-3">
          <RecordImage record={record} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate font-medium">{record.title}</p>
              <span className="text-muted-foreground text-xs">{record.id}</span>
            </div>
            <p className="text-muted-foreground line-clamp-1 text-sm">
              {record.subtitle}
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell>{record.category}</TableCell>
      <TableCell>
        <StatusBadge status={record.status} tone={record.statusTone} />
      </TableCell>
      <TableCell>{record.owner}</TableCell>
      <TableCell>{record.updated}</TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon-sm" aria-label={`Edit ${record.title}`}>
            <Pencil className="size-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label={`Delete ${record.title}`}>
            <Trash2 className="size-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

function RecordImage({ record }: { record: AdminRecord }) {
  if (!record.image) {
    return (
      <div className="flex size-11 shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground">
        <FileImage className="size-4" />
      </div>
    );
  }

  return (
    <div className="relative size-11 shrink-0 overflow-hidden rounded-md border bg-muted">
      <Image
        src={record.image}
        alt={record.title}
        fill
        sizes="44px"
        className="object-cover"
      />
    </div>
  );
}

function StatusBadge({
  status,
  tone,
}: {
  status: string;
  tone: AdminStatusTone;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium",
        statusToneClass[tone],
      )}
    >
      {tone === "success" ? <CheckCircle2 className="size-3.5" /> : null}
      {status}
    </span>
  );
}

function EditorForm({ config }: AdminCrudPageProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{config.formTitle}</CardTitle>
        <CardDescription>{config.formDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-8">
          {config.formSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <div>
                <h3 className="font-semibold">{section.title}</h3>
                <p className="text-muted-foreground text-sm">{section.description}</p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {section.fields.map((field) => (
                  <FormFieldControl key={field.id} field={field} />
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-col-reverse gap-2 border-t pt-6 sm:flex-row sm:justify-end">
            <Button variant="outline" type="button">
              Cancel
            </Button>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function FormFieldControl({ field }: { field: AdminFormField }) {
  const fieldClassName = cn("grid gap-2", field.span === "full" && "md:col-span-2");

  if (field.type === "textarea") {
    return (
      <div className={fieldClassName}>
        <FieldLabel field={field} />
        <Textarea
          id={field.id}
          placeholder={field.placeholder}
          rows={field.rows ?? 4}
          required={field.required}
        />
        <FieldHelper helper={field.helper} />
      </div>
    );
  }

  if (field.type === "select") {
    return (
      <div className={fieldClassName}>
        <FieldLabel field={field} />
        <Select defaultValue={field.defaultValue ?? field.options?.[0]?.value}>
          <SelectTrigger id={field.id} className="w-full">
            <SelectValue placeholder={field.placeholder ?? "Select option"} />
          </SelectTrigger>
          <SelectContent>
            {field.options?.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldHelper helper={field.helper} />
      </div>
    );
  }

  if (field.type === "file") {
    return (
      <div className={fieldClassName}>
        <FieldLabel field={field} />
        <div className="rounded-lg border border-dashed bg-muted/30 p-4">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-md border bg-background">
              <UploadCloud className="size-4" />
            </div>
            <div>
              <p className="text-sm font-medium">Upload file</p>
              <p className="text-muted-foreground text-sm">
                {field.helper ?? "Attach an image or document for this record."}
              </p>
            </div>
          </div>
          <Input id={field.id} type="file" accept={field.accept} className="mt-4 bg-background" />
        </div>
      </div>
    );
  }

  return (
    <div className={fieldClassName}>
      <FieldLabel field={field} />
      <Input
        id={field.id}
        type={field.type}
        placeholder={field.placeholder}
        required={field.required}
      />
      <FieldHelper helper={field.helper} />
    </div>
  );
}

function FieldLabel({ field }: { field: AdminFormField }) {
  return (
    <Label htmlFor={field.id}>
      {field.label}
      {field.required ? <span className="text-destructive"> *</span> : null}
    </Label>
  );
}

function FieldHelper({ helper }: { helper?: string }) {
  if (!helper) {
    return null;
  }

  return <p className="text-muted-foreground text-xs">{helper}</p>;
}

function EditorAside({ config }: AdminCrudPageProps) {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>{config.mediaTitle}</CardTitle>
          <CardDescription>{config.mediaDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex aspect-video items-center justify-center rounded-lg border border-dashed bg-muted/40">
            <div className="text-center">
              <ImagePlus className="mx-auto mb-2 size-8 text-muted-foreground" />
              <p className="text-sm font-medium">No preview selected</p>
              <p className="text-muted-foreground text-xs">
                Upload media in the editor form.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick workflow</CardTitle>
          <CardDescription>Review state for this content section.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {config.workflow.map((item) => (
            <WorkflowItem key={item.label} item={item} compact />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function WorkflowGrid({ workflow }: { workflow: AdminWorkflowItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {workflow.map((item) => (
        <Card key={item.label}>
          <CardHeader>
            <CardDescription>{item.label}</CardDescription>
            <CardTitle className="text-2xl font-semibold">{item.value}</CardTitle>
            <CardAction>
              <StatusBadge status={item.label} tone={item.tone} />
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-3 text-sm">
            <p className="text-muted-foreground">{item.description}</p>
            <Button variant="outline" size="sm">
              View detail
              <ArrowUpRight className="size-4" />
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

function WorkflowItem({
  item,
  compact = false,
}: {
  item: AdminWorkflowItem;
  compact?: boolean;
}) {
  return (
    <div className="rounded-lg border p-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{item.label}</p>
          <p className="text-muted-foreground text-xs">{item.description}</p>
        </div>
        <Badge variant="outline" className={cn(statusToneClass[item.tone], compact && "shrink-0")}>
          {item.value}
        </Badge>
      </div>
    </div>
  );
}

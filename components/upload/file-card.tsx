"use client";

import {
  FileText,
  FileType,
  Presentation,
  Image as ImageIcon,
  CheckCircle2,
  Trash2,
  Loader2,
} from "lucide-react";
import type { UploadedFile } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatBytes } from "@/lib/utils/format";
import {
  categoryColor,
  categoryLabel,
} from "@/lib/services/files/categorize";
import type { FileCategory } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

interface FileCardProps {
  file: UploadedFile;
  onCategoryChange?: (category: FileCategory) => void;
  onRemove?: () => void;
}

function fileIcon(type: string) {
  if (type.includes("pdf")) return FileText;
  if (type.includes("presentation") || type.includes("powerpoint"))
    return Presentation;
  if (type.startsWith("image/")) return ImageIcon;
  if (type.includes("text")) return FileType;
  return FileText;
}

export function FileCard({ file, onCategoryChange, onRemove }: FileCardProps) {
  const Icon = fileIcon(file.type);

  return (
    <div className="group flex items-start gap-3 rounded-lg border border-border bg-card p-3 transition-all hover:border-primary/30 hover:shadow-soft-sm">
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
          categoryColor[file.category]
        )}
      >
        <Icon className="h-5 w-5" strokeWidth={1.75} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-medium truncate" title={file.name}>
              {file.name}
            </p>
            <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
              <span>{formatBytes(file.size)}</span>
              {file.pageCount && (
                <>
                  <span>·</span>
                  <span>
                    {file.pageCount} {file.pageCount === 1 ? "page" : "pages"}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {file.status === "ready" ? (
              <Badge variant="success" className="gap-1 text-[10px]">
                <CheckCircle2 className="h-3 w-3" />
                Ready
              </Badge>
            ) : file.status === "uploading" ? (
              <Badge variant="muted" className="gap-1 text-[10px]">
                <Loader2 className="h-3 w-3 animate-spin" />
                Uploading
              </Badge>
            ) : (
              <Badge variant="destructive" className="text-[10px]">
                Failed
              </Badge>
            )}
            {onRemove && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={onRemove}
                aria-label={`Remove ${file.name}`}
              >
                <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
            )}
          </div>
        </div>

        {onCategoryChange && (
          <div className="mt-2.5 flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Type:</span>
            <Select
              value={file.category}
              onValueChange={(v) => onCategoryChange(v as FileCategory)}
            >
              <SelectTrigger className="h-7 text-xs flex-1 max-w-[180px] bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lecture">Lecture material</SelectItem>
                <SelectItem value="practice">Practice / assessment</SelectItem>
                <SelectItem value="past-exam">Past exam</SelectItem>
                <SelectItem value="notes">Notes</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            <span
              className={cn(
                "text-[10px] font-medium px-1.5 py-0.5 rounded ring-1",
                categoryColor[file.category]
              )}
            >
              {categoryLabel[file.category]}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
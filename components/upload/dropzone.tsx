"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FilePlus } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface DropzoneProps {
  onFilesAdded: (files: File[]) => void;
}

export function Dropzone({ onFilesAdded }: DropzoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) onFilesAdded(acceptedFiles);
    },
    [onFilesAdded]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop,
      accept: {
        "application/pdf": [".pdf"],
        "application/vnd.ms-powerpoint": [".ppt"],
        "application/vnd.openxmlformats-officedocument.presentationml.presentation":
          [".pptx"],
        "application/msword": [".doc"],
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
          [".docx"],
        "text/plain": [".txt"],
        "image/png": [".png"],
        "image/jpeg": [".jpg", ".jpeg"],
      },
      multiple: true,
      maxSize: 50 * 1024 * 1024,
    });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "group relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-200",
        isDragActive
          ? "border-primary bg-primary/5"
          : "border-border bg-card hover:border-primary/40 hover:bg-secondary/40",
        isDragReject && "border-destructive bg-destructive/5"
      )}
    >
      <input {...getInputProps()} />

      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-full border transition-all",
            isDragActive
              ? "border-primary bg-primary text-primary-foreground scale-110"
              : "border-border bg-background text-primary group-hover:scale-105"
          )}
        >
          {isDragActive ? (
            <FilePlus className="h-6 w-6" />
          ) : (
            <Upload className="h-6 w-6" />
          )}
        </div>

        <h3 className="mt-4 font-serif text-lg font-semibold">
          {isDragActive
            ? "Drop your files here"
            : "Drag & drop your course materials"}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground max-w-md">
          Upload lectures, notes, practice sheets, past questions, and other
          course resources.
        </p>

        <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-1.5">
          {["PDF", "PPTX", "DOCX", "TXT", "PNG", "JPG"].map((type) => (
            <span
              key={type}
              className="rounded-md border border-border bg-background px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              {type}
            </span>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Or click anywhere in this area to browse your files
        </p>
      </div>
    </div>
  );
}
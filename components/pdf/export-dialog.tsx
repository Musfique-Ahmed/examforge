"use client";

import { useState } from "react";
import { Download, FileText, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/components/ui/use-toast";
import { exportPackToPDF } from "@/lib/services/pdf/assemble";
import type { PracticePack } from "@/lib/types";

interface ExportPdfDialogProps {
  pack: PracticePack;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const sections = [
  { id: "quick", label: "Quick Revision", desc: "Important concepts, definitions, formulas" },
  { id: "priority", label: "High-Priority Topics", desc: "Most important concepts ranked" },
  { id: "topic", label: "Topic-wise Practice", desc: "Questions with detailed solutions" },
  { id: "exam", label: "Mixed Exam Simulation", desc: "Exam-style questions without topic labels" },
  { id: "answer", label: "Answer & Solution Key", desc: "Detailed solutions for all questions" },
  { id: "formula", label: "Formula Sheet", desc: "Reference card of all formulas" },
  { id: "mistakes", label: "Common Mistakes", desc: "Pitfalls to avoid" },
  { id: "tips", label: "Exam Tips & Strategy", desc: "Strategic guidance" },
  { id: "checklist", label: "Final Checklist", desc: "Last-minute review" },
];

export function ExportPdfDialog({ pack, open, onOpenChange }: ExportPdfDialogProps) {
  const [selected, setSelected] = useState<string[]>(
    sections.map((s) => s.id)
  );
  const [paperSize, setPaperSize] = useState<"a4" | "letter">("a4");
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleExport = async () => {
    if (selected.length === 0) {
      toast({ title: "Select at least one section", variant: "destructive" });
      return;
    }
    setBusy(true);
    try {
      await exportPackToPDF({ pack, sections: selected, paperSize });
      toast({
        title: "PDF generated",
        description: `${pack.courseName} · ${pack.examName}.pdf`,
        variant: "success",
      });
      onOpenChange(false);
    } catch (e) {
      toast({
        title: "Export failed",
        description: "Please try again",
        variant: "destructive",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Export Practice Pack as PDF
          </DialogTitle>
          <DialogDescription>
            Build a beautifully designed study guide from{" "}
            <strong>{pack.courseName}</strong>. Choose the sections to include.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-1">
          {/* Sections */}
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Sections
            </Label>
            <div className="space-y-1.5 rounded-lg border border-border p-2">
              {sections.map((s) => (
                <label
                  key={s.id}
                  className="flex items-start gap-3 p-2 rounded-md hover:bg-secondary/40 cursor-pointer transition-colors"
                >
                  <Checkbox
                    checked={selected.includes(s.id)}
                    onCheckedChange={() => toggle(s.id)}
                    className="mt-0.5"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Paper size */}
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Paper size
            </Label>
            <RadioGroup
              value={paperSize}
              onValueChange={(v) => setPaperSize(v as "a4" | "letter")}
              className="grid grid-cols-2 gap-3"
            >
              <label className="flex items-center gap-3 rounded-lg border border-border p-3 cursor-pointer hover:border-primary/40 transition-colors">
                <RadioGroupItem value="a4" id="a4" />
                <div>
                  <p className="text-sm font-medium">A4</p>
                  <p className="text-xs text-muted-foreground">210 × 297 mm</p>
                </div>
              </label>
              <label className="flex items-center gap-3 rounded-lg border border-border p-3 cursor-pointer hover:border-primary/40 transition-colors">
                <RadioGroupItem value="letter" id="letter" />
                <div>
                  <p className="text-sm font-medium">Letter</p>
                  <p className="text-xs text-muted-foreground">8.5 × 11 in</p>
                </div>
              </label>
            </RadioGroup>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleExport} disabled={busy} className="gap-1.5">
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Export PDF
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
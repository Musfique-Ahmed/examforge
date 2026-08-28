"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Plus, Sparkles, ListChecks, ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store/use-app-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Topbar } from "@/components/shell/topbar";
import { PackHeader } from "@/components/practice-pack/pack-header";
import { TopicNav } from "@/components/practice-pack/topic-nav";
import { QuestionCard } from "@/components/question/question-card";
import { QuestionInfoPanel } from "@/components/practice-pack/question-info-panel";
import { ExportPdfDialog } from "@/components/pdf/export-dialog";

export default function PackPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id as string;
  const pack = useAppStore((s) => s.packs.find((p) => p.id === id));
  const [activeTopicId, setActiveTopicId] = useState<string | "all">("all");
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(
    null
  );
  const [exportOpen, setExportOpen] = useState(false);

  const visibleQuestions = useMemo(() => {
    if (!pack) return [];
    return activeTopicId === "all"
      ? pack.questions
      : pack.questions.filter((q) => q.topicId === activeTopicId);
  }, [pack, activeTopicId]);

  const selectedQuestion = useMemo(() => {
    if (!pack || !selectedQuestionId) return undefined;
    return pack.questions.find((q) => q.id === selectedQuestionId);
  }, [pack, selectedQuestionId]);

  if (!pack) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <p className="text-lg font-serif">Practice pack not found</p>
          <Button asChild>
            <Link href="/practice-packs">View all packs</Link>
          </Button>
        </div>
      </div>
    );
  }

  const selectedTopic = pack.topics.find(
    (t) => t.id === selectedQuestion?.topicId
  );

  return (
    <>
      <Topbar title={pack.courseName} subtitle={`${pack.examName} · ${pack.questions.length} questions`} />
      <div className="flex-1">
        <PackHeader pack={pack} onExportPDF={() => setExportOpen(true)} />

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_300px] gap-6">
            {/* Left: Topic navigation */}
            <aside className="space-y-4">
              <Card>
                <CardContent className="p-3">
                  <TopicNav
                    topics={pack.topics}
                    questions={pack.questions}
                    activeTopicId={activeTopicId}
                    onTopicSelect={setActiveTopicId}
                  />
                </CardContent>
              </Card>

              <Link href={`/practice-packs/${pack.id}/exam`}>
                <Card className="group cursor-pointer transition-all hover:border-primary/40 hover:shadow-soft">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">Exam simulation</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Timed practice, topics hidden
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </aside>

            {/* Center: Questions */}
            <main className="space-y-4 min-w-0">
              <div className="flex items-baseline justify-between">
                <div>
                  <h2 className="text-lg font-semibold academic-heading">
                    {activeTopicId === "all"
                      ? "All questions"
                      : pack.topics.find((t) => t.id === activeTopicId)?.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {visibleQuestions.length}{" "}
                    {visibleQuestions.length === 1 ? "question" : "questions"}
                    {visibleQuestions.filter((q) => q.mastered).length > 0 && (
                      <>
                        {" · "}
                        <span className="text-success">
                          {visibleQuestions.filter((q) => q.mastered).length} mastered
                        </span>
                      </>
                    )}
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="gap-1">
                  <ListChecks className="h-3.5 w-3.5" />
                  Filter
                </Button>
              </div>

              <div className="space-y-3">
                {visibleQuestions.map((q) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    topic={pack.topics.find((t) => t.id === q.topicId)}
                    packId={pack.id}
                    selected={selectedQuestionId === q.id}
                    onSelect={() => setSelectedQuestionId(q.id)}
                  />
                ))}
              </div>

              <Card>
                <CardContent className="p-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-serif font-semibold">Need more practice?</p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      Add a few more questions on this topic.
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <Plus className="h-3.5 w-3.5" />
                    Add questions
                  </Button>
                </CardContent>
              </Card>
            </main>

            {/* Right: Question info panel */}
            <aside className="hidden xl:block">
              <QuestionInfoPanel
                question={selectedQuestion}
                topic={selectedTopic}
              />
            </aside>
          </div>
        </div>
      </div>

      <ExportPdfDialog
        pack={pack}
        open={exportOpen}
        onOpenChange={setExportOpen}
      />
    </>
  );
}
"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  pdf,
} from "@react-pdf/renderer";
import type { PracticePack } from "../../types";

// Register fonts (using built-in Helvetica for reliability)
Font.registerHyphenationCallback((word) => [word]);

interface ExportSpec {
  pack: PracticePack;
  sections: string[];
  paperSize: "a4" | "letter";
}

const A4 = { width: 595, height: 842 };
const LETTER = { width: 612, height: 792 };

const styles = StyleSheet.create({
  page: {
    paddingTop: 60,
    paddingBottom: 64,
    paddingHorizontal: 56,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#0F1419",
    lineHeight: 1.5,
  },
  pageHeader: {
    position: "absolute",
    top: 24,
    left: 56,
    right: 56,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 8,
    color: "#9CA3AF",
    borderBottom: 1,
    borderBottomColor: "#E8E4DD",
    paddingBottom: 8,
  },
  pageFooter: {
    position: "absolute",
    bottom: 24,
    left: 56,
    right: 56,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 8,
    color: "#9CA3AF",
    borderTop: 1,
    borderTopColor: "#E8E4DD",
    paddingTop: 8,
  },

  // Cover
  cover: {
    padding: 0,
    backgroundColor: "#FAFAF8",
    justifyContent: "space-between",
  },
  coverTop: {
    padding: 56,
    paddingTop: 80,
  },
  coverBrand: {
    fontSize: 9,
    color: "#B8651E",
    letterSpacing: 4,
    fontFamily: "Helvetica-Bold",
    marginBottom: 16,
  },
  coverTitle: {
    fontSize: 32,
    fontFamily: "Helvetica-Bold",
    color: "#0F1419",
    marginBottom: 12,
    lineHeight: 1.2,
  },
  coverSubtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 40,
  },
  coverMeta: {
    marginTop: 32,
    paddingTop: 16,
    borderTop: 1,
    borderTopColor: "#E8E4DD",
  },
  coverMetaRow: {
    flexDirection: "row",
    marginBottom: 6,
  },
  coverMetaLabel: {
    width: 100,
    fontSize: 9,
    color: "#9CA3AF",
    letterSpacing: 1,
  },
  coverMetaValue: {
    fontSize: 10,
    color: "#0F1419",
    fontFamily: "Helvetica-Bold",
  },
  coverFooter: {
    padding: 56,
    paddingBottom: 80,
    borderTop: 1,
    borderTopColor: "#E8E4DD",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  coverFooterText: {
    fontSize: 8,
    color: "#9CA3AF",
    letterSpacing: 1,
  },

  // TOC
  tocTitle: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    marginBottom: 24,
    color: "#0F1419",
  },
  tocItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottom: 1,
    borderBottomColor: "#E8E4DD",
    marginBottom: 4,
  },
  tocNumber: {
    fontSize: 9,
    color: "#B8651E",
    fontFamily: "Helvetica-Bold",
    width: 28,
  },
  tocLabel: {
    flex: 1,
    fontSize: 10,
  },
  tocPage: {
    fontSize: 9,
    color: "#6B7280",
  },

  // Section header
  sectionNumber: {
    fontSize: 9,
    color: "#B8651E",
    letterSpacing: 3,
    fontFamily: "Helvetica-Bold",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    color: "#0F1419",
    marginBottom: 8,
  },
  sectionIntro: {
    fontSize: 10,
    color: "#6B7280",
    marginBottom: 20,
    lineHeight: 1.6,
  },

  // Topic card
  topicBlock: {
    marginBottom: 18,
    padding: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 6,
    border: 1,
    borderColor: "#E8E4DD",
  },
  topicHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  topicName: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#0F1419",
  },
  topicImportance: {
    fontSize: 8,
    color: "#B8651E",
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  topicDesc: {
    fontSize: 9,
    color: "#374151",
    marginBottom: 6,
    lineHeight: 1.5,
  },
  topicConcepts: {
    fontSize: 8,
    color: "#6B7280",
    lineHeight: 1.6,
  },

  // Question
  questionCard: {
    marginBottom: 14,
    padding: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 6,
    border: 1,
    borderColor: "#E8E4DD",
  },
  questionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingBottom: 6,
    borderBottom: 1,
    borderBottomColor: "#F3F4F6",
  },
  questionMeta: {
    flexDirection: "row",
    gap: 6,
  },
  questionBadge: {
    fontSize: 7,
    color: "#B8651E",
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  questionNumber: {
    fontSize: 8,
    color: "#9CA3AF",
    fontFamily: "Helvetica-Bold",
  },
  questionText: {
    fontSize: 11,
    color: "#0F1419",
    lineHeight: 1.5,
    marginBottom: 10,
  },
  solutionLabel: {
    fontSize: 7,
    color: "#9CA3AF",
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginTop: 8,
    marginBottom: 3,
  },
  solutionText: {
    fontSize: 9,
    color: "#374151",
    lineHeight: 1.55,
  },

  // Formula box
  formulaBox: {
    marginVertical: 6,
    padding: 10,
    backgroundColor: "#F9F6F0",
    borderLeft: 3,
    borderLeftColor: "#B8651E",
    borderRadius: 2,
  },
  formulaText: {
    fontSize: 10,
    fontFamily: "Courier-Bold",
    color: "#0F1419",
  },

  // Mistake card
  mistakeCard: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#FFF7ED",
    borderLeft: 3,
    borderLeftColor: "#D97706",
    borderRadius: 2,
  },

  // Tip card
  tipCard: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#F0FDF4",
    borderLeft: 3,
    borderLeftColor: "#16A34A",
    borderRadius: 2,
  },

  // Checklist
  checklistItem: {
    flexDirection: "row",
    marginBottom: 8,
  },
  checkbox: {
    width: 12,
    height: 12,
    marginRight: 8,
    marginTop: 2,
    borderWidth: 1,
    borderColor: "#9CA3AF",
    borderRadius: 2,
  },
  checklistText: {
    flex: 1,
    fontSize: 10,
    color: "#0F1419",
    lineHeight: 1.4,
  },
});

const SECTION_INFO = [
  { id: "quick", number: "01", title: "Quick Revision", intro: "The most important concepts, definitions, and formulas — distilled for last-mile review." },
  { id: "priority", number: "02", title: "High-Priority Topics", intro: "Topics that carry the highest weight on your exam, ranked by frequency and importance." },
  { id: "topic", number: "03", title: "Topic-wise Practice", intro: "Questions grouped by topic with full, detailed solutions." },
  { id: "exam", number: "04", title: "Mixed Exam Simulation", intro: "Exam-style practice without topic labels — test your breadth and depth." },
  { id: "answer", number: "05", title: "Answer & Solution Key", intro: "Detailed solutions for the mixed exam and topic-wise questions." },
  { id: "formula", number: "06", title: "Formula Sheet", intro: "A consolidated reference of all key formulas and identities." },
  { id: "mistakes", number: "07", title: "Common Mistakes", intro: "Pitfalls students commonly fall into — avoid these." },
  { id: "tips", number: "08", title: "Exam Tips & Strategy", intro: "Strategic guidance for the day of the exam." },
  { id: "checklist", number: "09", title: "Final Checklist", intro: "Your last-minute review before walking into the exam hall." },
];

export async function exportPackToPDF(spec: ExportSpec) {
  const { pack, sections: selectedIds, paperSize } = spec;
  const size = paperSize === "a4" ? A4 : LETTER;

  const doc = (
    <ExamPackDocument pack={pack} sections={selectedIds} size={size} />
  );

  const blob = await pdf(doc).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${pack.courseName.replace(/\s+/g, "_")}_${pack.examName.replace(/\s+/g, "_")}_ExamForge.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function ExamPackDocument({
  pack,
  sections,
  size,
}: {
  pack: PracticePack;
  sections: string[];
  size: { width: number; height: number };
}) {
  return (
    <Document
      title={`${pack.courseName} — ${pack.examName}`}
      author="ExamForge"
      subject={`Practice pack generated by ExamForge`}
    >
      <CoverPage pack={pack} size={size} />
      <TocPage pack={pack} sections={sections} size={size} />

      {sections.includes("quick") && (
        <QuickRevisionPage pack={pack} size={size} />
      )}
      {sections.includes("priority") && (
        <PriorityTopicsPage pack={pack} size={size} />
      )}
      {sections.includes("topic") && (
        <TopicPracticePage pack={pack} size={size} />
      )}
      {sections.includes("exam") && (
        <MixedExamPage pack={pack} size={size} />
      )}
      {sections.includes("answer") && (
        <AnswerKeyPage pack={pack} size={size} />
      )}
      {sections.includes("formula") && (
        <FormulaSheetPage pack={pack} size={size} />
      )}
      {sections.includes("mistakes") && (
        <CommonMistakesPage pack={pack} size={size} />
      )}
      {sections.includes("tips") && (
        <ExamTipsPage pack={pack} size={size} />
      )}
      {sections.includes("checklist") && (
        <FinalChecklistPage pack={pack} size={size} />
      )}
    </Document>
  );
}

function PageHeader({ pack }: { pack: PracticePack }) {
  return (
    <View style={styles.pageHeader} fixed>
      <Text>{pack.courseName.toUpperCase()}</Text>
      <Text>{pack.examName.toUpperCase()}</Text>
    </View>
  );
}

function PageFooter({ pack }: { pack: PracticePack }) {
  return (
    <View style={styles.pageFooter} fixed>
      <Text>EXAMFORGE</Text>
      <Text
        render={({ pageNumber, totalPages }) =>
          `Page ${pageNumber} of ${totalPages}`
        }
      />
      <Text>{pack.instructor?.toUpperCase() ?? "PRACTICE PACK"}</Text>
    </View>
  );
}

function CoverPage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  return (
    <Page size={size} style={styles.cover}>
      <View style={styles.coverTop}>
        <Text style={styles.coverBrand}>EXAMFORGE</Text>
        <Text style={styles.coverTitle}>{pack.courseName}</Text>
        <Text style={styles.coverSubtitle}>{pack.examName} Practice Pack</Text>

        <View style={styles.coverMeta}>
          <View style={styles.coverMetaRow}>
            <Text style={styles.coverMetaLabel}>COURSE</Text>
            <Text style={styles.coverMetaValue}>{pack.courseName}</Text>
          </View>
          <View style={styles.coverMetaRow}>
            <Text style={styles.coverMetaLabel}>EXAM</Text>
            <Text style={styles.coverMetaValue}>{pack.examName}</Text>
          </View>
          {pack.examDate && (
            <View style={styles.coverMetaRow}>
              <Text style={styles.coverMetaLabel}>DATE</Text>
              <Text style={styles.coverMetaValue}>
                {new Date(pack.examDate).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </Text>
            </View>
          )}
          {pack.instructor && (
            <View style={styles.coverMetaRow}>
              <Text style={styles.coverMetaLabel}>INSTRUCTOR</Text>
              <Text style={styles.coverMetaValue}>{pack.instructor}</Text>
            </View>
          )}
          <View style={styles.coverMetaRow}>
            <Text style={styles.coverMetaLabel}>QUESTIONS</Text>
            <Text style={styles.coverMetaValue}>{pack.questions.length}</Text>
          </View>
          <View style={styles.coverMetaRow}>
            <Text style={styles.coverMetaLabel}>TOPICS</Text>
            <Text style={styles.coverMetaValue}>{pack.topics.length}</Text>
          </View>
        </View>
      </View>

      <View style={styles.coverFooter}>
        <Text style={styles.coverFooterText}>GENERATED BY EXAMFORGE</Text>
        <Text style={styles.coverFooterText}>
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </Text>
      </View>
    </Page>
  );
}

function TocPage({
  pack,
  sections,
  size,
}: {
  pack: PracticePack;
  sections: string[];
  size: { width: number; height: number };
}) {
  const included = SECTION_INFO.filter((s) => sections.includes(s.id));

  return (
    <Page size={size} style={styles.page}>
      <PageHeader pack={pack} />
      <Text style={styles.tocTitle}>Contents</Text>
      {included.map((s, idx) => (
        <View key={s.id} style={styles.tocItem}>
          <Text style={styles.tocNumber}>{s.number}</Text>
          <Text style={styles.tocLabel}>{s.title}</Text>
          <Text style={styles.tocPage}>{idx + 3}</Text>
        </View>
      ))}
      <PageFooter pack={pack} />
    </Page>
  );
}

function QuickRevisionPage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  return (
    <Page size={size} style={styles.page}>
      <PageHeader pack={pack} />
      <SectionHeader number="01" title="Quick Revision" intro="The most important concepts, definitions, and formulas — distilled for last-mile review." />

      {pack.topics.slice(0, 4).map((topic) => (
        <View key={topic.id} style={styles.topicBlock}>
          <View style={styles.topicHeader}>
            <Text style={styles.topicName}>{topic.name}</Text>
            <Text style={styles.topicImportance}>{topic.importance}</Text>
          </View>
          <Text style={styles.topicDesc}>{topic.description}</Text>
          <Text style={styles.topicConcepts}>
            KEY CONCEPTS: {topic.keyConcepts.join(" · ")}
          </Text>
        </View>
      ))}
      <PageFooter pack={pack} />
    </Page>
  );
}

function PriorityTopicsPage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  const highPriority = pack.topics.filter(
    (t) => t.importance === "critical" || t.importance === "high"
  );

  return (
    <Page size={size} style={styles.page}>
      <PageHeader pack={pack} />
      <SectionHeader number="02" title="High-Priority Topics" intro="Topics most likely to appear on your exam, ranked by importance and frequency." />

      {highPriority.map((t, idx) => (
        <View key={t.id} style={styles.topicBlock}>
          <View style={styles.topicHeader}>
            <Text style={styles.topicName}>{idx + 1}. {t.name}</Text>
            <Text style={styles.topicImportance}>{t.importance.toUpperCase()}</Text>
          </View>
          <Text style={styles.topicDesc}>{t.description}</Text>
          <Text style={styles.topicConcepts}>
            FREQUENCY: {t.questionFrequency}% · CONCEPTS: {t.keyConcepts.slice(0, 5).join(", ")}
          </Text>
        </View>
      ))}
      <PageFooter pack={pack} />
    </Page>
  );
}

function TopicPracticePage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  return (
    <>
      {pack.topics.map((topic) => {
        const questions = pack.questions.filter((q) => q.topicId === topic.id);
        if (questions.length === 0) return null;

        return (
          <Page key={topic.id} size={size} style={styles.page}>
            <PageHeader pack={pack} />
            <SectionHeader
              number="03"
              title={`${topic.name} — Practice`}
              intro={`${questions.length} questions on ${topic.name}, with detailed solutions.`}
            />
            {questions.map((q) => (
              <QuestionCard key={q.id} q={q} showSolution />
            ))}
            <PageFooter pack={pack} />
          </Page>
        );
      })}
    </>
  );
}

function MixedExamPage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  return (
    <Page size={size} style={styles.page}>
      <PageHeader pack={pack} />
      <SectionHeader
        number="04"
        title="Mixed Exam Simulation"
        intro="Exam-style practice. Topic labels are intentionally hidden — refer to the Answer Key after attempting."
      />
      {pack.questions.slice(0, 15).map((q) => (
        <View key={q.id} style={styles.questionCard}>
          <View style={styles.questionHeader}>
            <View style={styles.questionMeta}>
              <Text style={styles.questionBadge}>{q.difficulty}</Text>
              <Text style={styles.questionBadge}>{q.type}</Text>
            </View>
            <Text style={styles.questionNumber}>Q{q.number}</Text>
          </View>
          <Text style={styles.questionText}>{q.question}</Text>
        </View>
      ))}
      <PageFooter pack={pack} />
    </Page>
  );
}

function AnswerKeyPage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  return (
    <Page size={size} style={styles.page}>
      <PageHeader pack={pack} />
      <SectionHeader
        number="05"
        title="Answer & Solution Key"
        intro="Detailed solutions for all questions."
      />
      {pack.questions.slice(0, 20).map((q) => (
        <View key={q.id} style={styles.questionCard}>
          <View style={styles.questionHeader}>
            <Text style={styles.questionNumber}>Q{q.number}</Text>
            <Text style={styles.questionBadge}>{q.difficulty}</Text>
          </View>
          <Text style={styles.questionText}>{q.question}</Text>
          <Text style={styles.solutionLabel}>ANSWER</Text>
          <Text style={styles.solutionText}>{q.answer}</Text>
          <Text style={styles.solutionLabel}>SOLUTION</Text>
          <Text style={styles.solutionText}>{q.solution}</Text>
          <Text style={styles.solutionLabel}>EXAM TIP</Text>
          <Text style={styles.solutionText}>{q.examTip}</Text>
        </View>
      ))}
      <PageFooter pack={pack} />
    </Page>
  );
}

function FormulaSheetPage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  const formulas: Record<string, string[]> = {
    "Relational Algebra": [
      "σ_condition(R) — Selection",
      "π_attrs(R) — Projection",
      "R ⋈ S — Natural Join",
      "R − S — Set Difference",
      "R ÷ S — Division",
    ],
    "Functional Dependencies": [
      "Reflexivity: Y ⊆ X ⇒ X → Y",
      "Augmentation: X → Y ⇒ XZ → YZ",
      "Transitivity: X → Y, Y → Z ⇒ X → Z",
      "Union: X → Y, X → Z ⇒ X → YZ",
      "Decomposition: X → YZ ⇒ X → Y",
    ],
    "SQL": [
      "SELECT a, COUNT(*) FROM t GROUP BY a",
      "LEFT JOIN preserves unmatched left rows",
      "Window: SUM(x) OVER (PARTITION BY k ORDER BY t)",
    ],
    "Transactions": [
      "ACID = Atomicity, Consistency, Isolation, Durability",
      "Strict 2PL holds write locks until commit",
      "Recovery uses undo/redo logs",
    ],
  };

  return (
    <Page size={size} style={styles.page}>
      <PageHeader pack={pack} />
      <SectionHeader
        number="06"
        title="Formula Sheet"
        intro="A consolidated reference of all key formulas and identities."
      />
      {Object.entries(formulas).map(([topic, list]) => (
        <View key={topic} style={styles.topicBlock}>
          <Text style={styles.topicName}>{topic}</Text>
          {list.map((f, i) => (
            <View key={i} style={styles.formulaBox}>
              <Text style={styles.formulaText}>{f}</Text>
            </View>
          ))}
        </View>
      ))}
      <PageFooter pack={pack} />
    </Page>
  );
}

function CommonMistakesPage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  return (
    <Page size={size} style={styles.page}>
      <PageHeader pack={pack} />
      <SectionHeader
        number="07"
        title="Common Mistakes"
        intro="Pitfalls students commonly fall into — review these carefully."
      />
      {pack.topics.map((topic) =>
        topic.commonMistakes.map((m, i) => (
          <View key={`${topic.id}-${i}`} style={styles.mistakeCard}>
            <Text style={styles.topicName}>{topic.name}</Text>
            <Text style={[styles.solutionText, { marginTop: 4 }]}>{m}</Text>
          </View>
        ))
      )}
      <PageFooter pack={pack} />
    </Page>
  );
}

function ExamTipsPage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  const tips = pack.questions.slice(0, 8).map((q) => q.examTip);

  return (
    <Page size={size} style={styles.page}>
      <PageHeader pack={pack} />
      <SectionHeader
        number="08"
        title="Exam Tips & Strategy"
        intro="Strategic guidance for the day of the exam."
      />
      {tips.map((tip, idx) => (
        <View key={idx} style={styles.tipCard}>
          <Text style={styles.topicName}>Tip {idx + 1}</Text>
          <Text style={[styles.solutionText, { marginTop: 4 }]}>{tip}</Text>
        </View>
      ))}
      <PageFooter pack={pack} />
    </Page>
  );
}

function FinalChecklistPage({ pack, size }: { pack: PracticePack; size: typeof A4 }) {
  const items = [
    `Reviewed all ${pack.topics.length} topics`,
    `Practiced all ${pack.questions.length} questions`,
    `Verified formulas and definitions`,
    `Marked difficult questions for review`,
    `Re-attempted missed questions`,
    `Confirmed exam date and venue`,
    `Prepared required materials and ID`,
    `Got a full night's sleep before the exam`,
    `Arrived 15 minutes early`,
    `Read each question carefully before answering`,
  ];

  return (
    <Page size={size} style={styles.page}>
      <PageHeader pack={pack} />
      <SectionHeader
        number="09"
        title="Final Checklist"
        intro="Your last-minute review before walking into the exam hall."
      />
      {items.map((item, idx) => (
        <View key={idx} style={styles.checklistItem}>
          <View style={styles.checkbox} />
          <Text style={styles.checklistText}>{item}</Text>
        </View>
      ))}
      <PageFooter pack={pack} />
    </Page>
  );
}

function SectionHeader({
  number,
  title,
  intro,
}: {
  number: string;
  title: string;
  intro: string;
}) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.sectionNumber}>SECTION {number}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionIntro}>{intro}</Text>
    </View>
  );
}

function QuestionCard({
  q,
  showSolution,
}: {
  q: import("../../types").Question;
  showSolution?: boolean;
}) {
  return (
    <View style={styles.questionCard} wrap={false}>
      <View style={styles.questionHeader}>
        <View style={styles.questionMeta}>
          <Text style={styles.questionBadge}>{q.difficulty}</Text>
          <Text style={styles.questionBadge}>{q.type}</Text>
          <Text style={styles.questionBadge}>{q.priority}</Text>
        </View>
        <Text style={styles.questionNumber}>Q{q.number}</Text>
      </View>
      <Text style={styles.questionText}>{q.question}</Text>
      {showSolution && (
        <>
          <Text style={styles.solutionLabel}>SOLUTION</Text>
          <Text style={styles.solutionText}>{q.solution}</Text>
          <Text style={styles.solutionLabel}>APPROACH</Text>
          <Text style={styles.solutionText}>{q.howToApproach}</Text>
          <Text style={styles.solutionLabel}>COMMON MISTAKE</Text>
          <Text style={styles.solutionText}>{q.commonMistake}</Text>
          <Text style={styles.solutionLabel}>EXAM TIP</Text>
          <Text style={styles.solutionText}>{q.examTip}</Text>
        </>
      )}
    </View>
  );
}
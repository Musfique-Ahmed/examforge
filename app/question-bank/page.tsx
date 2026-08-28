import { Topbar } from "@/components/shell/topbar";
import { QuestionBankView } from "@/components/question-bank/question-bank-view";

export default function QuestionBankPage() {
  return (
    <>
      <Topbar title="Question Bank" subtitle="All your practice questions" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fade-in">
        <div className="mx-auto max-w-6xl">
          <QuestionBankView />
        </div>
      </main>
    </>
  );
}
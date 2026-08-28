import { Topbar } from "@/components/shell/topbar";
import { CoursesList } from "@/components/courses/courses-list";

export default function CoursesPage() {
  return (
    <>
      <Topbar title="My Courses" subtitle="Your study catalog" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fade-in">
        <div className="mx-auto max-w-6xl">
          <CoursesList />
        </div>
      </main>
    </>
  );
}
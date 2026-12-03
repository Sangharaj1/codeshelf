import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AssessmentPlayer } from "@/components/practice/AssessmentPlayer";
import { chaptersOf } from "@/lib/chapters";
import { getCourse } from "@/lib/courses";
import { getQuiz } from "@/lib/quiz";
import { assessmentId } from "@/lib/practice-quiz";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ course: string }>;
}): Promise<Metadata> {
  const { course: slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Assessment not found" };
  return {
    title: `${course.title} chapter assessment`,
    description: `A randomised chapter assessment for ${course.title}, built from the existing lesson question banks.`,
  };
}

export default async function ChapterAssessmentPage({
  params,
  searchParams,
}: {
  params: Promise<{ course: string }>;
  searchParams: Promise<{ chapter?: string }>;
}) {
  const { course: slug } = await params;
  const { chapter: chapterParam } = await searchParams;
  const course = getCourse(slug);
  if (!course) notFound();

  const chapters = chaptersOf(course);
  const requested = Number(chapterParam ?? 0);
  const index =
    Number.isInteger(requested) && requested >= 0 && requested < chapters.length
      ? requested
      : 0;
  const chapter = chapters[index];

  const questions = chapter.lessons.flatMap((lesson) =>
    getQuiz(course.slug, lesson.slug).map((question) => ({
      ...question,
      lesson: lesson.slug,
      lessonTitle: lesson.title,
    })),
  );

  return (
    <main className="pr-page">
      <div className="shell pr-narrow">
        {questions.length === 0 ? (
          <div className="empty-state">
            <h1>No questions for this chapter yet</h1>
            <p>
              The chapter assessment is generated from the lesson question banks,
              and this chapter does not have one.
            </p>
            <Link href="/practice/assessment" className="btn btn-ghost">
              Choose another chapter
            </Link>
          </div>
        ) : (
          <AssessmentPlayer
            id={assessmentId(course.slug, index)}
            courseSlug={course.slug}
            courseTitle={course.title}
            chapterTitle={chapter.title}
            questions={questions}
          />
        )}

        <nav className="pr-chapter-nav" aria-label="Chapters">
          {chapters.map((item, itemIndex) => (
            <Link
              key={item.title}
              href={`/practice/assessment/${course.slug}?chapter=${itemIndex}`}
              aria-current={itemIndex === index ? "page" : undefined}
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}

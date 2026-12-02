import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/PrintButton";
import { Markdown } from "@/lib/markdown";
import { courses, getCourse } from "@/lib/courses";

export function generateStaticParams() {
  return courses
    .filter((course) => Boolean(course.cheatSheet))
    .map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course?.cheatSheet) return { title: "Cheat sheet not found" };
  return {
    title: `${course.title} cheat sheet`,
    description: `A printable one-page revision sheet for ${course.title}.`,
  };
}

export default async function CheatSheetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course?.cheatSheet) notFound();

  return (
    <main className="shell cheatsheet-page">
      <header className="cheatsheet-head">
        <div>
          <p className="crumb">
            <Link href="/courses">Courses</Link> /{" "}
            <Link href={`/courses/${course.slug}`}>{course.title}</Link> / Cheat
            sheet
          </p>
          <h1>{course.title} cheat sheet</h1>
          <p>{course.cheatSheetIntro ?? course.blurb}</p>
        </div>
        <PrintButton />
      </header>

      <Markdown source={course.cheatSheet} />

      <p className="step-before">
        <Link href={`/courses/${course.slug}`}>← Back to {course.title}</Link>
        {course.test?.length ? (
          <>
            {" · "}
            <Link href={`/courses/${course.slug}/test`}>
              Take the {course.test.length}-question course test
            </Link>
          </>
        ) : null}
      </p>
    </main>
  );
}

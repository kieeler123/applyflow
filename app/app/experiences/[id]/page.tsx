import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DeleteButton from "../delete-button";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { id } = await params;

  const supabase = await createClient();

  // 현재 로그인 사용자 확인
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  // 현재 사용자가 소유한 경험만 조회
  const { data: experience, error } = await supabase
    .from("experiences")
    .select(
      "id, title, organization, role, start_date, end_date, situation, task, action, result, reflection, created_at",
    )
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    console.error("경험 상세 조회 오류:", error.message);

    return (
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-xl font-bold">경험을 불러오지 못했습니다.</h1>
        <p className="mt-2 text-sm text-gray-600">
          잠시 후 다시 시도해 주세요.
        </p>
        <Link href="/app/experiences" className="mt-4 inline-block underline">
          목록으로 돌아가기
        </Link>
      </main>
    );
  }

  if (!experience) {
    notFound();
  }

  const sections = [
    { label: "상황 (Situation)", value: experience.situation },
    { label: "과제 (Task)", value: experience.task },
    { label: "행동 (Action)", value: experience.action },
    { label: "결과 (Result)", value: experience.result },
    { label: "배운 점 (Reflection)", value: experience.reflection },
  ];

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Link
        href="/app/experiences"
        className="text-sm text-blue-600 hover:underline"
      >
        ← 경험 목록으로
      </Link>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{experience.title}</h1>

        <div className="flex items-center gap-2">
          <Link
            href={`/app/experiences/${experience.id}/edit`}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            경험 수정
          </Link>

          <DeleteButton
            experienceId={experience.id}
            experienceTitle={experience.title}
          />
        </div>
      </div>

      <div className="mt-3 space-y-1 text-sm text-gray-600">
        {experience.organization && <p>기관: {experience.organization}</p>}

        {experience.role && <p>역할: {experience.role}</p>}

        {(experience.start_date || experience.end_date) && (
          <p>
            기간: {experience.start_date ?? "미입력"}
            {" ~ "}
            {experience.end_date ?? "미입력"}
          </p>
        )}
      </div>

      <div className="mt-8 space-y-5">
        {sections.map((section) => (
          <section
            key={section.label}
            className="rounded-lg border border-gray-200 p-5"
          >
            <h2 className="mb-3 font-semibold">{section.label}</h2>

            <p className="whitespace-pre-wrap text-sm leading-7 text-gray-700">
              {section.value || "작성된 내용이 없습니다."}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateExperience } from "@/app/app/experiences/actions";
import SubmitButton from "@/app/app/experiences/submit-button";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditExperiencePage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: experience, error } = await supabase
    .from("experiences")
    .select(
      "id, title, organization, role, start_date, end_date, situation, task, action, result, reflection",
    )
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    throw new Error("경험 정보를 불러오지 못했습니다.");
  }

  if (!experience) {
    notFound();
  }

  const updateAction = updateExperience.bind(null, experience.id);

  const starFields = [
    {
      name: "situation",
      label: "상황 (Situation)",
      placeholder: "어떤 상황에서 진행한 경험인가요?",
      value: experience.situation,
    },
    {
      name: "task",
      label: "과제 (Task)",
      placeholder: "당시 해결해야 했던 문제나 목표는 무엇인가요?",
      value: experience.task,
    },
    {
      name: "action",
      label: "행동 (Action)",
      placeholder: "문제를 해결하기 위해 구체적으로 무엇을 했나요?",
      value: experience.action,
    },
    {
      name: "result",
      label: "결과 (Result)",
      placeholder: "어떤 성과나 변화가 있었나요?",
      value: experience.result,
    },
    {
      name: "reflection",
      label: "배운 점 (Reflection)",
      placeholder: "이 경험을 통해 무엇을 배우고 성장했나요?",
      value: experience.reflection,
    },
  ];

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <Link
        href={`/app/experiences/${experience.id}`}
        className="text-sm text-blue-600 hover:underline"
      >
        ← 경험 상세로 돌아가기
      </Link>

      <h1 className="mb-8 mt-6 text-2xl font-bold">경험 수정</h1>

      <form action={updateAction} className="space-y-8">
        {/* 기본 정보 */}
        <section className="space-y-5">
          <h2 className="border-b pb-3 text-lg font-bold">기본 정보</h2>

          <div>
            <label htmlFor="title" className="mb-2 block font-medium">
              경험 제목 *
            </label>

            <input
              id="title"
              name="title"
              required
              maxLength={200}
              defaultValue={experience.title}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label htmlFor="organization" className="mb-2 block font-medium">
              활동 기관
            </label>

            <input
              id="organization"
              name="organization"
              defaultValue={experience.organization ?? ""}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label htmlFor="role" className="mb-2 block font-medium">
              담당 역할
            </label>

            <input
              id="role"
              name="role"
              defaultValue={experience.role ?? ""}
              className="w-full rounded-lg border p-3"
            />
          </div>
        </section>

        {/* 활동 기간 */}
        <section className="space-y-5">
          <h2 className="border-b pb-3 text-lg font-bold">활동 기간</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="start_date" className="mb-2 block font-medium">
                시작일
              </label>

              <input
                id="start_date"
                name="start_date"
                type="date"
                defaultValue={experience.start_date ?? ""}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label htmlFor="end_date" className="mb-2 block font-medium">
                종료일
              </label>

              <input
                id="end_date"
                name="end_date"
                type="date"
                defaultValue={experience.end_date ?? ""}
                className="w-full rounded-lg border p-3"
              />
            </div>
          </div>
        </section>

        {/* STAR 경험 정리 */}
        <section className="space-y-5">
          <h2 className="border-b pb-3 text-lg font-bold">경험 상세 정리</h2>

          <p className="text-sm text-gray-600">
            상황, 과제, 행동, 결과, 배운 점을 작성해 자기소개서에 활용할 경험을
            정리하세요.
          </p>

          {starFields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-2 block font-medium">
                {field.label}
              </label>

              <textarea
                id={field.name}
                name={field.name}
                rows={5}
                defaultValue={field.value ?? ""}
                placeholder={field.placeholder}
                className="w-full resize-y rounded-lg border p-3"
              />
            </div>
          ))}
        </section>

        {/* 저장 버튼 */}
        <div className="flex gap-3 border-t pt-6">
          <SubmitButton label="변경사항 저장" pendingLabel="수정 중..." />

          <Link
            href={`/app/experiences/${experience.id}`}
            className="rounded-lg border px-5 py-3"
          >
            취소
          </Link>
        </div>
      </form>
    </main>
  );
}

import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ExperiencesPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: experiences, error } = await supabase
    .from("experiences")
    .select("id, title, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <main className="mx-auto max-w-4xl p-6">
        <h1 className="text-2xl font-bold">경험 관리</h1>
        <p className="mt-4 text-red-600">경험 목록을 불러오지 못했습니다.</p>
        <p className="mt-2 text-sm text-gray-500">{error.message}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">내 경험 관리</h1>

        <Link
          href="/app/experiences/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          경험 등록
        </Link>
      </div>

      {!experiences?.length ? (
        <div className="rounded-xl border p-8 text-center">
          <p>아직 등록한 경험이 없습니다.</p>
          <p className="mt-2 text-sm text-gray-500">
            첫 번째 경험을 등록해 보세요.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {experiences.map((experience) => (
            <Link
              key={experience.id}
              href={`/app/experiences/${experience.id}`}
              className="block rounded-xl border border-gray-300 p-4 hover:bg-gray-50"
            >
              <h2 className="font-semibold">{experience.title}</h2>

              <p className="mt-2 text-sm text-gray-500">
                {new Date(experience.created_at).toLocaleDateString("ko-KR")}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

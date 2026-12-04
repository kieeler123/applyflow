/**
 * ApplyFlow
 * AF-403: 지원 관리 목록 페이지
 */

import Link from "next/link";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

import {
  APPLICATION_STATUS_LABELS,
  APPLICATION_STATUS_STYLES,
} from "@/lib/constants/applications";

import {
  isApplicationStatus,
  isActiveApplicationStatus,
} from "@/lib/validations/applications";

import type { Application } from "@/types/application";

export const dynamic = "force-dynamic";

/**
 * 목록 조회에 필요한 데이터 타입
 */
type ApplicationListItem = Pick<
  Application,
  "id" | "company_name" | "position" | "deadline_at" | "created_at"
> & {
  status: unknown;
};

/**
 * 한국 시간 기준 날짜 표시
 */
function formatDate(value: string | null): string {
  if (!value) {
    return "미정";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "날짜 확인 필요";
  }

  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export default async function ApplicationsPage() {
  const supabase = await createClient();

  // AF-403-04: 사용자 인증 확인
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  // AF-403-03: 본인의 지원 목록 조회
  const { data, error } = await supabase
    .from("applications")
    .select("id, company_name, position, deadline_at, status, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });

  // AF-403-08: 조회 오류 처리
  if (error) {
    console.error("[Applications] List query failed", {
      code: error.code,
      message: error.message,
    });

    return (
      <main className="mx-auto max-w-4xl space-y-6 p-6">
        <h1 className="text-2xl font-bold">지원 관리</h1>

        <section
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-6"
        >
          <h2 className="font-semibold text-red-700">
            지원 정보를 불러오지 못했습니다.
          </h2>

          <p className="mt-2 text-sm text-red-600">
            잠시 후 페이지를 새로고침해 주세요.
          </p>
        </section>

        <Link
          href="/app/dashboard"
          className="text-sm text-blue-600 hover:underline"
        >
          대시보드로 돌아가기
        </Link>
      </main>
    );
  }

  const applications: ApplicationListItem[] = data ?? [];

  const totalCount = applications.length;

  const activeCount = applications.filter((application) =>
    isActiveApplicationStatus(application.status),
  ).length;

  // AF-403-05: 지원 목록 UI
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">지원 관리</h1>

          <p className="text-sm text-gray-500">
            채용 공고와 지원 진행 상황을 관리하세요.
          </p>
        </div>

        {/* AF-404에서 지원 등록 페이지 연결 */}
        <button
          type="button"
          disabled
          className="cursor-not-allowed rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-500"
        >
          + 지원 등록 (준비 중)
        </button>
      </header>

      {/* 지원 현황 요약 */}
      <section aria-label="지원 현황" className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">전체 지원</p>

          <p className="mt-2 text-2xl font-bold">
            {totalCount}
            <span className="ml-1 text-sm font-normal">건</span>
          </p>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">진행 중인 지원</p>

          <p className="mt-2 text-2xl font-bold text-blue-600">
            {activeCount}
            <span className="ml-1 text-sm font-normal">건</span>
          </p>
        </div>
      </section>

      {/* AF-403-07: 데이터가 없는 상태 */}
      {applications.length === 0 ? (
        <section className="rounded-xl border p-10 text-center">
          <h2 className="text-lg font-semibold">
            등록된 지원 정보가 없습니다.
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            관심 있는 채용 공고를 등록하고 지원 일정을 관리해 보세요.
          </p>

          <p className="mt-4 text-xs text-gray-400">
            지원 등록 기능은 다음 단계에서 제공됩니다.
          </p>
        </section>
      ) : (
        <section aria-label="지원 목록" className="space-y-3">
          {applications.map((application) => {
            // AF-403-06: 지원 상태 검증 및 스타일
            const status = application.status;

            const statusLabel = isApplicationStatus(status)
              ? APPLICATION_STATUS_LABELS[status]
              : "알 수 없는 상태";

            const statusStyle = isApplicationStatus(status)
              ? APPLICATION_STATUS_STYLES[status]
              : "bg-gray-100 text-gray-600";

            return (
              <article
                key={application.id}
                className="rounded-xl border border-gray-300 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="break-words text-lg font-semibold">
                      {application.company_name}
                    </h2>

                    <p className="mt-1 break-words text-sm text-gray-600">
                      {application.position}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle}`}
                  >
                    {statusLabel}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t pt-3 text-sm text-gray-500">
                  <p>마감일: {formatDate(application.deadline_at)}</p>

                  <p>등록일: {formatDate(application.created_at)}</p>
                </div>
              </article>
            );
          })}
        </section>
      )}

      <footer className="border-t pt-4">
        <Link
          href="/app/dashboard"
          className="text-sm text-blue-600 hover:underline"
        >
          ← 대시보드로 돌아가기
        </Link>
      </footer>
    </main>
  );
}

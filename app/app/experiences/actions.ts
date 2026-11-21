"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createExperience(formData: FormData) {
  const submissionId = String(formData.get("submission_id") ?? "").trim();

  const uuidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  if (!uuidPattern.test(submissionId)) {
    throw new Error("잘못된 제출 요청입니다.");
  }
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const getText = (name: string) => String(formData.get(name) ?? "").trim();

  const title = getText("title");
  const organization = getText("organization");
  const role = getText("role");

  const startDate = getText("start_date");
  const endDate = getText("end_date");

  const situation = getText("situation");
  const task = getText("task");
  const action = getText("action");
  const result = getText("result");
  const reflection = getText("reflection");

  // 제목 검증
  if (!title || title.length > 200) {
    throw new Error("경험 제목은 1~200자로 입력해 주세요.");
  }

  // 날짜 검증
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  const isValidDate = (value: string) => {
    if (!datePattern.test(value)) return false;

    const date = new Date(`${value}T00:00:00Z`);

    return (
      !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
    );
  };

  if (startDate && !isValidDate(startDate)) {
    throw new Error("올바른 시작일을 입력해 주세요.");
  }

  if (endDate && !isValidDate(endDate)) {
    throw new Error("올바른 종료일을 입력해 주세요.");
  }

  if (startDate && endDate && startDate > endDate) {
    throw new Error("종료일은 시작일보다 빠를 수 없습니다.");
  }

  // Supabase에 경험 저장
  const { data: experience, error } = await supabase
    .from("experiences")
    .insert({
      user_id: user.id,
      submission_id: submissionId,
      title,
      organization: organization || null,
      role: role || null,
      start_date: startDate || null,
      end_date: endDate || null,
      situation: situation || null,
      task: task || null,
      action: action || null,
      result: result || null,
      reflection: reflection || null,
    })
    .select("id")
    .single();

  if (error) {
    // PostgreSQL UNIQUE 제약 조건 위반
    if (error.code === "23505") {
      const { data: existing, error: lookupError } = await supabase
        .from("experiences")
        .select("id")
        .eq("user_id", user.id)
        .eq("submission_id", submissionId)
        .maybeSingle();

      if (lookupError) {
        console.error("중복 제출 조회 오류:", lookupError.message);

        throw new Error("기존 저장 결과를 확인하지 못했습니다.");
      }

      if (existing) {
        revalidatePath("/app/experiences");

        redirect(`/app/experiences/${existing.id}`);
      }
    }

    console.error("경험 등록 오류:", error.message);

    throw new Error("경험 등록에 실패했습니다.");
  }

  revalidatePath("/app/experiences");

  redirect(`/app/experiences/${experience.id}`);
}

export async function updateExperience(
  experienceId: string,
  formData: FormData,
) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const getText = (name: string) => String(formData.get(name) ?? "").trim();

  const title = getText("title");
  const organization = getText("organization");
  const role = getText("role");

  const startDate = getText("start_date");
  const endDate = getText("end_date");

  const situation = getText("situation");
  const task = getText("task");
  const action = getText("action");
  const result = getText("result");
  const reflection = getText("reflection");

  if (!title || title.length > 200) {
    throw new Error("경험 제목은 1~200자로 입력해 주세요.");
  }

  // 날짜 형식 검증
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  const isValidDate = (value: string) => {
    if (!datePattern.test(value)) return false;

    const date = new Date(`${value}T00:00:00Z`);

    return (
      !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
    );
  };

  if (startDate && !isValidDate(startDate)) {
    throw new Error("올바른 시작일을 입력해 주세요.");
  }

  if (endDate && !isValidDate(endDate)) {
    throw new Error("올바른 종료일을 입력해 주세요.");
  }

  if (startDate && endDate && startDate > endDate) {
    throw new Error("종료일은 시작일보다 빠를 수 없습니다.");
  }

  const { data: updated, error } = await supabase
    .from("experiences")
    .update({
      title,
      organization: organization || null,
      role: role || null,
      start_date: startDate || null,
      end_date: endDate || null,
      situation: situation || null,
      task: task || null,
      action: action || null,
      result: result || null,
      reflection: reflection || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", experienceId)
    .eq("user_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("경험 수정 오류:", error.message);
    throw new Error("경험 수정에 실패했습니다.");
  }

  if (!updated) {
    throw new Error("수정할 경험을 찾을 수 없습니다.");
  }

  revalidatePath("/app/experiences");
  revalidatePath(`/app/experiences/${experienceId}`);
  revalidatePath(`/app/experiences/${experienceId}/edit`);

  redirect(`/app/experiences/${experienceId}`);
}

export async function deleteExperience(experienceId: string) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: deleted, error } = await supabase
    .from("experiences")
    .delete()
    .eq("id", experienceId)
    .eq("user_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("경험 삭제 오류:", error.message);
    throw new Error("경험 삭제에 실패했습니다.");
  }

  if (!deleted) {
    throw new Error("삭제할 경험을 찾을 수 없거나 삭제 권한이 없습니다.");
  }

  revalidatePath("/app/experiences");
  revalidatePath(`/app/experiences/${experienceId}`);

  redirect("/app/experiences");
}

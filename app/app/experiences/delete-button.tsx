"use client";

import { useState, useTransition } from "react";
import { deleteExperience } from "./actions";

type DeleteButtonProps = {
  experienceId: string;
  experienceTitle: string;
};

export default function DeleteButton({
  experienceId,
  experienceTitle,
}: DeleteButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState("");

  function handleDelete() {
    setErrorMessage("");

    startTransition(async () => {
      try {
        await deleteExperience(experienceId);
      } catch (error) {
        console.error("경험 삭제 요청 오류:", error);

        setErrorMessage("경험을 삭제하지 못했습니다. 다시 시도해 주세요.");
      }
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setErrorMessage("");
          setIsOpen(true);
        }}
        className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
      >
        경험 삭제
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <h2
              id="delete-dialog-title"
              className="text-xl font-bold text-gray-900"
            >
              경험을 삭제하시겠습니까?
            </h2>

            <p
              id="delete-dialog-description"
              className="mt-3 text-sm leading-6 text-gray-600"
            >
              <strong className="text-gray-900">{experienceTitle}</strong>
              {" 경험을 삭제합니다. 삭제한 경험은 복구할 수 없습니다."}
            </p>

            {errorMessage && (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
              >
                {errorMessage}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isPending}
                onClick={() => setIsOpen(false)}
                className="rounded-lg border px-4 py-2 text-sm disabled:opacity-50"
              >
                취소
              </button>

              <button
                type="button"
                disabled={isPending}
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {isPending ? "삭제 중..." : "삭제하기"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

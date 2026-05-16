"use client";
import { createEvent, createStore } from "effector";
import { useUnit } from "effector-react";
import { ReactNode } from "react";

export const openModal = createEvent<ReactNode>();
export const closeModal = createEvent();

export const $isShowModal = createStore(false)
  .on(openModal, () => true)
  .on(closeModal, () => false);

export const $modalContent = createStore<ReactNode | null>(null)
  .on(openModal, (_, content) => content)
  .reset(closeModal);

export const Modal = () => {
  const [isShowModal, content] = useUnit([$isShowModal, $modalContent]);
  if (!isShowModal) return null;

   return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={() => closeModal()}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-[#23242B] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {content}
      </div>
    </div>
  );
};

"use client";

import { useRouter } from "next/navigation";

export const ButtonBack = () => {
  const route = useRouter();

  return (
    <button type="button" className="text-sm px-2 cursor-pointer text-red-300 inline-block" onClick={() => route.back()}>
      back
    </button>
  );
};

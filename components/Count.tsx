"use client";

import { useState } from "react";

export default function Count() {
  const [count, setCount] = useState(0);

  return (
    <div className="">
      <button className="size-10 bg-slate-200 rounded" onClick={() => setCount((c) => c - 1)}>
        -
      </button>
      <span className="inline-block size-10 text-center">{count}</span>
      <button className="size-10 bg-slate-200 rounded" onClick={() => setCount((c) => c + 1)}>
        +
      </button>
    </div>
  );
}

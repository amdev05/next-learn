"use client";

import { useState } from "react";

export default function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  function handleClick() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }
  return (
    <button type="button" className="cursor-pointer bg-blue-500 hover:bg-blue-500/95 outline-offset-2 active:outline-2 active:outline-blue-800 text-white px-4 py-2 rounded-full" onClick={handleClick}>
      {copied ? "Copied" : "Copy Link"}
    </button>
  );
}

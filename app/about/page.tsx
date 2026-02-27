import { marked } from "marked";
import { readFile } from "node:fs/promises";
import { Metadata } from "next";
import CopyLinkButton from "@/components/CopyLinkButton";

export const metadata: Metadata = {
  title: "About Me",
  description: "Project for Next Learning",
};

export default async function About() {
  const text = await readFile("./content/about.md", "utf8");
  const html = await marked(text);

  return (
    <div className="p-5">
      <h1 className="font-bold">About</h1>

      <article dangerouslySetInnerHTML={{ __html: html }} className="prose" />

      <CopyLinkButton />
    </div>
  );
}

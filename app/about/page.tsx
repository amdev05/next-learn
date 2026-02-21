import Link from "next/link";

export default function About() {
  return (
    <div className="h-500 w-full bg-sky-200 flex flex-col justify-between">
      <p>top</p>
      <Link href={"/products/1"}>Products 1</Link>
      <p>bottom</p>
    </div>
  );
}

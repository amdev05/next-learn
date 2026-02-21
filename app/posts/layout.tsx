import Link from "next/link";

export default function PostsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="">
      <nav className="bg-sky-600 px-4">
        <div className="h-11 flex items-center">
          <ul className="font-bold text-white">
            <li className="">
              <Link href={`/posts`}>Home</Link>
            </li>
          </ul>
        </div>
      </nav>

      {children}
    </div>
  );
}

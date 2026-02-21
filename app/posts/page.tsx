import Link from "next/link";

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

async function getPost(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export default async function Posts() {
  const posts = await getPost();

  return (
    <div className="p-5">
      <header className="mb-4">
        <h1 className="font-bold text-xl">List Posts</h1>
      </header>

      <section className="">
        <ul className="space-y-2">
          {posts.map((post) => (
            <li className="" key={post.id}>
              <Link href={`/posts/${post.id}`} prefetch={false} className=" ">
                <div className="bg-slate-100 p-2.5 ">{post.title}</div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

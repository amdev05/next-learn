import { ButtonBack } from "@/components/back-button";
import Image from "next/image";

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

async function getPostById(id: string): Promise<Post> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
}

export default async function post(props: PageProps<"/posts/[id]">) {
  const { id } = await props.params;
  const post = await getPostById(id);
  //   const route = useRouter();

  return (
    <div className="p-5">
      <ButtonBack />
      <header className="mb-1">
        <h1 className="font-semibold">{post.title}</h1>
      </header>

      <section>
        <p className="">{post.body}</p>

        {/* <figure>
          <picture>
            <source srcSet="https://www.apple.com/assets-www/en_WW/mac/banner_card_2up/medium/trade_in_1a32fec93_2x.png" width={200} height={200} />
          </picture>
        </figure> */}

        <Image alt="image" src="https://www.apple.com/assets-www/en_WW/mac/banner_card_2up/medium/trade_in_1a32fec93_2x.png" width={200} height={200} />
      </section>
    </div>
  );
}

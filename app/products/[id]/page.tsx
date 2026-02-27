import Count from "@/components/Count";
import { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Product 1",
//   description: "this product is product 1",
// };

export async function generateMetadata(props: PageProps<"/products/[id]">) {
  const { id } = await props.params;
  return {
    title: `Product ${id}`,
    description: `this product is product ${id}`,
  };
}

export default async function product(props: PageProps<"/products/[id]">) {
  const { id } = await props.params;

  return (
    <div className="h-300">
      produk {id}
      <div className="">
        <Count />
      </div>
    </div>
  );
}

// export default async function product({ params }: { params: Promise<{ id: string }> }) {
//   const { id } = await params;

//   return (
//     <div className="">
//       produk {id}
//       <div className="">
//         <Count />
//       </div>
//     </div>
//   );
// }

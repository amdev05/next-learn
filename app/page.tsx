import Image from "next/image";
import { NAVPRODUCTDATA } from "@/public";
import Link from "next/link";

export default function Home() {
  return (
    <div className=" ">
      <nav className="">
        <div className="overflow-x-auto">
          <ul className="flex w-max">
            {NAVPRODUCTDATA.map((nav) => (
              <li className="px-5 w-full" key={nav.id}>
                <Link href={"/"} className="flex flex-col items-center">
                  <figure className="relative h-14 flex justify-center items-end">
                    <img src={nav.image} alt="" className="h-full object-contain" />
                  </figure>
                  <span className="text-nowrap">{nav.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}

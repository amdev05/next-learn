import { NAVPRODUCTDATA } from "@/public/index";
import Image from "next/image";
import Link from "next/link";

export default function Homepage() {
  const NAV = NAVPRODUCTDATA;

  return (
    <div>
      <nav className="">
        <div className="">
          <ul className="h-12 bg-red-200 flex items-center">
            <li className=" size-12 aspect-square">
              <a href="" className="bg-sky-400">
                A
              </a>
            </li>
            <li className=""></li>
            <li className="">
              <div className="flex">
                <div className=" bg-sky-200">S</div>
                <div className="">C</div>
                <div className="">=</div>
              </div>
            </li>
          </ul>
        </div>
      </nav>

      <nav className="w-full">
        <div className="w-full overflow-x-auto">
          <ul className="flex">
            {NAVPRODUCTDATA.map((nav) => (
              <li className="px-5 shrink-0" key={nav.id}>
                <Link href="" className="">
                  <figure className="flex justify-center">
                    <img src={nav.image} alt="" className="max-h-14 max-w-18 object-cover" />
                  </figure>
                  <span className="block whitespace-nowrap text-sm">{nav.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}

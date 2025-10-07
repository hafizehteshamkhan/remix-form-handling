import { Link, redirect } from "react-router";
import type { Route } from "./+types/home";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <>
  <div className="bg-amber-400">
    <p className="text-center mt-[20px]">Remix With <span className="font-bold text-gray-500">Ts</span></p>
  </div>
      <hr />
    <div className="flex justify-center items-center mt-[10px] gap-[20px]">
      <Link to={"/student"} className="border p-3 rounded-[10px] hover:bg-pink-500 hover:text-white">Create a student</Link>
      <Link to={"/list"} className="border p-3 rounded-[10px] hover:bg-pink-500 hover:text-white">List All Student</Link>
    </div>
  </>;
}

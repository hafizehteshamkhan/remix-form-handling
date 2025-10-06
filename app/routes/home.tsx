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
    <p className="text-center mt-[20px]">Remis With <span className="font-bold text-amber-300">Ts</span></p>
      <hr />
    <div className="flex justify-center items-center mt-[10px] gap-[20px]">
      <Link to={"/student"} className="border p-3 rounded-[10px]">Create a student</Link>
      <Link to={"/list"} className="border p-3 rounded-[10px]">List All Student</Link>
    </div>
  </>;
}

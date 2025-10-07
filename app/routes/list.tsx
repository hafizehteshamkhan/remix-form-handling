import { Link, useLoaderData } from "react-router";
import student from "./student";
import { getAllStudent } from "~/data/students.server";


export default function List() {
    const { student } = useLoaderData();
    console.log(student);

    interface student {
        Index: Number,
        key: Number,
        name: string,
        index: Number,
        firstName: string,
        LastName: string
        Email: string
    }
    return (
        <div>
            <h1>list student</h1>
            <hr />

            <table className="w-[500px] mx-auto">
                <tr>
                    <th className="border text-center border-gray-600">Sn.</th>
                    <th className="border text-center border-gray-600">first Name</th>
                    <th className="border text-center border-gray-600">Last Name</th>
                    <th className="border text-center border-gray-600">Email</th>
                    <th className="border text-center border-gray-600">Action</th>
                </tr>
                {student.map((student: student, index: Index) => (
                    <tr key={student.id}>
                        <td className="border text-center border-gray-600 p-3">{index + 1}</td>
                        <td className="border text-center border-gray-600 p-3">{student.firstName}</td>
                        <td className="border text-center border-gray-600 p-3">{student.LastName}</td>
                        <td className="border text-center border-gray-600 p-3">{student.Email}</td>
                        <td className="border text-center border-gray-600 p-3"><button className="bg-gray-400">Delete</button></td>
                    </tr>
                ))}
            </table>
              <div className="mx-auto text-center mt-[20px]">
                <button className="rounded-[10px] w-[100px]">
                    <Link to={'/'} className="btn">
                        <svg viewBox="0 0 180 60" >
                            <polyline points="179,1 179,59 1,59 1,1 179,1" className="bg-line" />
                            <polyline points="179,1 179,59 1,59 1,1 179,1" className="hl-line" />
                        </svg>
                        <span>Back</span>
                    </Link>
                </button>
            </div>

        </div>
    )
}
export async function loader() {

    console.log('loading students');
    return {
        student: await getAllStudent(),
    }
}
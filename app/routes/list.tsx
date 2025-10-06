import { useLoaderData } from "react-router";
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
  }
  return (
    <div>
      <h1>list student</h1>
      <hr />

      <table>
        <tr>
          <th>Sn.</th>
          <th>first Name</th>
          <th>Last Name</th>
        </tr>
        {student.map((student: student, index: Index) => (
          <tr key={student.id}>
            <th>{index + 1}</th>
            <th>{student.firstName}</th>
            <ul>
              <li></li>
            </ul>
            <th>{student.LastName}</th>
          </tr>
        ))}
      </table>

    </div>
  )
}
export async function loader() {

  console.log('loading students');
  return {
    student: await getAllStudent(),
  }
}

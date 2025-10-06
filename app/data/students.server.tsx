import fs from "fs/promises"
import path from 'path'

const readStudentjson = async () => {
    return fs
        .readFile(path.join(process.cwd(), "student.json"))
        .then((response => JSON.parse(response)))
}

console.log(`hello world`, process.cwd());
const addStudent = async (student) => {
    student.id = new Date().getTime();

    const data = await readStudentjson();
    data.students.push(student);


    await fs.writeFile(
        path.join(process.cwd(), "student.json"),
        JSON.stringify(data)
    );
    return student
};


export default addStudent;
export const getAllStudent = async () => {
    const data = await readStudentjson();
    return data.students;
}

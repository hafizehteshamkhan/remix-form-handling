import { redirect } from "react-router";
import addStudent from "~/data/students.server";

export async function action(data: { request: any }) {
    const { request } = data;

    const formData = await request.formData()
    let student = Object.fromEntries(formData);

    console.log(student);
    const result = await addStudent(student);
    return redirect("/student");
}

export default function student() {
    return (
        <>
            <p>create student</p>
            <hr />
            <div>
                <form onSubmit={(e) => e.stopPropagation()} method="post">
                    <div className="flex flex-col gap-[10px] mt-[10px]">
                        <div className="">
                            <label> First Name: </label>
                            <input type="text" name="firstName" className="border rounded-[5px]" />
                        </div>
                        <div>
                            <label>Last Name: </label>
                            <input type="text" name="LastName" className="border rounded-[5px]" />
                        </div>
                        <div>
                            <button type="submit" className="border ml-[100px] p-2 rounded-[5px]">
                                Submit
                            </button>
                            <div id="motion-demo" className="my-[21px]"></div>
                            <div id="motion-demo" className="my-[21px]"></div>
                            <div id="motion-demo"></div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}
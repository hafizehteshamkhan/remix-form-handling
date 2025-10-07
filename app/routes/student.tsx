import { Link, redirect } from "react-router";
import addStudent from "~/data/students.server";
// import { IoArrowBackOutline } from "react-icons/io5";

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
            <p className="text-center mt-[10px] text-2xl">Create student</p>
            <hr />
            <div className="mx-auto text-center border border-[#808080] bg-gray-200 p-5 w-[350px] mt-[50px] rounded-[10px]">
                <form onSubmit={(e) => e.stopPropagation()} method="post">
                    <div className="flex flex-col gap-[15px] mt-[10px] text-start">
                        <div>
                            <label htmlFor="firstName"> First Name: </label> <br />
                            <input type="text" name="firstName" placeholder="First Name" className="border rounded-[5px] p-1 mt-[5px]" />
                        </div>
                        <div>
                            <label htmlFor="LastName">Last Name: </label> <br />
                            <input type="text" name="LastName" placeholder="Last Name" className="border rounded-[5px] p-1 mt-[5px]" />
                        </div>
                        <div>
                            <label htmlFor="email">Email: </label> <br />
                            <input type="email" name="Email" placeholder="email" className="border rounded-[5px] p-1 mt-[5px]" />
                        </div>
                        <div className="relative">
                            <button type="submit" className="border ml-[100px] p-2 rounded-[5px] hover:bg-black hover:text-white duration-300 ease-in-out">
                                <Link to={"/list"}>
                                Submit
                                </Link>
                            </button>
                            {/* <button className="btn">
                                <svg width="180px" height="60px" viewBox="0 0 180 60" >
                                    <polyline points="179,1 179,59 1,59 1,1 179,1" className="bg-line" />
                                    <polyline points="179,1 179,59 1,59 1,1 179,1" className="hl-line" />
                                </svg>
                                <span>HOVER ME</span>
                            </button> */}
                        </div>
                    </div>
                </form>

            </div>
            <div className="mx-auto text-center mt-[20px]">
                <button className="btn rounded-[10px] w-[100px]">
                    <Link to={'/'} >
                        <svg viewBox="0 0 180 60" >
                            <polyline points="179,1 179,59 1,59 1,1 179,1" className="bg-line" />
                            <polyline points="179,1 179,59 1,59 1,1 179,1" className="hl-line" />
                        </svg>
                        <span>Back</span>
                    </Link>
                </button>
            </div>

            {/* motion path */}
            {/* <div id="motion-demo" className="my-[21px]"></div>
                            <div id="motion-demo" className="my-[21px]"></div>
                            <div id="motion-demo"></div> */}
        </>
    )
}
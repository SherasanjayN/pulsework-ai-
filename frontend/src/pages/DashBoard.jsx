import StudentCard from "../components/StudentCard";
import { Button } from "@/components/ui/button";
import StudentForm from "../components/StudentForm";
import StudentDetails from "../components/StudentDetails";
import { useState,useEffect } from "react";
import socket from "../services/socket";
function Dashboard()
{

//     const[students,setStudents]=useState([])
//     useEffect(()=>
//     {
//         document.title="Students count"+students.length
//     },[students])
//     const addStudent=(student)=>
//     {
//         setStudents([...students,student])
//     }
//     return(
//     // <div className="flex-1 bg-gray-100 p-6">
//     //     <h2 className="mb-5 text-2xl font-bold">
//     //         Dashboard
//     //     </h2>
//     //     <div className="grid grid-cols-3">
//     //          <StudentCard
//     // Name="Manova"
//     // roll="27"
//     // />
        

//     // <StudentCard
//     // Name="subash"
//     // roll="28"
//     // />
//     // </div>
//     // <Button>Add students</Button>
//     // </div>
// <>
// <h1>Dashboard</h1>
// <p>Students count:{students.length}</p>
// <StudentForm addOn={addStudent}/>
// {students.map((s,index)=>(
// <StudentDetails key={index} {...s}/>

// ))}

// </>
    
// )

// }
useEffect(()=>{
    //connetc to backend
    socket.on("connect",()=>{
        console.log("connected to server:",socket.id);
    });
    //check connection error
    socket.on("connection_error",(error)=>{
        console.log("connection error:",error.message);
    });
    return()=>{
    socket.off("connect");
    socket.off("connect_error")
}
},[]);
return(
    <div>
        <h1>Student dashboard</h1>
        <p>Welcome to student management sytem</p>
        <p>Check the browser console for socket.IO connect</p>
    </div>
)

//cleanup when componrnt closes

}
export default Dashboard
import request from "supertest";
import app from "../app.js";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import dotenv from "dotenv";
dotenv.config();

// //Runs before all tests
// beforeAll(async () => {
//     await connectDB();
// })

// //Runs after all tests
// afterAll(async () =>{
//     await mongoose.disconnect();
// })

// describe("Student API Testing",()=>{

//     //Test 1: Public API
//     test("GET /api/student should return success",async()=>{
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Student API routes")
//     });

//     //Test 2:API route for Studentroutes
//     test("GET /api/students should return 401",async()=>{
//         const response = await request(app)
//         .get("/api/students");

//         expect(response.status).toBe(401);
//     })
// });

//Create an agent to maintain logic cookies
const agent = request.agent(app);
let studentId;
//Unique email for every test run
const testStudent = {
    name:"Test Student",
    email:"test@gmail.com",
    department:"Computer Science",
    age:22,
    password:"test123456",
    imageUrl:"imageUrl",
    imagePublicId:"imagePublicId"
}
beforeAll(async()=>{
    const login=await agent
    .post("/api/students/login")
    .set("Content-Type","application/json;charset=utf-8")
    .send({
        email:process.env.TEST_EMAIL,
        password:process.env.TEST_PASSWORD
    });

    console.log("Login status:",login.status);
    console.log("Login response:",login.body);

    expect(login.status).toBe(200)
},30000);

//CloseDb after all tests
afterAll(async()=>{
    await mongoose.disconnect();
},10000);

describe("Student CRUD Testing",()=>{

    //1.CREATE STUDENT
    test("POST-Add student",async ()=>{
        const response = await agent
        .post("/api/students")
        .send(testStudent);

        expect(response.status).toBe(201);
        expect(response.body.message).toBe("Student created successfully")

        studentId = response.body.student._id;
    })
})
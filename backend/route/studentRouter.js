import express from "express";
import {getStudents,addStudent,getStudent,updateStudent, getStudentProfile ,deleteStudent} from "../controller/studentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import { registerStudent,loginStudent } from "../controller/studentController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router=express.Router();
router.post("/login",loginStudent);
// router.get("/",getStudents);
router.post("/",upload.single("file"),validateSchema,addStudent);
router.get("/profile",authMiddleware,getStudentProfile);
router.post("/register",registerStudent);
router.get("/:id",getStudent);
router.put("/:id",authMiddleware,roleMiddleware("admin"),updateStudent);
router.delete("/:id",authMiddleware,roleMiddleware("admin"),deleteStudent);
// router.post("/upload",upload.single("file"),(req,res)=>{
//     if(!req.file)
//     {
//         return res.status(400).json({message:"No file uploaded"});
//     }
//     else{
//          return res.status(200).json({message: "File uploaded successfully",file:req.file});
//     }
// })

// Admin Only
router.post("/",authMiddleware,roleMiddleware("admin"),addStudent);

//Admin and Student can access list
router.get("/",authMiddleware,roleMiddleware("admin","student"),getStudents);


export default router;
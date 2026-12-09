import {z} from "zod";

const clean=(text)=>text.replace(/[<>]/g,"");

const studentSchema=z.object({
    name:z
    .string()
    .min(4,"Must be 4 characters")
    .max(20,"Maximim 20 characters")
    .trim()
    .regex(/^[A-Za-z .]+$/,"Invalid Name")
    .transform(clean),

    email:z
    .string()
    .transform(clean),

    age:z.coerce
    .number({ message:"Age must be a number"})
    .int("Age must be a whole number")
    .min(16,"Age must be atleast 16")
    .max(60,"Age must be less than 60") ,

    course: z.enum(["CSE","IT","CSBS","ECE"],{
        message:"Select a course"
    }),
});
export default studentSchema 
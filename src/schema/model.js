import { model } from "mongoose";
import productSchema from "./productSchema.js";
// import userSchema from "./userSchema.js";
import studentSchema from "./studentSchema.js";
import jobSchema from "./jobSchema.js";
import webUserSchema from "./webUserSchema.js";

export const Product = model("Product", productSchema);
export const Job = model("Job", jobSchema);
export const Student=model ("Student",studentSchema);
export const WebUser=model ("WebUser",webUserSchema);   

/* 
always name table name as first letter capital

*/

import { Router } from "express";
import { createWebUserController, deleteWebUserController, forgotPassword, loginUser, myProfile, readAllWebUserController, resetPassword, updatePassword, updateProfile, updateWebUserController, verifyEmail, webUserDetailsController } from "../controller/webUserController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import authorized from "../middleware/authorized.js";
// import { WebUser } from "../schema/model.js";

const webUserRouter=Router();


webUserRouter
.route("/")
.post(createWebUserController)

.get(isAuthenticated,authorized(["admin","superadmin"]),readAllWebUserController);

webUserRouter
.route("/verify-email")
.patch(verifyEmail)

webUserRouter
.route("/login")
.post(loginUser)

webUserRouter
.route("/my-profile")
.get(isAuthenticated,myProfile)

webUserRouter
.route("/update-profile")
.patch(isAuthenticated,updateProfile)

webUserRouter
.route("/update-password")
.patch(isAuthenticated,updatePassword)

webUserRouter
.route("/forgot-password")
.post(forgotPassword)

webUserRouter
.route("/reset-password")
.patch(isAuthenticated,resetPassword)




webUserRouter
.route("/:id")
.get(isAuthenticated,authorized(["admin","superadmin"]),webUserDetailsController)
.patch(isAuthenticated,authorized(["admin","superadmin"]),updateWebUserController)
.delete(isAuthenticated,authorized(["superadmin"]),deleteWebUserController);




export default webUserRouter;
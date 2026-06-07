import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js"; // <-- Add this import
import {upload} from "../middlewares/multer.middleware.js" // <-- Add this import if you are using multer for file uploads

const router = Router();

router.route("/register").post(
    upload.fields([
        {
            name:"avatar",
            maxCount:1

        },
        {
            name:"coverImage",
            maxCount:1
        }
    ]),
    registerUser
);




export default router;
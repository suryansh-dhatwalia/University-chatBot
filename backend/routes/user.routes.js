import { Router } from "express";
import * as userController from "../controller/user.controller.js";
import { body, validationResult } from "express-validator";

const router = Router();
const registerRules = () => {
  return [
    body("email").isEmail().withMessage("Please provide a valid email address"),

    body("password")
      .isLength({ min: 3 })
      .withMessage("Password must be at least 3 characters long"),
    body("firstname")
      .notEmpty()
      .withMessage("First name is required"),
    body("lastname")
      .notEmpty()
      .withMessage("Last name is required"),
  ];
};
const loginRules = () => {
  return [
    body("email").isEmail().withMessage("Please provide a valid email address"),
    body("password").notEmpty().withMessage("Password is required"),
  ];
};

router.post("/register", registerRules(), userController.createUserController);
router.post("/login",loginRules(), userController.loginController);

export default router;
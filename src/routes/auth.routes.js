const express = require("express");
const authController = require("../controller/auth.controller");

const router = express.Router();

/*POST api/auth/register */
router.post("/register", authController.userRegister);

/**POST api/auth/login */
router.post("/login", authController.userLogin);
module.exports = router;

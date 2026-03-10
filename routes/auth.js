const express = require("express");
const router = express.Router();
const User = require("../models/user");

router.post("/register", async (req, res) => {

    const { email, password } = req.body;

    const user = new User({
        email,
        password
    });

    await user.save();

    res.json({ message: "User registered" });

});

module.exports = router;
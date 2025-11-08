const express = require("express");
const controller = express.Router();
const bcrypt = require("bcrypt");
const db = require("../models/model.js");

controller.get("/" , (req , res) => {
    res.render("index");
})

controller.post("/" , async (req , res) => {
    const { nome , email , senha , confirmarSenha} = req.body
    const emailRegex =  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordValidation = /^(?=.*[a-zA-Z]).{4,}$/;
    const saltRounds = 12;
    
    if(senha !== confirmarSenha) {
        return res.redirect("/error");
    } else if(!emailRegex.test(email)) {
        return res.redirect("/error");
    } else if(!passwordValidation.test(senha)) {
        return res.redirect("/error");
    }

        const senhaHash = await bcrypt.hash(senha , saltRounds);
        const database = new db();
        await new Promise((resolve , reject) => {
            database.connect();
            setTimeout(resolve , 400);
        });

        await database.insertInto(nome , email, senhaHash);
    
        const usuarios = await database.getAllUsers();

        res.render("exibir" , {
           usuarios: usuarios
        });
})

controller.get("/error" , (req , res) => {
    res.render("indexErrorSenha");
    
})

module.exports = controller;
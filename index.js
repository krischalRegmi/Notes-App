const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
const { log } = require('console');

app.use(express.json());  
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public'))); 

app.set("view engine", "ejs"); 

app.get("/",(req,res) => {
    fs.readdir(`./folder`, (err,files) =>{
        console.log("displaying these files:",files);
        res.render("index", {files:files});
    })
});

app.get("/folder/:filename",(req,res) => {
    fs.readFile(`./folder/${req.params.filename}`, "utf-8", (err,filedata) => {
        console.log("Opened this file:",req.params.filename);
        res.render('show', {filename: req.params.filename, filedata: filedata});
    })
});

app.get("/edit/:filename",(req,res) => {
    console.log("Opened this file to edit:",req.params.filename);
    res.render('edit', {filename:req.params.filename});
});

app.post("/create",(req,res) => {
    fs.writeFile(`./folder/${req.body.title.split(' ').join('')}.txt`, req.body.desc, (err) => {
        res.redirect("/")
        console.log(err);
    });
    console.log("Created this file:",req.body.title);
});

app.post("/edit",(req,res) => {
    console.log("Edited Name:",req.body.newName);
   fs.rename(`./folder/${req.body.prevName}`, `./folder/${req.body.newName}`, (err) => {
    res.redirect("/");
   })
});

app.get("/delete/:filename",(req,res) => {
    fs.unlink(`./folder/${req.params.filename}`, (err) => {
        console.log("Deleted this file:",req.params.filename);
        res.redirect("/");
    })
});

app.listen(3000, () => {
    console.log("go check");
})  
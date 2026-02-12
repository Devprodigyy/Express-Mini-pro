import express from "express";
import path from "path";
import fs from "fs";

import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);

const app = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__filename, "public")));

app.get("/", (req, res) => {
  fs.readdir(`./files`, function (err, files) {
    res.render("index", {
      files: files,
    });
  });
});

app.get("/file/:filename", (req, res) => {
  fs.readFile(
    `./files/${req.params.filename}`,
    "utf-8",
    function (err, filedata) {
      res.render("show", {
        filename: req.params.filename,
        filedata: filedata,
      });
    },
  );
});

app.get("/edit/:filename", (req, res) => {
  res.render('edit',{
    filename:req.params.filename,
  })
});
app.post("/edit", (req, res) => {
  // console.log(req.body)
  fs.rename(`./files/${req.body.previous}`,`./files/${req.body.Newname}`,function(err){
    res.redirect("/")
  })
});



app.post("/create", function (req, res) {
  // console.log(req.body)

  fs.writeFile(
    `./files/${req.body.title.split(" ").join("")}.txt`,
    req.body.details,
    function () {
      res.redirect("/");
    },
  );
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});

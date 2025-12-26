import express from "express";
import {dirname} from "path";
import {fileURLToPath} from "url";



const app = express();
const port = "3000";

const __dirname= dirname(fileURLToPath(import.meta.url));

app.use(express.urlencoded({extended: true}));
 
app.use(express.static("public"));

app.get("/", (req,res)=>{
    res.render("index.ejs");
});

app.post("/", (req,res)=>{
    var talk = req.body.talk;
    res.render("index.ejs" , { talk : talk});
});

app.get("/delete", (req,res)=>{
    res.render(__dirname + "index.html");

});


app.listen(port,()=> {
    console.log(`listening on port ${port}`);
});
import express from "express";
import bodyParser from "body-parser";


const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  const number='';
  const length='';
  res.render('index.ejs',{number:number,length:length});
});

app.post("/submit", (req, res) => {
  const fnam=req.body.fName
  const lnam=req.body.lName
  const bandName=fnam+lnam
  const length =bandName.length

 const num = req.body["fname"].length + req.body["lname"].length;

 res.render("index.ejs",{ number :bandName,length :length});

});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);  
});

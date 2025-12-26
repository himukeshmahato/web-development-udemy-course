import axios from "axios";
import express from "express";
import bodyParser from "body-parser";



const app = express();
const port = "3000";

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
            try {
                res.render("index.ejs");
            } catch (error) {
                console.error(error);
            }
        });

app.post("/", async (req, res) => {
 try 
 {
    const fname = req.body.fname;
    const lname = req.body.lname;

    const options = {
        method: 'GET',
        url: 'https://love-calculator.p.rapidapi.com/getPercentage',
        params: {
            sname: fname,
            fname: lname
        },
        headers: {
            'X-RapidAPI-Key': 'ba43d8b685msh62986f650f5cd59p19d1cfjsn059a4f115ece',
            'X-RapidAPI-Host': 'love-calculator.p.rapidapi.com'
        }
    };
        const response = await axios.request(options);
        const data = response.data; 
        
        console.log(data);

        res.render("index.ejs", {
            value : data.percentage,
            letter : data.result,
        });

 } 
 catch (error) 
 {
    console.log("Error:" + error);
 }

});


app.listen(port, ()=> {
    console.log(`server listening on port : ${port}`);
});
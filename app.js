import express from "express";
import ejs from "ejs";
import axios from "axios";
import bodyParser from "body-parser";


const app = express();
const port = 3000;

const API_URL = "https://secrets-api.appbrewery.com";
const yourUsername = "test2";
const yourPassword = "system92";
const yourAPIKey = "fd462911-b179-4bbc-81a0-3ca692338e76";
const yourBearerToken = "c28d359c-a0ff-47ff-8ddc-06111d5aef22";


app.use(bodyParser.urlencoded({extended: true}));
app.set('view engine', 'ejs');
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index.ejs", {content: "API Response"});
});


// NO AUTH
app.use("/noAuth", async(req, res) => {
    try{
        const response = await axios.get(API_URL + "/random");
        const request = response.data.secret;
        console.log(request);
        res.render("index.ejs", {content: JSON.stringify(request)});
    } catch(error) {
        res.status(404).send(error.message);
        console.log(error.message);
    }
});


// BASIC AUTH
app.use("/basicAuth", async(req, res) => {
    try{
        const response = await axios.get(API_URL + "/all?page=1", {
            auth: {
                username: yourUsername,
                password: yourPassword
            }
        });
        const request = response.data;
        console.log(request);
        res.render("index.ejs", {content: JSON.stringify(request)});
    } catch(error) {
        res.status(404).send(error.message);
        console.log(error.message);
    }
});


// API KEY AUTH
app.use("/apiKey", async(req, res) => {
    try{
        const response = await axios.get(API_URL + "/filter?", {
            params: {
                score: 5,
                apiKey: yourAPIKey
            }
        });
        const request = response.data;
        console.log(request);
        res.render("index.ejs", {content: JSON.stringify(request)});
    } catch(error) {
        res.status(404).send(error.message);
        console.log(error.message);
    }
});


//Bearer Token Auth
app.use("/bearerToken", async(req, res) => {
    try{
        const response = await axios.get(API_URL + "/secrets/1", {
            headers: {
                Authorization: `Bearer ${yourBearerToken}`
            }
        });
        const request = response.data;
        console.log(request);
        res.render("index.ejs", {content: JSON.stringify(request)});
    } catch(error) {
        res.status(404).send(error.message);
        console.log(error.message);
    }
});

app.listen(port, (req, res) => {
    console.log(`Server running on port ${port}: http://localhost:${port}`);
});
const http = require('http');
const fs = require("fs");
const url = require("url");
const express = require("express");

const app = express();

app.get('/', (req, res) => {
    return res.send("hello from homepage");
})

app.get('/about', (req, res) => {
    return res.send("hello from about page");
})
const myserver = http.createServer((req,res) => {
    const log = `${Date.now()}: ${req.method} ${req.url} New request received \n`;
    const myurl = url.parse(req.url, true);
    console.log(myurl);
    fs.appendFile("log.txt", log, (err, data) => {
        res.end("Hello From Server Again")
    }); 
});

myserver.listen(8000, () => console.log("Server Started!")) ;;
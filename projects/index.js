const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");
const app = express();
const PORT = 8000;

// Middleware
app.use(express.urlencoded({extended: false}));

app.use((req, res, next) => {
    console.log("Hello from Middleware");
    // return res.json({msg: "Hello from Middleware"});
     // req.myName = "John Doe";

     next();
});


app.use((req, res, next) => {
   // console.log("Hello from Middleware 2");
    // return res.end("Hey");

    fs.appendFile("log.txt", `\n ${Date.now()}: ${req.ip}: ${req.method}: ${req.path} `, (err, data) => {
 next();
    });

   // next();
});

// Routes
app.get("/users", (req, res) => {
    const html = `
    <ul>
    ${users.map(user => `<li>${user.first_name}`).join("")} 
    </ul>
    `;
    return res.send(html);
});



// Rest API
app.get("/api/users", (req, res) => {
    return res.json(users);
});


app.route("/api/users/:id")
.get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
})

.patch((req, res) => {
    // to do edit the user with id
    return res.json({status: "pending"});
})


.delete((req, res) => {
    // to do delete the user with id
    return res.json({status: "pending"});
});



app.post("/api/users", (req, res) => {
    // to do create new user
    const body = req.body;
    users.push({...body, id: users.length+1});
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    return res.json({status: "success", id: users.length});
});
});





app.listen(PORT, () => console.log(`Server Started at PORT ${PORT}`));
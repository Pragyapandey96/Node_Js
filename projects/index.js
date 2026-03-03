const express = require("express");
const users = require("./MOCK_DATA (1).json");
const app = express();
const PORT = 8000;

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


app.
route("/api/users/:id")
.get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
})
.patch("/api/users/:id", (req, res) => {
    // to do edit the user with id
    return res.json({status: "pending"});
})


.delete("/api/users/:id", (req, res) => {
    // to do delete the user with id
    return res.json({status: "pending"});
});



app.post("/api/users", (req, res) => {
    // to do create new user
    return res.json({status: "pending"});
});





app.listen(PORT, () => console.log(`Server Started at PORT ${PORT}`));
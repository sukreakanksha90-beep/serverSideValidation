const express = require("express");
const bodyParser = require("body-parser");

const app = express();


app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.render("index");
});


app.post("/submit", (req, res) => {
    const name = req.body.username;
    const email = req.body.email;

    res.render("result", {
        username: name,
        email: email
    });
});

// Start server
app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});


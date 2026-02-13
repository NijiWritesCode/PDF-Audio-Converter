import express from "express"

const app = express();

app.get("/", (req, res) => {
    res.send("Home");
});

app.listen(9000, () => {
    console.log(`Server Running On http://localhost:9000`)
})
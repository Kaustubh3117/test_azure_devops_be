import express from "express"

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello Azure Devops")
})

app.listen(8080, () =>{
    console.log("App runing on port 8080")
})
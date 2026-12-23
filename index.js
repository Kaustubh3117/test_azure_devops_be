import express from "express"
import cors from "cors"
const app = express()

app.use(cors({
  origin: [
    "https://todos-be-fhazfmeqa6b2hpgc.westus3-01.azurewebsites.net",
    "http://localhost:5173",
    "https://todos-ewcfh4g9evbnf9a2.westus3-01.azurewebsites.net"
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true
}))

app.use(express.json())

app.get("/", (req, res) => {
    res.status(200).send("Hello Azure Devops")
})

app.listen(8080, () =>{
    console.log("App runing on port 8080")
})

import express from "express"
import "dotenv/config"
import cors from "cors"


//initilize Express app
  const App = express()

//   midleware
App.use(cors())
App.use(express.json())

App.get("/",(req,res)=>{
     res.send("server is running")

})

const PORT = process.env.PORT || 3000 ;

App.listen(PORT,()=>console.log(`your server is running on ${PORT}`))
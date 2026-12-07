import "dotenv/config"
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import path from 'path'
import fs from 'fs'
import ruterBaza from './ruter/Ruter'

if(!process.env.FRONTEND_URL && process.env.RENDER_EXTERNAL_URL){
    process.env.FRONTEND_URL=process.env.RENDER_EXTERNAL_URL
}

process.on("unhandledRejection",(reason)=>{
    console.log("NEUHVACENA GRESKA:",reason)
})

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/diplomski").catch(error=>{
    console.log("Greska pri povezivanju sa bazom:",error?.message)
})
const conn=mongoose.connection
conn.once("open", ()=>{
    console.log("Uspesno povezivanje sa bazom")
})

const app = express()
app.use(cors({origin:process.env.FRONTEND_URL || "http://localhost:4200"}))
app.use(express.json({limit:"5mb"}))

app.use('/api', ruterBaza)

const frontendDist=process.env.FRONTEND_DIST || path.join(__dirname,"..","..","frontend","dist","frontend","browser")

if(fs.existsSync(frontendDist)){
    app.use(express.static(frontendDist))

    app.use((req,res,next)=>{
        if(req.method!=="GET" || req.path.startsWith("/api")){
            next()
            return
        }
        res.sendFile(path.join(frontendDist,"index.html"))
    })
    console.log("Frontend se servira iz:",frontendDist)
}

const port=Number(process.env.PORT) || 4000
app.listen(port, ()=>console.log(`Express running on port ${port}!`))

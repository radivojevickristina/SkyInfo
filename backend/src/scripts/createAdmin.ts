import "dotenv/config"
import mongoose from 'mongoose'
import * as bcrypt from "bcryptjs"
import User from '../models/User'

const username=process.env.ADMIN_USERNAME
const password=process.env.ADMIN_PASSWORD
const email=process.env.ADMIN_EMAIL || ""

if(!username || !password){
    console.log("Postavi ADMIN_USERNAME i ADMIN_PASSWORD")
    process.exit(1)
}

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/diplomski").then(()=>{
    return bcrypt.hash(password,10)
}).then(hashedPassword=>{
    return User.findOneAndUpdate(
        {username:username},
        {$set:{username:username,password:hashedPassword,email:email,firstName:"Admin",lastName:"SkyInfo",admin:true}},
        {upsert:true,new:true}
    )
}).then(user=>{
    console.log("Admin nalog je spreman:",user?.username)
    return mongoose.disconnect()
}).catch(error=>{
    console.log("Greska:",error?.message)
    process.exit(1)
})

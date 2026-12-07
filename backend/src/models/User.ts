import mongoose from "mongoose";
import TravelDocument from "./TravelDocument";

let User=new mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    username:String,
    password:String,
    primaryTravelDocument:TravelDocument.schema,
    secondaryTravelDocuments:[TravelDocument.schema],
    trackedFlights:Array,
    admin:Boolean
})

User.set("toJSON",{
    transform:(_doc:any,ret:any)=>{
        delete ret.password
        return ret
    }
})

export default mongoose.model("UserModel", User, "user")
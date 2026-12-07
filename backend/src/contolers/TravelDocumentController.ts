import express from 'express'
import mongoose from 'mongoose'
import TravelDocument from '../models/TravelDocument'
import User from '../models/User'
import {AuthPayload} from '../middleware/auth'

export class TravelDocumentController{


    addDocument=(req:express.Request, res:express.Response) =>{

        const documentNumber=req.body.documentNumber.trim().toUpperCase()

        TravelDocument.findOne({documentNumber:documentNumber}).then(async existingDocument=>{

            if(existingDocument){
                const owner=await User.findOne({$or:[{"primaryTravelDocument.documentNumber":documentNumber},{"secondaryTravelDocuments.documentNumber":documentNumber}]})
                if(owner){
                    res.json(null)
                    return
                }
                await TravelDocument.updateOne({_id:existingDocument._id},{$set:{firstName:req.body.firstName,lastName:req.body.lastName,documentType:req.body.documentType,nationality:req.body.nationality,dateOfBirth:req.body.dateOfBirth,sex:req.body.sex,expirationDate:req.body.expirationDate}})
                res.json(existingDocument._id.toString())
                return
            }

            TravelDocument.insertOne({firstName:req.body.firstName,lastName:req.body.lastName,documentType:req.body.documentType,documentNumber:documentNumber,nationality:req.body.nationality,dateOfBirth:req.body.dateOfBirth,sex:req.body.sex,expirationDate:req.body.expirationDate}).then(data=>{
                res.json(data._id.toString())
            })

        })

    }

    getDocumentById=(req:express.Request, res:express.Response) =>{
    
        const auth=res.locals.auth as AuthPayload

        if(!mongoose.isValidObjectId(req.body?.id)){
            res.status(400).json({message:"Neispravan ID dokumenta"})
            return
        }

        TravelDocument.findOne({_id:req.body.id}).then(async data=>{

            if(!data){
                res.json(null)
                return
            }

            if(!auth.admin){
                const user=await User.findById(auth.id)
                const ownDocuments=user ? [user.primaryTravelDocument,...user.secondaryTravelDocuments] : []
                const isOwner=ownDocuments.some((doc:any)=>doc && (String(doc._id)===String(data._id) || doc.documentNumber===data.documentNumber))

                if(!isOwner){
                    res.status(403).json({message:"Nemate dozvolu"})
                    return
                }
            }

            res.json(data)

        }).catch(error=>{
            console.log("GRESKA PRI CITANJU DOKUMENTA:",error?.message)
            res.status(500).json({message:"Greška prilikom čitanja dokumenta"})
        })
    
    }
    

    
}
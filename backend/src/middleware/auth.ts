import express from 'express'
import jwt from 'jsonwebtoken'

export interface AuthPayload{
    id:string
    username:string
    admin:boolean
}

const getSecret=()=>{
    const secret=process.env.JWT_SECRET
    if(!secret){
        if(process.env.NODE_ENV==="production"){
            throw new Error("JWT_SECRET nije postavljen")
        }
        return "dev-secret-samo-za-lokalni-razvoj"
    }
    return secret
}

export const createToken=(payload:AuthPayload)=>{
    return jwt.sign(payload,getSecret(),{expiresIn:"7d"})
}

const getAuth=(req:express.Request):AuthPayload | null=>{
    const header=req.headers.authorization || ""
    if(!header.startsWith("Bearer ")){
        return null
    }
    try{
        return jwt.verify(header.substring(7),getSecret()) as AuthPayload
    }catch{
        return null
    }
}

export const requireAuth=(req:express.Request,res:express.Response,next:express.NextFunction)=>{
    const auth=getAuth(req)
    if(!auth){
        res.status(401).json({message:"Niste prijavljeni"})
        return
    }
    res.locals.auth=auth
    next()
}

export const requireAdmin=(req:express.Request,res:express.Response,next:express.NextFunction)=>{
    const auth=getAuth(req)
    if(!auth){
        res.status(401).json({message:"Niste prijavljeni"})
        return
    }
    if(!auth.admin){
        res.status(403).json({message:"Nemate dozvolu"})
        return
    }
    res.locals.auth=auth
    next()
}

// Korisnik sme da menja samo svoje podatke: vrednost iz zahteva se zamenjuje onom iz tokena
export const ownUserId=(field:string)=>(req:express.Request,res:express.Response,next:express.NextFunction)=>{
    const auth=res.locals.auth as AuthPayload
    if(req.body && !auth.admin){
        req.body[field]=auth.id
    }
    next()
}

export const ownUsername=(req:express.Request,res:express.Response,next:express.NextFunction)=>{
    const auth=res.locals.auth as AuthPayload
    if(req.body && !auth.admin){
        req.body.username=auth.username
    }
    next()
}

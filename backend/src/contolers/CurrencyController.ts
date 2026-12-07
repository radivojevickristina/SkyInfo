import express from 'express'
import axios from 'axios'

export class CurrencyController{

    convert=(req:express.Request,res:express.Response)=>{

        const apiKey=process.env.CURRENCY_API_KEY
        const apiHost=process.env.CURRENCY_API_HOST || "currency-conversion-and-exchange-rates.p.rapidapi.com"

        if(!apiKey){
            res.status(500).json({message:"Currency API nije konfigurisan"})
            return
        }

        const from=String(req.query.from || "")
        const to=String(req.query.to || "")
        const amount=Number(req.query.amount)

        if(!from || !to || isNaN(amount)){
            res.status(400).json({message:"Nedostaju podaci"})
            return
        }

        axios.get(`https://${apiHost}/convert`,{
            headers:{"X-RapidAPI-Key":apiKey,"X-RapidAPI-Host":apiHost},
            params:{from:from,to:to,amount:amount}
        }).then(response=>{
            res.json(response.data)
        }).catch(error=>{
            console.log("GRESKA CURRENCY API:",error?.message)
            res.status(502).json({message:"Greška prilikom konverzije valute"})
        })
    }
}

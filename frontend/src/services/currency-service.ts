import {environment} from '../environments/environment'
import {HttpClient} from '@angular/common/http'
import {inject,Injectable} from '@angular/core'

@Injectable({
  providedIn:'root'
})
export class CurrencyService {

  private http=inject(HttpClient)
  private backendUrl=environment.backendUrl

  // API kljuc se nalazi na backendu, ne u browseru
  convertCurrency(from:string,to:string,amount:number){
    return this.http.get<any>(`${this.backendUrl}/currency/convert`,{params:{from:from,to:to,amount:amount}})
  }
}

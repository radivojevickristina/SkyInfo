import {HttpErrorResponse,HttpInterceptorFn} from '@angular/common/http'
import {inject} from '@angular/core'
import {Router} from '@angular/router'
import {catchError,throwError} from 'rxjs'

export const authInterceptor:HttpInterceptorFn=(req,next)=>{

  const router=inject(Router)
  const token=localStorage.getItem("token")
  const loggedIn=localStorage.getItem("loggedUser")!=null

  if(token && loggedIn){
    req=req.clone({setHeaders:{Authorization:`Bearer ${token}`}})
  }

  return next(req).pipe(
    catchError((error:HttpErrorResponse)=>{
      if(error.status===401 && loggedIn){
        localStorage.removeItem("loggedUser")
        localStorage.removeItem("token")
        router.navigate(["/login"])
      }
      return throwError(()=>error)
    })
  )
}

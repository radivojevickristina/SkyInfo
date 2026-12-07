import {ApplicationConfig,provideBrowserGlobalErrorListeners,provideZoneChangeDetection} from '@angular/core'
import {provideRouter,withInMemoryScrolling} from '@angular/router'
import {provideHttpClient,withInterceptors} from '@angular/common/http'
import {authInterceptor} from './auth-interceptor'
import {provideTranslateService} from '@ngx-translate/core'
import {provideTranslateHttpLoader} from '@ngx-translate/http-loader'

import {routes} from './app.routes'

export const appConfig:ApplicationConfig={
  providers:[
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({eventCoalescing:true}),

    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration:'top'
      })
    ),

    provideHttpClient(withInterceptors([authInterceptor])),

    provideTranslateService({
      loader:provideTranslateHttpLoader({
        prefix:'/assets/i18n/',
        suffix:'.json'
      }),
      fallbackLang:'sr',
      lang:'sr'
    })
  ]
}
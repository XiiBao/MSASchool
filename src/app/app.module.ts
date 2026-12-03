import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular/lazy';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import firebase from 'firebase';
@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {
  constructor() {
    // Your web app's Firebase configuration
    const firebaseConfig = {
      apiKey: "AIzaSyAYiJ-PFglqqq4t0cqjdhCKCY_-15qSsWs",
      authDomain: "msa25s2-76b59.firebaseapp.com",
      projectId: "msa25s2-76b59",
      storageBucket: "msa25s2-76b59.firebasestorage.app",
      messagingSenderId: "210641371174",
      appId: "1:210641371174:web:4bee8bcbeb001be2a6e6e7"
    };
    //Initialise firebase
    firebase.initializeApp(firebaseConfig)
  }
}



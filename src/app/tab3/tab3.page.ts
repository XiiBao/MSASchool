import { Component } from '@angular/core';
import { LoginPage } from '../login/login.page';
import { SignupPage } from '../signup/signup.page';
import { ModalController } from '@ionic/angular/lazy';
import { Auth } from '../shared/services/auth';


@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {
  userEmail: any;

  constructor(private modalController: ModalController, private authService: Auth) {
    this.authService.observeAuthState(user => {
      // user is logged in
      if (user) {
        this.userEmail = user.email;
      }
      // user has logged out
      else {
        this.userEmail = undefined;
      }
    });
  }

  async login() {
    const modal = await this.modalController.create({
      component: LoginPage
    });
    return await modal.present();
  }

  async signup() {
    const modal = await this.modalController.create({
      component: SignupPage
    });
    return await modal.present();
  }

  logout() {
    this.authService.logout();
  }



}

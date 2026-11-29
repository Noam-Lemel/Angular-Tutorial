import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { User } from '../../models/user.model';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {
  myUser:User|null=null;
  userSub;
  constructor(private loginService:LoginService){}
  
  ngOnInit(): void {
    this.myUser=this.loginService.myUser;
    this.userSub=this.loginService.isUserLogged.subscribe(()=>{
      this.myUser=this.loginService.myUser;
    })
  }
  ngOnDestroy(): void {
    this.userSub.unsubscribe();
  }

  onLogoutClick(){
    this.loginService.logout();
  }
}

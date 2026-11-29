import { Routes } from '@angular/router';
import { Rooms } from './components/rooms/rooms';
import { Home } from './components/home/home';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { ChatRoom } from './components/chat-room/chat-room';
import { UserEntrance } from './components/user-entrance/user-entrance';
import { SubscribeForm } from './components/subscribe-form/subscribe-form';
import { LoginForm } from './components/login-form/login-form';
import { loginGuard } from './guards/login-guard';

export const routes: Routes = [
    {path:'', redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'rooms',component:Rooms,canActivate:[loginGuard]},
    {path:'room/:name',component:ChatRoom,canActivate:[loginGuard]},
    {path:'user',component:UserEntrance,children:[
        {path:'',component:LoginForm},
        {path:'subscribe',component:SubscribeForm}
    ]},
    {path:'**',component:PageNotFound}
];

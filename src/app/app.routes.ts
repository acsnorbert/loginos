import { Routes } from '@angular/router';
import { Login } from './component/login/login';
import { Registration } from './component/registration/registration';
import { Notfound } from './component/notfound/notfound';
import { Lostpass } from './component/lostpass/lostpass';
import { Passmod } from './component/passmod/passmod';
import { Profile } from './component/profile/profile';
import { Main } from './component/main/main';


export const routes: Routes = [
    {path:'login',component:Login},
    {path:'registration',component:Registration},
    {path:'lostpass',component:Lostpass},
    {path:'passmod',component:Passmod},
    {path:'profile',component:Profile},
    {path:'main',component:Main},
    {path:'',redirectTo:'/main',pathMatch:'full'},
    {path:'**',component:Notfound}
    
];

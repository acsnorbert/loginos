import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Api } from '../../services/api.service';
import { Message } from '../../interfaces/message';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  constructor(
    private api: Api,
    private message: MessageService
  ){}
  login(){
    this.message.show('danger','Hiba',"You haven't given all your info")

  }
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../../services/api.service';

@Component({
  selector: 'app-registration',
  imports: [RouterLink],
  templateUrl: './registration.html',
  styleUrl: './registration.scss'
})
export class Registration {
  constructor(
      private api: Api
    ){}
  registration(){}
}

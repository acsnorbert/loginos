import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Api } from '../../services/api.service';

@Component({
  selector: 'app-profile',
  imports: [RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {
  constructor(
      private api: Api
    ){}
  save(){}
}

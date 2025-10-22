import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../../services/api.service';

@Component({
  selector: 'app-lostpass',
  imports: [RouterLink],
  templateUrl: './lostpass.html',
  styleUrl: './lostpass.scss'
})
export class Lostpass {
constructor(
    private api: Api
  ){}
}

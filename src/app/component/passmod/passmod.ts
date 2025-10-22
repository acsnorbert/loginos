import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../../services/api.service';

@Component({
  selector: 'app-passmod',
  imports: [RouterLink],
  templateUrl: './passmod.html',
  styleUrl: './passmod.scss'
})
export class Passmod {
constructor(
    private api: Api
  ){}
}

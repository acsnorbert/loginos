import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavItem } from '../../interfaces/navItem';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule,
    CommonModule
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar implements OnInit{

  navItems:NavItem[] = []


  ngOnInit(): void {
    this.setupMenu()
  }
  setupMenu(){
    this.navItems= [
      {name:'Login',url:'/login', icon:'bi-box-arrow-in-right'},
      {name:'Registration',url:'/registration', icon:'bi-person-plus-fill'},
    ]

  }
}

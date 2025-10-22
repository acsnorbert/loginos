import { Component, Input, OnInit } from '@angular/core';
import { MessageService } from '../../services/message.service';
import { Message } from '../../interfaces/message';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.html',
  styleUrl: './message.scss'
})
export class MessageComponent implements OnInit {
  message:Message | null = null
  


  constructor(private messageService:MessageService){}

  ngOnInit(): void {

    this.messageService.message$.subscribe(msg=>{
      this.message = msg;
    })

    switch (this.message?.severity) {
      case 'info':
        this.message.icon = 'bi-info-circle-fill'
        break;

      case 'warning':
        this.message.icon = 'bi-exclamation-circle-fill'
        break;
        
      case 'danger':
        this.message.icon = 'bi-x-circle-fill'
        break;

      case 'success':
        this.message.icon = 'bi-check-circle-fill'
        break;

    }

  }
}

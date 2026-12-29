import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Message } from '../../components/message/message';

@Component({
  selector: 'app-not-found-page',
  imports: [Message, RouterLink],
  templateUrl: './not-found-page.html',
})
export class NotFoundPage {}

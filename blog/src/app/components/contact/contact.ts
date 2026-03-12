import { Component, Input } from '@angular/core';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideMail, lucidePhone, lucideMapPin } from '@ng-icons/lucide';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [NgIconComponent],
    providers: [provideIcons({ lucideMail, lucidePhone, lucideMapPin })],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  @Input() icon!: string;
  @Input() contactOption!: string;
  @Input() contactOptionValue!: string;
}

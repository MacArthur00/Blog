import { Component, Input } from '@angular/core';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideUser } from '@ng-icons/lucide';

@Component({
  selector: 'app-member',
  standalone: true,
  imports: [NgIconComponent],
  providers: [provideIcons({ lucideUser })],
  templateUrl: './member.html',
  styleUrl: './member.css',
})
export class MemberComponent {
  @Input() name!: string;
  @Input() role!: string;
  @Input() description!: string;
}

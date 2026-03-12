import { Component, Input } from '@angular/core';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideBookOpen, lucideUsers } from '@ng-icons/lucide';

@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [NgIconComponent],
  providers: [provideIcons({ lucideBookOpen, lucideUsers })],
  templateUrl: './feature.html',
  styleUrl: './feature.css',
})
export class FeatureComponent {
  @Input() icon!: string;
  @Input() title!: string;
  @Input() description!: string;
}

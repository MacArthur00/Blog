import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideInstagram, lucideFacebook, lucideLinkedin, lucideGithub } from '@ng-icons/lucide';
import { Header } from '../../components/header/header';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, CommonModule, NgIconComponent, Header],
  providers: [provideIcons({ lucideInstagram, lucideFacebook, lucideLinkedin, lucideGithub })],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}

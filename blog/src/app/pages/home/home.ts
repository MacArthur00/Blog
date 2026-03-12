import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MemberComponent } from '../../components/member/member';
import { FeatureComponent } from '../../components/feature/feature';
import { Contact } from '../../components/contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MemberComponent, FeatureComponent, Contact],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {};
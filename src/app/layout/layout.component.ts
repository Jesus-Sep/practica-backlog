import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';''
import {MatToolbarModule}  from '@angular/material/toolbar';
import {MatButtonModule}  from '@angular/material/button';
import {MatIconModule}  from '@angular/material/icon';
import {MatMenuModule}  from '@angular/material/menu';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,

  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent {
  public loggedUser: { name:string, key: string}={
    name:'jesus antonio',
    key:'admin'
  }
    public userOption: Array<{
    label: string;
    icon: string;
  }> = [
    {
      label: 'Profile',
      icon: 'account_circle',
    },
    {
      label: 'Notification',
      icon: 'notifications',
    },
    {
      label: 'Activity Log',
      icon: 'history',
    },
    {
      label: 'Sign Out',
      icon: 'logout',
    },
  ];
}
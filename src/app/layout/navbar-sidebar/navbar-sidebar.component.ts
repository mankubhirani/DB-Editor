import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar-sidebar',
  standalone: false,
  templateUrl: './navbar-sidebar.component.html',
  styleUrls: ['./navbar-sidebar.component.scss']
})
export class NavbarSidebarComponent {
  collapsed = false;

  toggle() {
    this.collapsed = !this.collapsed;
  }
}

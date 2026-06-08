import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly navItems = [
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Sales', route: '/sales' },
    { label: 'Inventory', route: '/inventory' },
    { label: 'Purchasing', route: '/purchasing' },
    { label: 'Finance', route: '/finance' },
    { label: 'People', route: '/people' }
  ];
}

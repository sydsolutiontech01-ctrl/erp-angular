import { Component } from '@angular/core';

@Component({
  selector: 'app-people',
  imports: [],
  templateUrl: './people.html',
  styleUrl: '../shared/section-page.scss'
})
export class People {
  protected readonly team = [
    { name: 'Ari Santos', role: 'Warehouse Lead', status: 'On shift' },
    { name: 'Mina Cruz', role: 'AR Specialist', status: 'Remote' },
    { name: 'Leo Reyes', role: 'Production Planner', status: 'On shift' }
  ];
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {





  user = {
    name: 'Ranjit Mane',
    membershipPlan: 'Premium',
    paymentStatus: 'Paid'
  };

  constructor() { }

  ngOnInit(): void {
    // Here you can call API to get user data
  }



}

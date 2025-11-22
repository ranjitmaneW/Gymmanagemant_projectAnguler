import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {



user = {
    name: '',
    email: '',
    password: '',
    location: ''
  };

  submitted = false;

  

  registerUser() {
    this.submitted = true;
    console.log('User Registered:', this.user);
  }






}

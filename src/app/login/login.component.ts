import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private router: Router) {}

  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  onSubmit() {
    const username = this.loginForm.value.username;
    const password = this.loginForm.value.password;

    // --- Set your correct login credentials here ---
    const correctUser = "admin";
    const correctPass = "12345";

    if (username === correctUser && password === correctPass) {
      alert("Login Successful!");

      // Redirect to dashboard
      this.router.navigate(['/dashboard']);
    } 
    else {
      alert("Invalid username or password!");
    }
  }

}

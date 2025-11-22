import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  // IMAGE SLIDER
  images = [
    'https://picsum.photos/600/400?random=1',
    'https://picsum.photos/600/400?random=2',
    'https://picsum.photos/600/400?random=3'
  ];
  currentIndex = 0;

  // TRAINERS DATA
  trainers = [
    {
      name: 'Raj Fitness',
      description: 'Expert Bodybuilding Trainer',
      image: 'https://img.freepik.com/free-photo/athletic-man-training-gym_144627-25292.jpg',
      rating: 5
    },
    {
      name: 'Akash Gym Coach',
      description: 'Professional Fitness Coach',
      image: 'https://img.freepik.com/free-photo/muscular-man-working-out-gym_155003-10606.jpg',
      rating: 4
    },
    {
      name: 'Mehul Nutritionist',
      description: 'Diet & Transformation Coach',
      image: 'https://img.freepik.com/free-photo/smiling-young-sportive-man-posing-gym_171337-12152.jpg',
      rating: 5
    }
  ];

  // CONTACT FORM MODEL
  user = {
    name: '',
    email: '',
    password: '',
    location: ''
  };

  submitted = false;

  constructor() {
    // AUTO SLIDER
    setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }, 3000);
  }

  registerUser() {
    this.submitted = true;
    console.log('User Registered:', this.user);
  }

}

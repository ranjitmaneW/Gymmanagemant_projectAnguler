import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { NavbarComponent } from './navbar/navbar.component';

import { FormsModule } from '@angular/forms';
import { GalleryComponent } from './gallery/gallery.component';
import { MembershipComponent } from './membership/membership.component';
import { TrainerComponent } from './trainer/trainer.component';
import { ClassesComponent } from './classes/classes.component';
import { NutritionComponent } from './nutrition/nutrition.component';
import { LoginComponent } from './login/login.component';   // <-- IMPORTANT
import { ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './dashboard/dashboard.component';



@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutComponent,
    ContactComponent,
    NavbarComponent,
    GalleryComponent,
    MembershipComponent,
    TrainerComponent,
    ClassesComponent,
    NutritionComponent,
    LoginComponent,
    DashboardComponent

    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,  
      FormsModule,
      ReactiveFormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

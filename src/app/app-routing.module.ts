import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component'
import { GalleryComponent } from './gallery/gallery.component';



import { MembershipComponent } from './membership/membership.component';
import { TrainerComponent } from './trainer/trainer.component';
import { ClassesComponent } from './classes/classes.component';
import { NutritionComponent } from './nutrition/nutrition.component';


const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent }
,

{ path: 'gallery', component: GalleryComponent },



 { path: 'membership', component: MembershipComponent },
  { path: 'trainer', component: TrainerComponent },
  { path: 'classes', component: ClassesComponent },
  { path: 'nutrition', component: NutritionComponent },

];





@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

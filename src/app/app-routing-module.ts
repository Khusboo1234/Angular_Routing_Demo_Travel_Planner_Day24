import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DestinationComponent } from './destination-component/destination-component';
export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'destinations',
    loadComponent: () =>
      import('./destination-component/destination-component')
        .then(m => m.DestinationComponent)
  },
  { path: '**', redirectTo: '' } //we use it so we don't have page not found error
];
@NgModule({
  imports:[RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

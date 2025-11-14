import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AppointementListComponent } from './appointement-list/appointement-list.component';
import { Form, FormsModule } from '@angular/forms';
 

@NgModule({
  declarations: [
    AppComponent,
    AppointementListComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

import { Component } from '@angular/core';
import { Appointements } from '../models/appoinnteent';

@Component({
  selector: 'app-appointement-list',
  templateUrl: './appointement-list.component.html',
  styleUrls: ['./appointement-list.component.css']
})
export class AppointementListComponent {

  newAppointmenttitle  : string = "";
   newAppointmendate :   Date = new Date();

  appointements :  Appointements[] =  [];


    ngOnInit(): void {
    // console.log("got louaded");
     let savedappointements = localStorage.getItem("appointements");
     this.appointements = savedappointements ? JSON.parse(savedappointements) : []
  }
   

  addAppointment(){

    // alert(this.newAppointmendate +" \n" +this.newAppointmenttitle);

    if(this.newAppointmenttitle.trim().length && this.newAppointmendate)
    {
      // alert("your appointment is getting seccefully ");
      let newappoint : Appointements = {

        id : Date.now(),
        title : this.newAppointmenttitle,
        date : this.newAppointmendate 
      }
       this.appointements.push(newappoint);
       this.newAppointmenttitle = "";
       this.newAppointmendate = new Date();
       alert(this.appointements.length);

        localStorage.setItem("appointements" , JSON.stringify(this.appointements)) // serilization by javascript
    }
    

  }

  deleteAppointement(index :  number){

    this.appointements.splice(index , 1)
     localStorage.setItem("appointements" , JSON.stringify(this.appointements))

  }
  
    
      
    
  }



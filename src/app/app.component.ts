import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ANGULARAPP';

  message = 'Welcome to Spring boot Application!';
  description = 'This is a sample Angular application integrated with Spring Boot.';
  mycolor   = 'yellow'; 
  isDisaplay= false;
  isHidden = false;
  

  inputVariable = '';



  myButtonClick(){
    alert ('Button clicked!');
  }

  onMouseOver() {
    // alert ('You hovered over the button!  ');
}
}

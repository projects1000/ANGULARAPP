import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ANGULARAPP';
  // ...existing code...
  message = 'Welcome to Spring boot Application!';
  description = 'This is a sample Angular application integrated with Spring Boot.';
  mycolor   = 'blue'; 
  isDisaplay= false;
  isHidden = false;


  inputVariable = '';



  myButtonClick(){
    alert ('Button clicked!');
  }

  onMouseOver() {
    // alert ('You hovered over the button!  ');
}


onSubmit(form:any) {
// if (this.userId === 'priyabrata' && this.password === 'pattanaik') {
//     alert('Success: Login credentials are correct!');
//   } else {
//     alert('Error: Invalid credentials.');
//   }

  const userid = form.value.userId;
  const password = form.value.password;

  if (userid === 'priyabrata' && password === 'pattanaik') {
    alert('Success: Login credentials are correct!');
  } else {
    alert('Error: Invalid credentials.');
  }
}
    
}

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../user.service';
import { User } from '../user.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm : FormGroup ;
  passErr : string ='';
  type = false;
  constructor(private form : FormBuilder, private user : UserService){ this.registerForm = this.createRegisterForm()}

  ngOnInit(): void {
    throw new Error('Method not implemented.');
   }

   onSubmit(){
    this.passErr = '' ;
    if(this.registerForm.valid ){
      const {username, pass ,pass2, name, email} = this.registerForm.value;
      const role = "user";
      if(pass == pass2){
        const newUser : User = {username, password : pass, name, email,role};

        this.user.register(newUser as User);
        this.type = true;
        this.registerForm.reset();  
      }
      else{
        this.passErr='Lozinke se ne podudaraju.';
        return;
      }
    }

   }

  createRegisterForm() : FormGroup{
    return this.form.group({
      username : ['', [Validators.required, Validators.minLength(4)]],
      pass : ['', [Validators.required, Validators.minLength(4)]],
      pass2 :['', [Validators.required, Validators.minLength(4)]],
      name : ['', [Validators.required]],
      email :  ['', [Validators.required, Validators.email]],
    })
  }
}

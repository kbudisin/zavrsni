import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  err = '';
  loginForm : FormGroup ;
  constructor(private form : FormBuilder, private auth : AuthService){ this.loginForm = this.createLoginForm()}
  
  ngOnInit(): void {
    this.auth.err.subscribe((e: string) => this.err = e);
 }
  
 onLogin(){
  if(this.loginForm.valid){
    const{ username, pass } = this.loginForm.value;
    this.auth.login({username,pass});
  }
 }
 createLoginForm(): FormGroup{
    return this.form.group({
      username : ['', [Validators.required, Validators.minLength(4)]],
      pass : ['', [Validators.required]],
    })
 }
}

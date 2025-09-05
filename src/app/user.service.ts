import { Injectable } from '@angular/core';
import { User } from './user.model';
import { BehaviorSubject } from 'rxjs';
import { DataService } from './data.service';
import * as bcrypt from 'bcrypt';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  users :User[] = [];
  userSubject : BehaviorSubject<User[]> = new BehaviorSubject<User[]>([]);
  constructor(private dataService:DataService) { this.init();}
  
  init(){
    this.dataService.getUsers()
         .subscribe((res: User[]) => {
           this.users=res;
           this.userSubject.next(this.users);
    })
  }

  getUsers(){
    return this.userSubject;
  }

  getUser(username : string, pass : string){
    return this.users.find( u => u.username == username && u.password == pass );
  }
 
 

  register(user : User){
    this.dataService.addUser(user)
         .subscribe( (res : any) =>{
             user._id = res._id;
             this.users.push(user);
             this.userSubject.next([...this.users]);
    })
  }
}

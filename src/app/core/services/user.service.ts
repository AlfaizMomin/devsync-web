import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }


  getData(value:any) {
    if(value === '') {
      return this.http.get('https://dummyjson.com/us');
    }else{
        return this.http.get('https://dummyjson.com/users/search', { params: { q: value } });
    }
  }
}

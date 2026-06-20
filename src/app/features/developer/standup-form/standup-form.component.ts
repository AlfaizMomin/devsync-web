import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-standup-form',
  templateUrl: './standup-form.component.html',
  styleUrls: ['./standup-form.component.scss']
})
export class StandupFormComponent {
currentDate: string = new Date().toISOString().split('T')[0];
lastSubmission : any = null;
m=1;
feelings:any=[
  {value:'5', label:'Great'},
  {value:'4', label:'Good'},
  {value:'3', label:'Neutral'},
  {value:'2', label:'Bad'},
  {value:'1', label:'Terrible'}
]
standupData :any;
constructor(){  

this.standupData= new FormGroup({
 yesterdayComplete: new FormControl('', Validators.required),
 todayPlan: new FormControl('', Validators.required),
 blockers: new FormControl(''),
 mood: new FormControl('', Validators.required)
});

}

submitStandup(){
  console.log(this.standupData.value);
}

setMood(val: string) {
  this.standupData.patchValue({ mood: val });
}
}

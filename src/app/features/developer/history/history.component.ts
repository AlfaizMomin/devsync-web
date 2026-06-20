import { Component, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounce, Subscription, Subject, switchMap, debounceTime, distinctUntilChanged } from 'rxjs';
import { UserService } from 'src/app/core/services/user.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss']
})
export class HistoryComponent {
  historyData :any= [
  ]; 
  users:any;
  count = signal(0);
  intervalId:any;
  
  search = new FormControl('');
  private searchTerms = new Subject<string>();
  private searchSubscription!: Subscription;

inc() { this.count.update(v => v + 1); }
dec() { this.count.update(v => v - 1); }
 

  constructor(private userService: UserService) { }

 
  
  ngOnInit() {
      // Initialize the signal with a value
     this.intervalId = setInterval(() => {
      this.count.set(this.count() + 1);
     }, 2000);
    
    this.historyData = [
        {
          id: 1,
          date: '2024-06-01',
          Working_on: 'Payment integration',
          status: 'Done'
        },
        {
          id: 2,
          date: '2024-06-02',
          Working_on: 'User service',
          status: 'Completed ✅'
        }
      ];

      this.searchSubscription = this.searchTerms.pipe(
      debounceTime(300),          // Wait 300ms after the user stops typing
      distinctUntilChanged(),     // Only hit the API if the text actually changed
      switchMap((value: string) => {
        // Your if/else logic lives inside switchMap to switch network requests safely
        return this.userService.getData(value);
      })
    ).
    subscribe({
      next: (response: any) => {
        this.users = response.users;
        console.log('User data loaded:', response);
      },
      error: (err) => console.error('Search pipeline error:', err)
    });

    // 3. Trigger the initial search with an empty string
    this.searchTerms.next('');
  }

  onSearch(event: any) {
  console.log('Search input:', event.target.value);
  this.searchTerms.next(event.target.value);
  }

  getUserData(value: any) {
    
    this.userService.getData(value).subscribe((response:any) => {
      this.users = response.users;
      console.log('User data:', response);
    });
  }

  trackById(index: number, entry: any): number {
  return entry.id;
}


updateStatus() {
  console.log('Updating status with new data...');
    // simulate fresh API response (new array)
    this.historyData = [
      {
        id: 1,
        date: '2024-06-01',
        Working_on: 'Payment integration',
        status: 'Completed'
      },
      {
        id: 2,
        date: '2024-06-02',
        Working_on: 'User service',
        status: 'Done'
      }
    ];
  }

  logRender(id: number) {
  console.log('Rendering card:', id);
  return '';
}

ngOnDestroy() {
    // Crucial: Clean up your intervals and subscriptions to prevent memory leaks
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }
}

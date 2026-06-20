import { Component } from '@angular/core';
import { SocketService } from './core/services/socket.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'devsync-frontend';

  constructor(public socketService: SocketService) {
    // Initialize any necessary services or perform setup tasks here
    // this.socketService.connect(); // Connect to the socket server when the app initializes
  }

  ngOnInit() {
    // Example of subscribing to a socket event
    // this.socketService.onEvent('message').subscribe((data) => {
    //   console.log('Received message:', data);
    // });
  }
}

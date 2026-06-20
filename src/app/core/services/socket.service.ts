import { Injectable, NgZone } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';


export interface Toast {
  id: number;
  message: string;
  type: 'info' | 'success' | 'danger';
}


@Injectable({
  providedIn: 'root'
})



export class SocketService {
  private socket: Socket;
  toasts: Toast[] = [];
  private toastId = 0;
  // 1. Inject NgZone to fix UI change detection issues
  constructor(private zone: NgZone) {
    // 2. Updated port to 4000 to match backend, and added configuration
    this.socket = io('http://localhost:4000', {
      autoConnect: true // change to false if you want manual control via connect()
    });
  }

  connect() {
    if (this.socket.disconnected) {
      this.socket.connect();
      this.initSocketListeners();
    }
  }

  disconnect() {
    if (this.socket.connected) {
      this.socket.disconnect();
    }
  }

  private initSocketListeners() {
    // 1. Listen for periodic random messages
    this.socket.on('randomMessage', (message: string) => {
      this.zone.run(() => {
        this.showToast(message, 'info');
      });
    });

    // 2. Listen for when a new user is created
    this.socket.on('userCreated', (user: any) => {
      this.zone.run(() => {
        this.showToast(`User ${user.name} created successfully!`, 'success');
      });
    });
  }

  // 3. Recommended: Use RxJS Observables for streaming event data to components safely
  onEvent(eventName: string): Observable<any> {
    return new Observable<any>((observer) => {
      this.socket.on(eventName, (data: any) => {
        // Ensure the data stream runs inside Angular's Zone for seamless UI updates
        this.zone.run(() => {
          observer.next(data);
        });
      });
    });
  }

  emit(event: string, data: any) {
    this.socket.emit(event, data);
  }

  // Helper function to create a toast and auto-remove it after 4 seconds
  showToast(message: string, type: 'info' | 'success' | 'danger' = 'info') {
    const id = this.toastId++;
    const newToast: Toast = { id, message, type };
    
    this.toasts.push(newToast);

    // Automatically remove the toast after 4 seconds
    setTimeout(() => {
      this.removeToast(id);
    }, 4000);
  }

  removeToast(id: number) {
    this.zone.run(() => {
      this.toasts = this.toasts.filter(t => t.id !== id);
    });
  }
}
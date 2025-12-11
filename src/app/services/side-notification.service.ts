import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface Notification {
    severity: 'success' | 'info' | 'warn' | 'error' | 'contrast' | 'secondary';
    summary: string;
    details: string;
    life?: number
}

@Injectable({
    providedIn: 'root'
})
export class SideNotificationService {

    private notificationSubject = new BehaviorSubject<Notification | null>(null);
    public notification$ = this.notificationSubject.asObservable();

    constructor() { }

    sendNotification(notification: Notification): void {
        this.notificationSubject.next(notification);
    }

    clearNotification(): void {
        this.notificationSubject.next(null);
    }

}
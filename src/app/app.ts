import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { MessageService } from 'primeng/api';
import { UserInterface } from './interfaces/user.interface';
import { AuthService } from './services/auth.service';
import { SideNotificationService } from './services/side-notification.service';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { CommonModule } from '@angular/common';
import { clone, isEmpty } from 'lodash';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        RouterOutlet,
        RouterModule,
        ReactiveFormsModule,
        ButtonModule,
        ToastModule,
        CommonModule,
    ],
    providers: [MessageService],
    templateUrl: './app.html',
    styleUrls: ['./app.scss'],
})
export class App implements OnInit, AfterViewInit {
    title = 'sistema-gestor-inventarios';
    isSideBarOpen = false;

    menuBeforeClosed = {
        dashboard: false,
        products: false,
        warehouses: false,
    };

    menuOpenDefaultValue = {
        dashboard: false,
        products: false,
        warehouses: false,
    };

    menuOpen = clone(this.menuOpenDefaultValue);

    constructor(
        private readonly router: Router,
        private readonly authService: AuthService,
        private readonly messageService: MessageService,
        private readonly sideNotificationService: SideNotificationService
    ) {
        this.sideNotificationService.notification$.subscribe((notification) => {
            if (notification) {
                this.messageService.add({
                    severity: notification.severity,
                    summary: notification.summary,
                    detail: notification.details,
                    life: notification.life || 3000,
                });
            }
        });
    }

    ngOnInit(): void {
        this.authService.getUser();
        this.authService.getToken();
    }

    ngAfterViewInit(): void {
        this.sideNotificationService.sendNotification({
            severity: 'success',
            summary: `¡Hola ${this.user.firstname}!`,
            details: 'Bienvenido de vuelta. Todo esta tal como lo dejaste.',
        });
    }

    toggleSideMenu(event: any) {
        this.isSideBarOpen = !this.isSideBarOpen;
        if (this.isSideBarOpen && !isEmpty(this.menuBeforeClosed)) {
            this.menuOpen = clone(this.menuBeforeClosed);
        }
        if (this.isSideBarOpen === false) {
            this.menuBeforeClosed = clone(this.menuOpen);
            this.menuOpen = clone(this.menuOpenDefaultValue);
        }
    }

    isUserLoggedIn() {
        const token = this.authService.getToken();
        if (typeof token === 'string' && token.length > 0) {
            return true;
        }
        return false;
    }

    get user(): UserInterface {
        return this.authService.getUser();
    }

    toggleSubMenu(menu: 'dashboard' | 'products' | 'warehouses') {
        if (!this.isSideBarOpen) {
            this.toggleSideMenu('menu');
        }
        this.menuOpen[menu] = !this.menuOpen[menu];
    }

    logout() {
        this.authService.logout().subscribe((response) => {
            console.log('Logout successful:', response);
            this.router.navigate(['/login']);
        });
    }
}

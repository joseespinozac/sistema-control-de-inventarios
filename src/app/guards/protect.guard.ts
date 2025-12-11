import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from 'app/services/auth.service';

@Injectable({
    providedIn: 'root'
})
export class ProtectGuard implements CanActivate {

    constructor(private authService: AuthService, private router: Router) { }

    canActivate(): boolean {
        const token = this.authService.getToken();
        if (!token) {
            this.router.navigate(['/login']);
            return false;
        }
        return true;
    }
}
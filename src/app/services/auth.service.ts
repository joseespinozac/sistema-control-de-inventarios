import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { REST_SERVER_URL } from './configuration';
import { UserInterface } from 'app/interfaces/user.interface';
import { CookieService } from 'ngx-cookie-service';
import { environment } from 'environments/environment';

interface LoginResponse {
    token: string;
    user: any;
}

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private readonly endpoint = REST_SERVER_URL + '/auth';
    private readonly token: string | null = null;
    private user: UserInterface | null = null;

    constructor(
        private readonly http: HttpClient,
        private readonly cookieService: CookieService
    ) {}

    login(email: string, password: string): Observable<any> {
        const body = new URLSearchParams();
        body.set('grant_type', 'password');
        body.set('username', email);
        body.set('password', password);

        const clientId = environment.clientId;
        const clientSecret = environment.clientSecret;

        const headers = new HttpHeaders({
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: 'Basic ' + btoa(`${clientId}:${clientSecret}`),
        });

        return this.http
            .post(`${this.endpoint}/token`, body.toString(), { headers })
            .pipe(
                tap((response) => {
                    console.log(response);

                    this.cookieService.set(
                        'accessToken',
                        response['accessToken'],
                        {
                            secure: true,
                        }
                    );
                    this.cookieService.set(
                        'refreshToken',
                        response['refreshToken'],
                        {
                            secure: true,
                        }
                    );
                })
            );
    }

    logout(): Observable<any> {
        const clientId = environment.clientId;
        const clientSecret = environment.clientSecret;

        const headers = new HttpHeaders({
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: 'Basic ' + btoa(`${clientId}:${clientSecret}`),
        });

        return this.http
            .post(
                `${this.endpoint}/logout`,
                {},
                { headers, withCredentials: true }
            )
            .pipe(
                tap(() => {
                    this.cookieService.delete('accessToken');
                    this.cookieService.delete('refreshToken');
                    this.cookieService.delete('ACCESS_USER_DATA');
                    this.user = null;
                })
            );
    }

    getToken(): string | null {
        return this.cookieService.get('accessToken');
    }

    getAuthHeaders(): HttpHeaders {
        const token = this.getToken();
        return new HttpHeaders({
            Authorization: `Bearer ${token}`,
        });
    }

    getUser(): UserInterface | null {
        if (!this.user) {
            const userData = this.cookieService.get('ACCESS_USER_DATA');
            if (!userData) {
                return null;
            }

            const user = JSON.parse(userData);
            if (!user) {
                return null;
            }
            this.user = {
                id: user.id,
                username: user.username,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
            };
        }
        return this.user;
    }

    setUser(user: any) {
        this.user = {
            id: user.id,
            username: user.username,
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email,
        };
        this.cookieService.set('ACCESS_USER_DATA', JSON.stringify(user), {
            secure: true,
        });
    }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { REST_SERVER_URL } from './configuration';
import { UserInterface } from 'app/interfaces/user.interface';
import { lastValueFrom } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private endpoint = REST_SERVER_URL + '/users/';
  constructor(
    private httpClient: HttpClient,
    private authService: AuthService
  ) {}

  fakeUserLoggedIn: UserInterface = {
    id: 1,
    firstname: 'John',
    lastname: 'Doe',
    profileAvatar: 'https://i.pravatar.cc/150?img=68',
  };

  async searchUsers(query: string): Promise<UserInterface[]> {
    const users$ = this.httpClient.get<any>(
      this.endpoint + `search-by-username`,
      {
        observe: 'response',
        headers: this.authService.getAuthHeaders(),
        params: { search: query },
      }
    );
    const response = await lastValueFrom(users$);

    if (response.status === 200) {
      return [...response.body].map((user: any) => {
        return {
          id: user.id,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        } as UserInterface;
      });
    }

    return [];
  }

  async searchUserByEmail(email: string): Promise<UserInterface> {
    const user$ = this.httpClient.get<any>(this.endpoint + `by-email`, {
      observe: 'response',
      headers: this.authService.getAuthHeaders(),
      params: { email: email },
    });

    const response = await lastValueFrom(user$);

    if (response.status === 200) {
      return {
        id: response.body.data.id,
        username: response.body.data.username,
        firstname: response.body.data.firstname,
        lastname: response.body.data.lastname,
        email: response.body.data.email,
      } as UserInterface;
    }

    return null;
  }
}

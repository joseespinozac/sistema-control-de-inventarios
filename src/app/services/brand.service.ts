import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { handleHttpErrors } from './http-operators/http-operators';
import { map } from 'rxjs';
import { SelectUtil } from 'app/utils/select.util';
import { SelectOptions } from 'app/interfaces/select-options.interface';

@Injectable({
    providedIn: 'root',
})
export class BrandService {
    private readonly API_URL = environment.apiUrl;
    private readonly endpoint = this.API_URL + '/brands';
    constructor(private readonly http: HttpClient) {}

    getBrands(): Observable<SelectOptions[]> {
        return this.http.get<any>(this.endpoint + '/all').pipe(
            handleHttpErrors(),
            map((response) =>
                SelectUtil.mapToSelectOptions(response.data, 'name', 'id')
            )
        );
    }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SelectOptions } from 'app/interfaces/select-options.interface';
import { SelectUtil } from 'app/utils/select.util';
import { environment } from 'environments/environment';
import { Observable, map } from 'rxjs';
import { AuthService } from './auth.service';
import { handleHttpErrors } from './http-operators/http-operators';

@Injectable({
    providedIn: 'root',
})
export class MeasureUnitService {
    private readonly API_URL = environment.apiUrl;
    private readonly endpoint = this.API_URL + '/measure-units';
    constructor(
        private readonly http: HttpClient,
        private readonly authService: AuthService
    ) {}

    getMeasureUnits(): Observable<SelectOptions[]> {
        return this.http.get<any>(this.endpoint + '/all').pipe(
            handleHttpErrors(),
            map((response) =>
                SelectUtil.mapToSelectOptions(response.data, 'name', 'id')
            )
        );
    }
}

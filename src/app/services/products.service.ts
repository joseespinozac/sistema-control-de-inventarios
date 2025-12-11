import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, Observable, retry, map, tap } from 'rxjs';
import { Product } from 'app/interfaces/product.interface';
import { environment } from 'environments/environment';
import { handleHttpErrors } from './http-operators/http-operators';
import { QueryOptions } from 'app/interfaces/query-options.interface';
import { Params } from '@angular/router';
import {
    mapFormToNewProductDto,
    mapFormToUpdateProductDto,
    mapResponseToProduct,
} from 'app/mappers/product.mapper';

@Injectable({
    providedIn: 'root',
})
export class ProductsService {
    private readonly API_URL = environment.apiUrl;
    private readonly endpoint = this.API_URL + '/products';
    constructor(
        private readonly http: HttpClient,
        private readonly authService: AuthService
    ) {}

    getProducts(queryOptions: QueryOptions): Observable<any> {
        let params = new HttpParams();

        params = params.set('limit', queryOptions.limit.toString());
        params = params.set('offset', queryOptions.offset.toString());

        if (queryOptions.sort) {
            params = params.set('sort', queryOptions.sort);
        }

        if (queryOptions.filter) {
            Object.entries(queryOptions.filter).forEach(([key, value]) => {
                params = params.set(`filter[${key}]`, value.toString());
            });
        }

        return this.http
            .get<any>(this.endpoint + '/list', { params })
            .pipe(handleHttpErrors());
    }

    createProduct(productData: FormData, images: File[]): Observable<any> {
        const body = mapFormToNewProductDto(productData, images);
        const newFormData = new FormData();
        for (const key in body) {
            if (key === 'images' && body.images) {
                body.images.forEach((file) => {
                    newFormData.append('images', file, file.name);
                });
            } else {
                newFormData.append(key, (body as any)[key]);
            }
        }
        return this.http
            .post<any>(this.endpoint, newFormData)
            .pipe(handleHttpErrors());
    }

    updateProduct(
        productId: number,
        productData: FormData,
        images: File[],
        removedImages: string[]
    ): Observable<any> {
        const body = mapFormToUpdateProductDto(
            productData,
            images,
            removedImages
        );
        const newFormData = new FormData();
        const params = new HttpParams().set('id', productId.toString());
        const excludeKeys = new Set(['removedImages', 'images']);
        for (const key in body) {
            if (excludeKeys.has(key)) continue;
            newFormData.append(key, (body as any)[key]);
        }
        for (const url of body.removedImages) {
            newFormData.append('removedImages[]', url);
        }

        for (const file of images) {
            newFormData.append('images', file, file.name);
        }

        return this.http
            .put<any>(this.endpoint, newFormData, { params })
            .pipe(handleHttpErrors());
    }

    removeProduct(productId: number): Observable<any> {
        const params = new HttpParams().set('id', productId.toString());
        return this.http
            .delete<any>(`${this.endpoint}`, { params })
            .pipe(handleHttpErrors());
    }
}

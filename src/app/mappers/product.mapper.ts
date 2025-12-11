import {
    NewProductDto,
    Product,
    UpdateProductDto,
} from 'app/interfaces/product.interface';
import { map } from 'rxjs';

export const mapFormToNewProductDto = (
    formValue: any,
    images: File[]
): NewProductDto => {
    return {
        name: formValue.name,
        description: formValue.description,
        unitQty: formValue.unitQty,
        stock: formValue.stock,
        currentPrice: formValue.currentPrice,
        sku: formValue.sku,
        barcode: formValue.barcode,
        isActive: true,
        categoryId: formValue.category,
        brandId: formValue.brand,
        measureUnitId: formValue.measureUnit,
        images: images,
    };
};

export const mapFormToUpdateProductDto = (
    formValue: any,
    newImages: File[],
    removedImageUrls: string[]
): UpdateProductDto => {
    return {
        name: formValue.name,
        description: formValue.description,
        unitQty: formValue.unitQty,
        stock: formValue.stock,
        currentPrice: formValue.currentPrice,
        sku: formValue.sku,
        barcode: formValue.barcode,
        categoryId: formValue.category,
        brandId: formValue.brand,
        measureUnitId: formValue.measureUnit,
        images: newImages,
        removedImages: removedImageUrls,
    };
};

export const mapResponseToProduct = (response: any): Product => {
    return {
        id: response.id,
        name: response.name,
        description: response.description,
        unitQty: response.unitQty,
        currentPrice: response.currentPrice,
        stock: response.stock,
        sku: response.sku,
        barcode: response.barcode,
        images: response.images,
        isActive: response.isActive,
        createdAt: response.createdAt
            ? new Date(response.createdAt)
            : undefined,
        updatedAt: response.updatedAt
            ? new Date(response.updatedAt)
            : undefined,
        category: {
            id: response.category.id,
            name: response.category.name,
            description: response.category.description,
        },
        brand: {
            id: response.brand?.id,
            name: response.brand?.name,
            description: response.brand?.description,
        },
        measureUnit: {
            id: response.measureUnit.id,
            name: response.measureUnit.name,
            abbreviation: response.measureUnit.abbreviation,
        },
    };
};

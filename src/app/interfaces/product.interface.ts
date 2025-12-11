export interface Product {
    id: number;
    name: string;
    description: string;
    unitQty: number;
    stock: number;
    currentPrice: number;
    sku: string;
    barcode: string;
    images: { url: string; originalPath: string }[];
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    category: {
        id: number;
        name: string;
        description: string;
    };
    brand: {
        id: number;
        name: string;
        description: string;
    };
    measureUnit: {
        id: number;
        name: string;
        abbreviation: string;
    };
}

export interface NewProductDto {
    name: string;
    description: string;
    unitQty: number;
    stock: number;
    currentPrice: number;
    sku: string;
    barcode: string;
    isActive: boolean;
    categoryId: number;
    brandId: number;
    measureUnitId: number;
    images?: File[];
}

export interface UpdateProductDto {
    name: string;
    description?: string;
    unitQty: number;
    stock: number;
    currentPrice: number;
    sku?: string;
    barcode?: string;
    categoryId: number;
    brandId: number;
    measureUnitId: number;
    images?: File[];
    removedImages?: string[];
}

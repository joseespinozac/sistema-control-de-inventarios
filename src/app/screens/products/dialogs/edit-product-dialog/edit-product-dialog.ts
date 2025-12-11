import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import {
    UntypedFormGroup,
    UntypedFormControl,
    Validators,
    ReactiveFormsModule,
} from '@angular/forms';
import { FileUploader } from 'app/components/file-uploader/file-uploader';
import { MAX_PRODUCT_IMAGES } from 'app/constants/file.constants';
import { Product } from 'app/interfaces/product.interface';
import { SelectOptions } from 'app/interfaces/select-options.interface';
import { BrandService } from 'app/services/brand.service';
import { CategoryService } from 'app/services/category.service';
import { MeasureUnitService } from 'app/services/measure-unit.service';
import { ProductsService } from 'app/services/products.service';
import { SideNotificationService } from 'app/services/side-notification.service';
import { ButtonModule } from 'primeng/button';
import { Card, CardModule } from 'primeng/card';
import { PrimeNG } from 'primeng/config';
import {
    DynamicDialogRef,
    DynamicDialogConfig,
    DynamicDialogComponent,
} from 'primeng/dynamicdialog';
import { ImageModule } from 'primeng/image';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-edit-product-dialog',
    imports: [
        CommonModule,
        ButtonModule,
        SelectModule,
        MessageModule,
        CardModule,
        FileUploader,
        InputGroupModule,
        InputNumberModule,
        InputGroupAddonModule,
        TextareaModule,
        InputTextModule,
        ReactiveFormsModule,
        ImageModule,
    ],
    templateUrl: './edit-product-dialog.html',
    styleUrl: './edit-product-dialog.scss',
})
export class EditProductDialog implements OnInit {
    instance: DynamicDialogComponent | undefined;

    // File upload properties
    existingImages: { url: string; isRemoved: boolean; name: string }[] = [];
    newImages: File[] = [];

    fileLimit: number = MAX_PRODUCT_IMAGES;

    product!: Product;

    // Select options observables
    brandOptions$: Observable<SelectOptions[]> | undefined;
    categoryOptions$: Observable<SelectOptions[]> | undefined;
    measureUnitOptions$: Observable<SelectOptions[]> | undefined;

    readonly editProductForm = new UntypedFormGroup({
        name: new UntypedFormControl('', Validators.required),
        description: new UntypedFormControl(''),
        unitQty: new UntypedFormControl('', Validators.required),
        measureUnit: new UntypedFormControl('', Validators.required),
        stock: new UntypedFormControl('', Validators.required),
        currentPrice: new UntypedFormControl(0, Validators.required),
        sku: new UntypedFormControl(''),
        barcode: new UntypedFormControl(''),
        category: new UntypedFormControl('', Validators.required),
        brand: new UntypedFormControl(''),
    });

    constructor(
        private readonly ref: DynamicDialogRef,
        public dialogConfig: DynamicDialogConfig,
        private brandService: BrandService,
        private categoryService: CategoryService,
        private measureUnitService: MeasureUnitService,
        private productService: ProductsService,
        private config: PrimeNG,
        private snService: SideNotificationService
    ) {
        console.log(dialogConfig);
    }

    get isSaveDisabled() {
        const fileLimitExceeded = this.fileLimitExceeded;
        return this.editProductForm.invalid || fileLimitExceeded;
    }

    get fileLimitExceeded() {
        return (
            this.existingImages.filter((img) => !img.isRemoved).length +
                this.newImages.length >
            this.fileLimit
        );
    }

    ngOnInit(): void {
        this.brandOptions$ = this.brandService.getBrands();
        this.categoryOptions$ = this.categoryService.getCategories();
        this.measureUnitOptions$ = this.measureUnitService.getMeasureUnits();
        this.product = this.dialogConfig.data.product;
        this.existingImages = this.product.images.map((img) => ({
            url: img.url,
            name: img.originalPath,
            isRemoved: false,
        }));
        this.populateEditForm();
    }

    populateEditForm() {
        this.editProductForm.patchValue({
            name: this.product.name,
            description: this.product.description,
            unitQty: this.product.unitQty,
            measureUnit: this.product.measureUnit.id,
            stock: this.product.stock,
            currentPrice: this.product.currentPrice,
            sku: this.product.sku,
            barcode: this.product.barcode,
            category: this.product.category.id,
            brand: this.product.brand.id,
        });
    }

    isInvalid(controlName: string) {
        const control = this.editProductForm.get(controlName);
        return control?.invalid && control.touched;
    }

    handleSelectedFiles = (files: File[]) => {
        this.newImages = files.map((file) => file);
    };

    markImageAsRemoved(index: number) {
        this.existingImages[index].isRemoved = true;
    }

    undoRemoveImage(index: number) {
        this.existingImages[index].isRemoved = false;
    }

    onSave() {
        const removedImages = this.existingImages
            .filter((img) => img.isRemoved)
            .map((img) => img.name);
        this.productService
            .updateProduct(
                this.product.id,
                this.editProductForm.value,
                this.newImages,
                removedImages
            )
            .subscribe((response) => {
                this.snService.sendNotification({
                    severity: 'success',
                    summary: 'Producto actualizado',
                    details: 'El producto ha sido actualizado correctamente.',
                    life: 3000,
                });
                this.ref.close();
            });
    }

    closeDialog() {
        this.ref.close();
    }
}

import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import {
    FormsModule,
    ReactiveFormsModule,
    UntypedFormControl,
    UntypedFormGroup,
    Validators,
} from '@angular/forms';
import { UploadEvent } from 'app/interfaces/upload-event.interface';
import { ButtonModule } from 'primeng/button';
import {
    DialogService,
    DynamicDialogComponent,
    DynamicDialogConfig,
    DynamicDialogRef,
} from 'primeng/dynamicdialog';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import {
    FileUpload,
    FileUploadEvent,
    FileUploadHandlerEvent,
    FileUploadModule,
} from 'primeng/fileupload';

import { IftaLabelModule } from 'primeng/iftalabel';
import {
    AutoCompleteCompleteEvent,
    AutoCompleteModule,
} from 'primeng/autocomplete';
import { DividerModule } from 'primeng/divider';
import { MessageService } from 'primeng/api';
import { PrimeNG } from 'primeng/config';
import { ToastModule } from 'primeng/toast';
import { ProgressBarModule } from 'primeng/progressbar';
import { BadgeModule } from 'primeng/badge';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { Observable } from 'rxjs';
import { SelectOptions } from 'app/interfaces/select-options.interface';
import { BrandService } from 'app/services/brand.service';
import { CategoryService } from 'app/services/category.service';
import { Product } from 'app/interfaces/product.interface';
import { ProductsService } from 'app/services/products.service';
import { MeasureUnitService } from 'app/services/measure-unit.service';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { SideNotificationService } from 'app/services/side-notification.service';
import { FileUploader } from 'app/components/file-uploader/file-uploader';

@Component({
    selector: 'app-products.component',
    imports: [
        CommonModule,
        ButtonModule,
        FormsModule,
        ReactiveFormsModule,
        IconFieldModule,
        InputIconModule,
        InputTextModule,
        FileUploadModule,
        IftaLabelModule,
        AutoCompleteModule,
        ToastModule,
        ProgressBarModule,
        BadgeModule,
        DividerModule,
        CardModule,
        MessageModule,
        TextareaModule,
        SelectModule,
        InputNumberModule,
        InputGroupModule,
        InputGroupAddonModule,
        FileUploader,
    ],
    providers: [DialogService],
    templateUrl: './create-product-dialog.component.html',
    styleUrl: './create-product-dialog.component.scss',
    standalone: true,
})
export class CreateProductDialogComponent implements OnInit {
    instance: DynamicDialogComponent | undefined;

    // File upload properties
    files: File[] = [];

    readonly createProductForm = new UntypedFormGroup({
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

    brandOptions$: Observable<SelectOptions[]> | undefined;
    categoryOptions$: Observable<SelectOptions[]> | undefined;
    measureUnitOptions$: Observable<SelectOptions[]> | undefined;

    constructor(
        private readonly ref: DynamicDialogRef,
        public dialogConfig: DynamicDialogConfig,
        private readonly brandService: BrandService,
        private readonly categoryService: CategoryService,
        private readonly measureUnitService: MeasureUnitService,
        private readonly productService: ProductsService,
        private readonly config: PrimeNG,
        private readonly snService: SideNotificationService
    ) {
        console.log(dialogConfig);
    }

    get isSaveDisabled() {
        return this.createProductForm.invalid;
    }

    ngOnInit(): void {
        this.brandOptions$ = this.brandService.getBrands();
        this.categoryOptions$ = this.categoryService.getCategories();
        this.measureUnitOptions$ = this.measureUnitService.getMeasureUnits();
    }

    isInvalid(controlName: string) {
        const control = this.createProductForm.get(controlName);
        return control?.invalid && control.touched;
    }

    onSave() {
        console.log(this.createProductForm);
        console.log(this.files);

        this.productService
            .createProduct(this.createProductForm.value, this.files)
            .subscribe((response) => {
                this.snService.sendNotification({
                    severity: 'success',
                    summary: 'Producto creado',
                    details: 'El producto ha sido creado correctamente.',
                    life: 3000,
                });
                this.ref.close();
            });
    }

    handleSelectedFiles = (files: File[]) => {
        this.files = files;
    };

    closeDialog() {
        this.ref.close();
    }
}

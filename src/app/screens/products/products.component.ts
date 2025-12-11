import { Component, OnInit, signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { RatingModule } from 'primeng/rating';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { MenubarModule } from 'primeng/menubar';
import { ProductsService } from 'app/services/products.service';
import {
    debounceTime,
    distinctUntilChanged,
    firstValueFrom,
    Observable,
    Subject,
} from 'rxjs';
import { QueryOptions } from 'app/interfaces/query-options.interface';
import { Product } from 'app/interfaces/product.interface';
import { environment } from 'environments/environment';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CreateProductDialogComponent } from './dialogs/create-product-dialog/create-product-dialog.component';
import { SideNotificationService } from 'app/services/side-notification.service';
import { ConfirmationService } from 'primeng/api';
import { ButtonGroupModule } from 'primeng/buttongroup';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { EditProductDialog } from './dialogs/edit-product-dialog/edit-product-dialog';
import { mapResponseToProduct } from 'app/mappers/product.mapper';
import { SelectModule } from 'primeng/select';

@Component({
    selector: 'app-products.component',
    imports: [
        CardModule,
        TableModule,
        TagModule,
        RatingModule,
        CommonModule,
        ButtonModule,
        FormsModule,
        IconFieldModule,
        InputIconModule,
        InputTextModule,
        MenubarModule,
        ButtonGroupModule,
        ConfirmPopupModule,
        SelectModule,
    ],
    providers: [DialogService, ConfirmationService],
    templateUrl: './products.component.html',
    styleUrl: './products.component.scss',
    standalone: true,
})
export class ProductsComponent implements OnInit {
    openAdvancedFilters() {
        throw new Error('Method not implemented.');
    }
    viewMode: any;

    first = signal(0);
    rows = signal(5);
    totalRecords = signal(0);
    searchTerm = signal('');
    products = signal<Product[]>([]);
    selectedProducts!: Product[];
    searchTerm$ = new Subject<string>();

    ref: DynamicDialogRef | undefined;

    menuOptions = [
        {
            label: 'Gestion',
            icon: 'pi pi-file',
            items: [
                {
                    label: 'Nuevo producto',
                    icon: 'pi pi-plus',
                    command: () => this.openCreateProductDialog(),
                },
                {
                    label: 'Imprimir',
                    icon: 'pi pi-print',
                    command: () => {},
                },
            ],
        },
    ];

    constructor(
        private readonly productsService: ProductsService,
        private readonly snService: SideNotificationService,
        private readonly confirmationService: ConfirmationService,
        public dialogService: DialogService
    ) {
        // Setup search with debounce
        this.searchTerm$
            .pipe(debounceTime(400), distinctUntilChanged())
            .subscribe((term) => {
                this.searchTerm.set(term);
                this.loadProducts();
            });
    }

    get isDeleteDisabled() {
        return !this.selectedProducts || this.selectedProducts.length === 0;
    }

    ngOnInit() {
        this.loadProducts();
    }

    loadProducts() {
        const queryOptions: QueryOptions = {
            limit: this.rows(),
            offset: this.first(),
            filter: this.searchTerm()
                ? { name: `%${this.searchTerm()}%` }
                : undefined,
        };

        this.productsService.getProducts(queryOptions).subscribe({
            next: (response) => {
                const productsWithImages = response.data.products.map(
                    (product) => ({
                        ...mapResponseToProduct(product),
                        images: product.images.map((img) => ({
                            url: `${environment.apiUrl}/${img}`,
                            originalPath: img,
                        })),
                    })
                );
                this.products.set(productsWithImages);
                this.totalRecords.set(response.data.total);
                console.log(response);
            },
            error: (error) => {
                console.error('Error loading products:', error);
            },
        });
    }

    refresh() {
        this.loadProducts();
    }

    onSearch(event: any) {
        const term = event.target.value;
        this.searchTerm$.next(term);
    }

    onDeleteSelected() {
        if (this.selectedProducts && this.selectedProducts.length > 0) {
            const deleteObservables: Observable<any>[] =
                this.selectedProducts.map((product) =>
                    this.productsService.removeProduct(product.id)
                );
            Promise.all(deleteObservables.map((obs) => firstValueFrom(obs)))
                .then(() => {
                    this.selectedProducts = [];
                    this.snService.sendNotification({
                        severity: 'success',
                        summary: 'Productos eliminados',
                        details:
                            'Los productos seleccionados han sido eliminados correctamente.',
                        life: 3000,
                    });
                    this.loadProducts();
                })
                .catch((error) => {
                    console.error('Error deleting products:', error);
                });
        }
    }

    onDelete(product: Product) {
        this.confirmationService.confirm({
            target: event.currentTarget,
            message: '¿Estás seguro de que deseas eliminar este producto?',
            icon: 'pi pi-exclamation-triangle',
            rejectButtonProps: {
                label: 'Cancelar',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: 'Eliminar',
            },
            accept: () => {
                this.productsService.removeProduct(product.id).subscribe({
                    next: () => {
                        this.snService.sendNotification({
                            severity: 'success',
                            summary: 'Producto eliminado',
                            details: `El producto ${product.name} ha sido eliminado correctamente.`,
                            life: 3000,
                        });
                        this.loadProducts();
                    },
                    error: (error) => {
                        console.error('Error deleting product:', error);
                    },
                });
            },
        });
    }

    openCreateProductDialog() {
        this.ref = this.dialogService.open(CreateProductDialogComponent, {
            header: 'Agregar producto',
            closeOnEscape: true,
            width: '50vw',
            contentStyle: { overflow: 'auto' },
            modal: false,
            draggable: true,
            closable: true,
            data: {
                isEdit: false,
            },
        });

        this.ref.onClose.subscribe(() => {
            console.log('Se cerro');
            this.loadProducts();
        });
    }

    openEditProductDialog(product: Product) {
        this.ref = this.dialogService.open(EditProductDialog, {
            header: 'Editar producto',
            closeOnEscape: true,
            width: '50vw',
            contentStyle: { overflow: 'auto' },
            modal: false,
            draggable: true,
            closable: true,
            data: {
                isEdit: true,
                product: product,
            },
        });

        this.ref.onClose.subscribe(() => {
            console.log('Se cerro');
            this.loadProducts();
        });
    }

    getSeverity(status: string) {
        switch (status) {
            case 'INSTOCK':
                return 'success';
            case 'LOWSTOCK':
                return 'warn';
            case 'OUTOFSTOCK':
                return 'danger';
            default:
                return 'success';
        }
    }

    next() {
        this.first.update((value) => value + this.rows());
        this.loadProducts();
    }

    prev() {
        this.first.update((value) => value - this.rows());
        this.loadProducts();
    }

    reset() {
        this.first.set(0);
        this.loadProducts();
    }

    pageChange(event) {
        this.first.set(event.first);
        this.rows.set(event.rows);
        this.loadProducts();
    }

    isLastPage(): boolean {
        return this.products()
            ? this.first() + this.rows() >= this.products().length
            : true;
    }

    isFirstPage(): boolean {
        return this.products() ? this.first() === 0 : true;
    }
}

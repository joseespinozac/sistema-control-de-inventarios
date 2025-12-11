import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { CreateWarehouseDialog } from './dialogs/create-warehouse-dialog/create-warehouse-dialog';

@Component({
    selector: 'app-warehouses',
    imports: [
        CommonModule,
        SelectModule,
        TableModule,
        ButtonModule,
        BadgeModule,
        InputTextModule,
        InputIconModule,
        IconFieldModule,
    ],
    providers: [DialogService],
    templateUrl: './warehouses.html',
    styleUrl: './warehouses.scss',
})
export class Warehouses {
    searchQuery: any;
    statusFilter: any;
    regions: any;
    regionFilter: any;
    warehouseTypes: any;
    typeFilter: any;
    viewMode: 'table' | 'cards' = 'table';
    warehouses: any;

    ref: DynamicDialogRef | undefined;

    constructor(public dialogService: DialogService) {}
    viewWarehouse(_t44: any) {
        throw new Error('Method not implemented.');
    }
    editWarehouse(_t44: any) {
        throw new Error('Method not implemented.');
    }
    toggleActive(_t44: any) {
        throw new Error('Method not implemented.');
    }
    onSearch($event: Event) {
        throw new Error('Method not implemented.');
    }
    refresh() {
        throw new Error('Method not implemented.');
    }
    openNewWarehouse() {
        this.ref = this.dialogService.open(CreateWarehouseDialog, {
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
        });
    }
    openAdvancedFilters() {
        throw new Error('Method not implemented.');
    }
}

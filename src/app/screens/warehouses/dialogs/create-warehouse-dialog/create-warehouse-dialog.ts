import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, UntypedFormGroup } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';

@Component({
    selector: 'app-create-warehouse-dialog',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        ButtonModule,
        SelectModule,
        InputTextModule,
        TextareaModule,
    ],
    templateUrl: './create-warehouse-dialog.html',
    styleUrl: './create-warehouse-dialog.scss',
})
export class CreateWarehouseDialog {
    createForm: UntypedFormGroup = new UntypedFormGroup({});
    submit() {
        throw new Error('Method not implemented.');
    }
    warehouseTypes: any[];
    close() {
        throw new Error('Method not implemented.');
    }
}

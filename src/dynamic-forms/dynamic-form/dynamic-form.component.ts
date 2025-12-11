import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FormConfiguration } from 'dynamic-forms/interfaces/FormConfiguration.interface';

@Component({
    selector: 'dynamic-form',
    templateUrl: './dynamic-form.component.html',
    styleUrls: ['./dynamic-form.component.scss']
})
export class DynamicFormComponent {
    @Input() fg: FormGroup;
    @Input() formConfig: FormConfiguration;

    get sections() {
        return this.formConfig.sections.map(section => section);
    }

}
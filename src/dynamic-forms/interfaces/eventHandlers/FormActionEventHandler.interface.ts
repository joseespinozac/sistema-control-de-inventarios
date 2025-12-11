import { FormGroup, FormControl } from "@angular/forms";
import { FormConfiguration } from "../FormConfiguration.interface";

export interface FormActionEventHandler {
    fg: FormGroup;
    fc: FormControl;
    formConfig: FormConfiguration;
    ev: Event;
}
import { FormControl, FormGroup } from "@angular/forms";
import { FormConfiguration } from "../FormConfiguration.interface";

export interface FormInputEventHandler {
    fg: FormGroup;
    fc: FormControl;
    formConfig: FormConfiguration;
    ev: Event;
}

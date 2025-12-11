import { FormInputConfiguration } from "./inputs/FormInputConfiguration.interface";
import { FormSectionConfiguration } from "./sections/FormSectionConfiguration.interface";

export interface FormConfiguration {
    id: string;
    sections: FormSectionConfiguration[];
    actions: FormInputConfiguration[];
}
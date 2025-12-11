import { FormInputConfiguration } from "../inputs/FormInputConfiguration.interface";
import { FormSectionType } from "./FormSectionType.enum";

export interface FormSectionConfiguration {
    id: string;
    title: string;
    type: FormSectionType
    description?: string;
    inputs: FormInputConfiguration[];
    sections?: FormSectionConfiguration[];
    classes?: string[];
}
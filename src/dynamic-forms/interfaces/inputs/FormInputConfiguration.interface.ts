import { FormInputEventHandler } from "../eventHandlers/FormInputEventHandler.interface";
import { FormInputType } from "./FormInputType.enum";

export type FormInputConfiguration =
    FormInputConfigurationParent |
    FormInputAlphanumericConfiguration |
    FormInputTextAreaConfiguration |
    FormInputSelectConfiguration |
    FormInputCheckboxConfiguration;

export interface FormInputConfigurationParent {
    name?: string;
    type?: FormInputType;
    wrapperClasses?: string;
    wrapperStyles?: string;
    placeholder?: string;
    label?: string;
    hideLabel?: boolean;
    prefixIcon?: string;
    mapFromPath?: string;
    defaultValue?: any;
    disabled?: boolean;
    options?: { display: string, value: boolean }[];
    validators?: any[];
    errorAsHTMLTitle?: boolean;
    asyncValidators?: any[];
    minDate?: Date | moment.Moment | string;
    maxDate?: Date | moment.Moment | string;
    changeHandler?: (config: FormInputEventHandler) => void | Promise<void>;
    initHandler?: (config: FormInputEventHandler) => void | Promise<void>;
    selectHandler?: (config: FormInputEventHandler) => void | Promise<void>;
    keypressHandler?: (config: FormInputEventHandler) => void | Promise<void>;
}

export interface FormInputAlphanumericConfiguration
    extends FormInputConfigurationParent {

    type: FormInputType.alphanumeric;
}


export interface FormInputTextAreaConfiguration
    extends FormInputConfigurationParent {

    type: FormInputType.textarea;
}


export interface FormInputSelectConfiguration
    extends FormInputConfigurationParent {

    type: FormInputType.select;
}


export interface FormInputCheckboxConfiguration
    extends FormInputConfigurationParent {

    type: FormInputType.checkbox;

}

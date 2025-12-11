import { FormActionEventHandler } from "../eventHandlers/FormActionEventHandler.interface";

export interface FormActionConfiguration {
    name: string;
    label: string;
    classes?: string[];
    styles?: string[];
    clickHandler?: (config: FormActionEventHandler) => void | Promise<void>;
}
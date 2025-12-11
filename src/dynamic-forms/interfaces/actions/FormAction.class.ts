import { FormActionConfiguration } from "./FormActionConfiguration.interface";

export abstract class FormAction {
    abstract getAction(): FormActionConfiguration
}
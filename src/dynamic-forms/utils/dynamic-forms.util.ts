import { FormGroup } from "@angular/forms";
import { FormConfiguration } from "dynamic-forms/interfaces/FormConfiguration.interface";
import { FormInputConfiguration } from "dynamic-forms/interfaces/inputs/FormInputConfiguration.interface";
import { FormSectionConfiguration } from "dynamic-forms/interfaces/sections/FormSectionConfiguration.interface";

export class DynamicFormsUtil {
    static constructFormFromConfig(config: FormConfiguration): {
        fg: FormGroup;
        formConfig: FormConfiguration;
    } {
        const formGroup = DynamicFormsUtil.createFormGroup(config);

        return { fg: formGroup, formConfig: config };
    }

    static createFormGroup(config: FormConfiguration): FormGroup {
        const formGroup = new FormGroup({});

        return formGroup;
    }

    static flatSectionInputs(sections: FormSectionConfiguration[], inputs: FormInputConfiguration[] = []): FormInputConfiguration[] {
        const flatInputs: FormInputConfiguration[] = [];
        sections.forEach(section => {
            flatInputs.push(...section.inputs);
            if (section.sections) {
                flatInputs.push(...DynamicFormsUtil.flatSectionInputs(section.sections, flatInputs));
            }
        });
        return flatInputs;
    }

}
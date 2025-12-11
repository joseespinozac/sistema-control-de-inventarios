import { SelectOptions } from 'app/interfaces/select-options.interface';

export class SelectUtil {
    static mapToSelectOptions(
        items: any[],
        nameKey: string,
        valueKey: string
    ): SelectOptions[] {
        return items.map((item) => ({
            name: item[nameKey],
            value: item[valueKey],
        }));
    }
}

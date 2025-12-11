import { Component, Input } from '@angular/core';

@Component({
    selector: '[dynamicSectionWrapper]',
    templateUrl: './section-wrapper.component.html',
    styleUrls: ['./section-wrapper.component.css']
})
export class SectionWrapperComponent {
    @Input() title: string = '';
}
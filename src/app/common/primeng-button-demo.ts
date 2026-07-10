import { Component } from '@angular/core';
import { ButtonDirective, Button } from 'primeng/button';

@Component({
    selector: 'kp-button-demo',
    template: `<p-button label="Check" />`,
    imports: [Button]
})
export class ButtonDemo {}
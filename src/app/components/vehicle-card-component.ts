import { Component, input, output } from '@angular/core';
import { Package } from '../models/logistics.model';

@Component({
    imports: [],
    selector: 'app-vehicle-card',
    templateUrl: './vehicle-card-component.html',
})
export class VehicleCardComponent {
    vehicleId = input.required<string>();
    pkgsList = input.required<Package[]>();
    curentWeight = input.required<number>();

    readonly targetPkg = output<string>();

    onRemovePkg(pkgId: string): void {
      this.targetPkg.emit(pkgId);
    }
}
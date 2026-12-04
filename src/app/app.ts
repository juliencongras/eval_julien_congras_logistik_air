import { Component, inject, signal } from '@angular/core';
import { FleetDispatchService } from './services/fleet-dispatch.service';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('logistik-air');
  readonly injectedDispatchService = inject(FleetDispatchService);

  packagesLeftNumber = this.injectedDispatchService.remainingPkgsLeft;
  totalWeight = this.injectedDispatchService.vicltotalWeight;
  vehiclesList = this.injectedDispatchService.vehicles_sign;
  pkgsList = this.injectedDispatchService.packages_sign
}

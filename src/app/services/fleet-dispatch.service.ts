import { computed, Service } from "@angular/core";
import { Package, Vehicle, packages_list, vehicles_list } from "../models/logistics.model";
import { readonly } from "@angular/forms/signals";

@Service() 
export class FleetDispatchService {

    checkPackages(): void {
        for (const pkg of packages_list) {
            if(pkg.weightKg <= 0 || isNaN(pkg.weightKg)){
                pkg.weightKg = 1;
            }
        }
    }

    assignParcels(): void {
        this.checkPackages();

        for (const vicl of vehicles_list) {
            var totalweight = 0;

            for (const pkg of packages_list) {
                if(vicl.name == pkg.vehicleId){
                    totalweight += pkg.weightKg;
                }
            }

            if(vicl.maxWeight < totalweight){
                //Refuse the operation
                console.log("Too heavy.");
                
            }
        }
    }
}
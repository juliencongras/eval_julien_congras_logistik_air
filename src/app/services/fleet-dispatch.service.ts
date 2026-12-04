import { computed, Service, signal } from "@angular/core";
import { Package, Vehicle, packages_list, vehicles_list } from "../models/logistics.model";
import { readonly } from "@angular/forms/signals";

@Service() 
export class FleetDispatchService {
    readonly packages_sign = signal<Package[]>(packages_list);
    readonly vehicles_sign = signal<Vehicle[]>(vehicles_list);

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
            let totalweight = 0;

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

    readonly remainingPkgsLeft = computed(() =>{
        return this.packages_sign().filter(pkg => !pkg.vehicleId).length; 
    });

    readonly vicltotalWeight = computed(() => {
        this.checkPackages();
        
        const currentPackages = this.packages_sign();
        let totalweight = 0;

        for (const vicl of this.vehicles_sign()) {
            for (const pkg of currentPackages) {
                if(vicl.id == pkg.vehicleId){
                    totalweight += pkg.weightKg;
                    console.log(totalweight);
                }
            }
        }

        return totalweight;
    });
}
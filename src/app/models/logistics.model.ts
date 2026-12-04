export interface Vehicle {
    id: string,
    name: string,
    maxWeight: number
}

export interface Package {
    id: string,
    recipient: string,
    weightKg: number,
    vehicleId: string | null
}

export const vehicles_list: Vehicle[] = [
    {id: 'cb-0', name: 'Cargo-Bike', maxWeight: 150},
    {id: 'van-0', name: 'e-Van', maxWeight: 500}
]

export const packages_list: Package[] = [
    {id: 'pkg-0', recipient: "Client <img src=x onerror=alert('XSS')>", weightKg: 5, vehicleId: 'cb-0'},
    {id: 'pkg-1', recipient: "Jean-François Lemaigre", weightKg: -50, vehicleId: 'van-0'},
    {id: 'pkg-2', recipient: "Bob Dunom", weightKg: 30, vehicleId: 'van-0'},
    {id: 'pkg-3', recipient: "Alice Lacliente", weightKg: 13, vehicleId: 'cb-0'},
]
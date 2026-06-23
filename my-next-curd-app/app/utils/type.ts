export type formCarDataType = {
    id: number;
    carName: string;
    carModel: string;
    carPrice: number;
    carBrand: string;
    carColor: string[];
    carFuel: string;
    carImage?: string;
    carYear?: number;
    carHorsepower?: number;
    carSpeed?: number;
}

export const carBrand = ["TATA", "Maruti Suzuki", "Mahindra", "Kia", "MG Motor", "Toyota", "Hundai"];
export const carColor = ["Black", "White", "Yellow", "Red", "Green", "Custom"];
export const carFuel = ["Petrol", "Diesel", "EV", "CNG", "Hybrid"];

// Premium Unsplash fallback image library mapped by brand
export const brandImages: Record<string, string> = {
    "TATA": "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&auto=format&fit=crop&q=80", // Premium SUV
    "Maruti Suzuki": "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop&q=80", // Sleek modern sedan
    "Mahindra": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop&q=80", // Rugged Thar-like SUV
    "Kia": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop&q=80", // Cyberpunk sportcar
    "MG Motor": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=80", // Luxury sports coupe
    "Toyota": "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop&q=80", // Modern performance car
    "Hundai": "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&auto=format&fit=crop&q=80" // Advanced EV
};

export const defaultCarImage = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80";

export function getCarImage(car: formCarDataType): string {
    if (car.carImage && car.carImage.trim().startsWith("http")) {
        return car.carImage;
    }
    return brandImages[car.carBrand] || defaultCarImage;
}
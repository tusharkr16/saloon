export declare class HourDto {
    day: string;
    time: string;
}
export declare class CreateSalonDto {
    name: string;
    badge?: string;
    tagline?: string;
    rating?: number;
    reviewCount?: number;
    area: string;
    distance?: string;
    address?: string;
    image: string;
    about?: string;
    nextSlot?: string;
    featured?: boolean;
    isActive?: boolean;
    categories?: string[];
    hours?: HourDto[];
    operatorPhone?: string;
}

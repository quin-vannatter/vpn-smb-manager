export interface Link {
    id: string;
    name: string;
    label: string;
    category: string;
    subCategory: string | null;
    locked?: boolean;
    committed?: boolean;
}
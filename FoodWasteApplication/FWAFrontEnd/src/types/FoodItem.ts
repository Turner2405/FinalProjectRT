export interface FoodItem {
    food_id: number;
    product_name: string;
    expiry_date: string;
    category_id: number | null;
    date_added: string;
    status: string;
    date_type: string;
}
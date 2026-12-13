import { API_URL } from "../config/api";

export const getProducts = async () => {
    const response = await fetch(
        `${API_URL}/shop-product/list/`
    );

    if (!response.ok) {
        throw new Error("Failed to load products.");
    }

    return response.json();
};
import apiClient from "../client"


export const restaurantService = {
    getAll: async () => {
        const { data } = await apiClient.get("/Restaurant");
        return data;
    },

    getAllRestaurantItem: async () => {
        const { data } = await apiClient.get('/Restaurant/items');
        return data;
    },

    getRestaurantMenu: async (id: number) => {
        const { data } = await apiClient.get(`Restaurant/${id}/menu?sortbyprice=desc`);
        return data;
    }
}
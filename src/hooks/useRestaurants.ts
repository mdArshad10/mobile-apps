import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { restaurantService } from '../api/services/restaurantService';

// ── Query Keys Factory ──────────────────────────────
export const restaurantKeys = {
    all: ['restaurants'] as const,
    lists: () => [...restaurantKeys.all, 'list'] as const,
    items: () => [...restaurantKeys.all, 'item'] as const,
    list: (filters: string) => [...restaurantKeys.lists(), { filters }] as const,
    details: () => [...restaurantKeys.all, 'detail'] as const,
    detail: (id: number) => [...restaurantKeys.details(), id] as const,
    menu: (id: number) => [...restaurantKeys.detail(id), 'menu'] as const,
};


export const useRestaurants = () => {
    return useQuery({
        queryKey: restaurantKeys.lists(),
        queryFn: () => restaurantService.getAll(),
    });
};

export const useRestaurantItems = () => {
    return useQuery({
        queryKey: restaurantKeys.items(),
        queryFn: () => restaurantService.getAllRestaurantItem(),
    })
}

export const useRestaurantMenu = (id: number) => {
    return useQuery({
        queryKey: restaurantKeys.menu(id),
        queryFn: () => restaurantService.getRestaurantMenu(id),
    })
}



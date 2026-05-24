import { QueryClient, onlineManager } from '@tanstack/react-query';
import NetInfo from '@react-native-community/netinfo';

// Sync React Query's online status with native netinfo
onlineManager.setEventListener((setOnline) => {
    return NetInfo.addEventListener((state) => {
        setOnline(!!state.isConnected);
    });
});

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Mobile: don't refetch aggressively
            staleTime: 1000 * 60 * 5,      // 5 minutes
            gcTime: 1000 * 60 * 10,          // 10 minutes (cacheTime in v4)
            retry: (failureCount, error: any) => {
                // Don't retry auth errors
                if (error?.status === 401 || error?.status === 403) return false;
                // Retry network errors up to 2 times
                if (error?.status === 0 && failureCount < 2) return true;
                return failureCount < 1;
            },
            refetchOnWindowFocus: false,     // N/A on mobile
            refetchOnReconnect: true,        // Refetch when back online
            networkMode: 'offlineFirst',     // Serve cache when offline
        },
        mutations: {
            networkMode: 'offlineFirst',
            retry: false,
        },
    },
});
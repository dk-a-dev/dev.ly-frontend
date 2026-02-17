import { analyticsApi } from './api';

export const analyticsService = {
    getStats: () => analyticsApi.get('/stats'),
    getUrlTimeSeries: () => analyticsApi.get('/stats/urls-series'),
    getUrlStats: (id: number) => analyticsApi.get(`/stats/${id}`),
};

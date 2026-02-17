import api from './api';

export const urlService = {
    getMyUrls: () => api.get('/url/my-urls'),
    shortenUrl: (data: { originalUrl: string; customAlias?: string }) => api.post('/url/shorten', data),
    deleteUrl: (id: number) => api.delete(`/url/${id}`),
};

import { getToken } from '../utils/session.js';

export class ApiClient {
    constructor({ baseUrl = '' } = {}) {
        this.baseUrl = baseUrl;
    }

    async request(path, { method = 'GET', params = {}, body = null } = {}) {
        if (!path.startsWith('/')) {
            path = '/' + path;
        }

        const url = new URL(this.baseUrl + path);

        Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

        const opts = {
            method,
            headers: { 'Content-Type': 'application/json' },
        };

        const token = getToken();
        if (token) {
            opts.headers['Authorization'] = `Bearer ${token}`;
        }

        if (body) {
            opts.body = JSON.stringify(body);
        }

        const res = await fetch(url.toString(), opts);

        // Tratar errores JSON o texto plano
        let data;
        const contentType = res.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            data = await res.json();
        } else {
            data = await res.text();
        }

        if (!res.ok) {
            // Si viene mensaje de error JSON lo toma, si no, el texto plano
            const message =
                data?.error || data?.message || data || `API error ${res.status}`;
            throw new Error(message);
        }

        return data;
    }

    get(path, params) {
        return this.request(path, { method: 'GET', params });
    }
    post(path, body) {
        return this.request(path, { method: 'POST', body });
    }
    put(path, body) {
        return this.request(path, { method: 'PUT', body });
    }
    delete(path) {
        return this.request(path, { method: 'DELETE' });
    }
}

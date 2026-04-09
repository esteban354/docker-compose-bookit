const BASE_URL = '/api';

const api = {
    get: (path) => fetch(BASE_URL + path).then(res => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json();
    }),
    post: (path, body) => fetch(BASE_URL + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    }).then(res => {
        if (!res.ok) return res.json().then(e => { throw new Error(e.message || `Error ${res.status}`) });
        return res.json();
    }),
    patch: (path, body) => fetch(BASE_URL + path, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    }).then(res => {
        if (!res.ok) return res.json().then(e => { throw new Error(e.message || `Error ${res.status}`) });
        return res.json();
    }),
    delete: (path) => fetch(BASE_URL + path, { method: 'DELETE' }).then(res => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
    })
};

export default api;

import { supabase } from '../config/supabaseClient';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function getAuthHeaders() {
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function request(endpoint, options = {}) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...headers,
      ...options.headers
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Error en la petición al servidor');
  }

  return data;
}

export const apiService = {
  getDisenos: () => request('/disenos'),
  createDiseno: (diseno) => request('/disenos', { method: 'POST', body: JSON.stringify(diseno) }),
  updateDiseno: (id, diseno) => request(`/disenos/${id}`, { method: 'PUT', body: JSON.stringify(diseno) }),
  deleteDiseno: (id) => request(`/disenos/${id}`, { method: 'DELETE' }),

  getPedidos: () => request('/pedidos'),
  createPedido: (pedido) => request('/pedidos', { method: 'POST', body: JSON.stringify(pedido) }),
  updatePedido: (id, pedido) => request(`/pedidos/${id}`, { method: 'PUT', body: JSON.stringify(pedido) }),
  deletePedido: (id) => request(`/pedidos/${id}`, { method: 'DELETE' })
};
import { Pedido, CrearPedidoRequest, LoginRequest, LoginResponse } from '../types/index';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5286';

const getHeaders = (): HeadersInit => {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };
    const token = localStorage.getItem('token');
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Error desconocido' }));
        throw new Error(error.message);
    }
    // Si es 204 No Content, no intentar parsear JSON
    if (response.status === 204) return null;
    return response.json();
};

// ===== AUTH =====
export const loginApi = async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return handleResponse(response);
};

// ===== PEDIDOS =====
export const getPedidos = async (): Promise<Pedido[]> => {
    const response = await fetch(`${API_URL}/api/pedidos`, {
        headers: getHeaders(),
    });
    return handleResponse(response);
};

export const getPedido = async (id: number): Promise<Pedido> => {
    const response = await fetch(`${API_URL}/api/pedidos/${id}`, {
        headers: getHeaders(),
    });
    return handleResponse(response);
};

export const crearPedido = async (data: CrearPedidoRequest): Promise<Pedido> => {
    const response = await fetch(`${API_URL}/api/pedidos`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data),
    });
    return handleResponse(response);
};

export const editarPedido = async (id: number, data: CrearPedidoRequest): Promise<Pedido> => {
    const response = await fetch(`${API_URL}/api/pedidos/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(data),
    });
    return handleResponse(response);
};

export const eliminarPedido = async (id: number): Promise<void> => {
    const response = await fetch(`${API_URL}/api/pedidos/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
    });
    await handleResponse(response);
};

export interface Pedido {
    id: number;
    numeroPedido: string;
    cliente: string;
    fecha: string;
    total: number;
    estado: string;
}

export interface CrearPedidoRequest {
    numeroPedido: string;
    cliente: string;
    fecha: string;
    total: number;
    estado: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    expiresIn: number;
}

export interface AuthContextType {
    token: string | null;
    isAuthenticated: boolean;
    login: (token: string) => void;
    logout: () => void;
}

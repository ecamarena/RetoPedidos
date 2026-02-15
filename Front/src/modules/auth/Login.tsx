import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { loginApi } from '../../shared/services/api';
import styles from './Login.module.css';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/pedidos');
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await loginApi({ email, password });
            login(response.token);
            navigate('/pedidos');
        } catch (err: any) {
            setError(err.message || 'Error al iniciar sesión');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles['login-container']}>
            <div className={styles['login-card']}>
                <h1 className={styles['login-title']}>Iniciar Sesión</h1>
                <p className={styles['login-subtitle']}>Ingresa tus credenciales para continuar</p>

                {error && <div className={styles['login-error']}>{error}</div>}

                <form onSubmit={handleSubmit} className={styles['login-form']}>
                    <div className={styles['form-group']}>
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@pedidos.com"
                            required
                        />
                    </div>

                    <div className={styles['form-group']}>
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Ingresando...' : 'Ingresar'}
                    </button>
                </form>

                <p className={styles['login-hint']}>
                    <strong>Demo:</strong> admin@pedidos.com / Admin123!
                </p>
            </div>
        </div>
    );
};

export default Login;

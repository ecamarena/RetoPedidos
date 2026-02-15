import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../modules/auth/AuthContext';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    if (!isAuthenticated || location.pathname === '/login') return null;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles['navbar-brand']}>
                <span className={styles['navbar-title']}>PedidosApp</span>
            </div>

            <div className={styles['navbar-links']}>
                <NavLink
                    to="/pedidos"
                    className={({ isActive }) =>
                        `${styles['nav-link']} ${isActive ? styles.active : ''}`
                    }
                >
                    Pedidos
                </NavLink>
            </div>

            <button className={styles['btn-logout']} onClick={handleLogout}>
                Cerrar Sesión
            </button>
        </nav>
    );
};

export default Navbar;

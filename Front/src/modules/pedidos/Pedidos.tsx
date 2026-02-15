import React, { useEffect, useState } from 'react';
import { Pedido } from '../../shared/types';
import { getPedidos, eliminarPedido } from '../../shared/services/api';
import PedidoModal from './PedidoModal';
import styles from './Pedidos.module.css';

const Pedidos: React.FC = () => {
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);


    const cargarPedidos = async () => {
        try {
            setLoading(true);
            const data = await getPedidos();
            setPedidos(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarPedidos();
    }, []);

    const handleCrear = () => {
        setEditingId(null);
        setModalOpen(true);
    };

    const handleEditar = (id: number) => {
        setEditingId(id);
        setModalOpen(true);
    };

    const handleModalClose = () => {
        setModalOpen(false);
        setEditingId(null);
    };

    const handleModalSaved = () => {
        setModalOpen(false);
        setEditingId(null);
        mostrarToast('¡Pedido guardado correctamente!', 'success');
        cargarPedidos();
    };

    const mostrarToast = (message: string, type: 'success' | 'info' = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };


    const handleEliminar = async (id: number) => {
        if (!window.confirm('¿Estás seguro de eliminar este pedido?')) return;

        try {
            setDeletingId(id);
            await eliminarPedido(id);
            setPedidos(pedidos.filter((p) => p.id !== id));
            mostrarToast('Pedido eliminado correctamente', 'success');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setDeletingId(null);
        }
    };


    const getEstadoClass = (estado: string) => {
        switch (estado.toLowerCase()) {
            case 'completado': return styles['estado-completado'];
            case 'pendiente': return styles['estado-pendiente'];
            case 'enviado': return styles['estado-enviado'];
            case 'cancelado': return styles['estado-cancelado'];
            default: return '';
        }
    };

    if (loading) return <div className={styles.loading}>Cargando pedidos...</div>;

    return (
        <div className={styles['pedidos-container']}>
            <div className={styles['pedidos-header']}>
                <h1>Pedidos</h1>
                <button className="btn btn-primary" onClick={handleCrear}>
                    + Nuevo Pedido
                </button>
            </div>

            {error && <div className={styles['error-message']}>{error}</div>}

            {pedidos.length === 0 ? (
                <div className={styles['empty-state']}>
                    <p>No hay pedidos registrados.</p>
                    <button className="btn btn-primary" onClick={handleCrear}>
                        Crear primer pedido
                    </button>
                </div>
            ) : (
                <div className={styles['table-wrapper']}>
                    <table className={styles['pedidos-table']}>
                        <thead>
                            <tr>
                                <th>N° Pedido</th>
                                <th>Cliente</th>
                                <th>Fecha</th>
                                <th>Total</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pedidos.map((pedido) => (
                                <tr key={pedido.id}>
                                    <td><strong>{pedido.numeroPedido}</strong></td>
                                    <td>{pedido.cliente}</td>
                                    <td>{new Date(pedido.fecha).toLocaleDateString('es-PE')}</td>
                                    <td>
                                        {pedido.total.toLocaleString('es-PE', {
                                            style: 'currency',
                                            currency: 'PEN',
                                        })}
                                    </td>
                                    <td>
                                        <span className={`${styles['estado-badge']} ${getEstadoClass(pedido.estado)}`}>
                                            {pedido.estado}
                                        </span>
                                    </td>
                                    <td className={styles.acciones}>
                                        <button
                                            className={styles['btn-edit']}
                                            onClick={() => handleEditar(pedido.id)}
                                            disabled={deletingId !== null}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className={styles['btn-delete']}
                                            onClick={() => handleEliminar(pedido.id)}
                                            disabled={deletingId !== null}
                                        >
                                            {deletingId === pedido.id ? '...' : 'Eliminar'}
                                        </button>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {modalOpen && (
                <PedidoModal
                    pedidoId={editingId}
                    onClose={handleModalClose}
                    onSaved={handleModalSaved}
                />
            )}

            {toast && (
                <div className={`status-toast ${toast.type}`}>
                    <span>{toast.message}</span>
                </div>
            )}
        </div>

    );
};

export default Pedidos;

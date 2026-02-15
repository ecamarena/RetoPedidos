import React, { useState, useEffect } from 'react';
import { Pedido, CrearPedidoRequest } from '../../shared/types';
import { crearPedido, editarPedido, getPedido } from '../../shared/services/api';
import styles from './PedidoModal.module.css';

interface PedidoModalProps {
    pedidoId: number | null;
    onClose: () => void;
    onSaved: () => void;
}

const PedidoModal: React.FC<PedidoModalProps> = ({ pedidoId, onClose, onSaved }) => {
    const isEditing = pedidoId !== null;
    const [form, setForm] = useState({
        numeroPedido: '',
        cliente: '',
        fecha: new Date().toISOString().split('T')[0],
        total: '',
        estado: 'Pendiente',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(isEditing);

    useEffect(() => {
        if (isEditing) {
            const cargarPedido = async () => {
                try {
                    const pedido = await getPedido(pedidoId);
                    setForm({
                        numeroPedido: pedido.numeroPedido,
                        cliente: pedido.cliente,
                        fecha: pedido.fecha.split('T')[0],
                        total: pedido.total.toString(),
                        estado: pedido.estado,
                    });
                } catch (err: any) {
                    setError(err.message);
                } finally {
                    setLoadingData(false);
                }
            };
            cargarPedido();
        }
    }, [pedidoId, isEditing]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const data: CrearPedidoRequest = {
            numeroPedido: form.numeroPedido,
            cliente: form.cliente,
            fecha: form.fecha,
            total: parseFloat(form.total),
            estado: form.estado,
        };

        try {
            if (isEditing) {
                await editarPedido(pedidoId, data);
            } else {
                await crearPedido(data);
            }
            onSaved();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div className={styles['modal-overlay']} onClick={handleOverlayClick}>
            <div className={styles['modal-content']}>
                <div className={styles['modal-header']}>
                    <h2>{isEditing ? 'Editar Pedido' : 'Crear Pedido'}</h2>
                    <button className={styles['modal-close']} onClick={onClose}>&times;</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className={styles['modal-body']}>
                        {loadingData ? (
                            <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>Cargando...</p>
                        ) : (
                            <>
                                {error && <div className={styles['form-error']}>{error}</div>}

                                <div className={styles['form-group']}>
                                    <label htmlFor="numeroPedido">N° Pedido</label>
                                    <input
                                        id="numeroPedido"
                                        name="numeroPedido"
                                        value={form.numeroPedido}
                                        onChange={handleChange}
                                        placeholder="PED-004"
                                        required
                                    />
                                </div>

                                <div className={styles['form-group']}>
                                    <label htmlFor="cliente">Cliente</label>
                                    <input
                                        id="cliente"
                                        name="cliente"
                                        value={form.cliente}
                                        onChange={handleChange}
                                        placeholder="Nombre del cliente"
                                        required
                                    />
                                </div>

                                <div className={styles['form-row']}>
                                    <div className={styles['form-group']}>
                                        <label htmlFor="fecha">Fecha</label>
                                        <input
                                            id="fecha"
                                            name="fecha"
                                            type="date"
                                            value={form.fecha}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className={styles['form-group']}>
                                        <label htmlFor="total">Total (S/.)</label>
                                        <input
                                            id="total"
                                            name="total"
                                            type="number"
                                            step="0.01"
                                            min="0.01"
                                            value={form.total}
                                            onChange={handleChange}
                                            placeholder="0.00"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles['form-group']}>
                                    <label htmlFor="estado">Estado</label>
                                    <select id="estado" name="estado" value={form.estado} onChange={handleChange}>
                                        <option value="Pendiente">Pendiente</option>
                                        <option value="Enviado">Enviado</option>
                                        <option value="Completado">Completado</option>
                                        <option value="Cancelado">Cancelado</option>
                                    </select>
                                </div>
                            </>
                        )}
                    </div>

                    <div className={styles['modal-footer']}>
                        <button type="button" className={styles['btn-secondary']} onClick={onClose}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={loading || loadingData}>
                            {loading ? 'Guardando...' : isEditing ? 'Guardar Cambios' : 'Crear Pedido'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PedidoModal;

// src/pages/CheckoutPage.jsx
import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaLock, FaArrowLeft, FaShoppingCart, FaCcPaypal, FaMoneyBill, FaCreditCard } from 'react-icons/fa';

import './CheckoutPage.css';

const CheckoutPage = ({ currentUser, setCartItems }) => {
    const navigate = useNavigate();

    const [cartItems, setLocalCartItems] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState('tarjeta');

    // Cargar carrito desde localStorage
    useEffect(() => {
        const saved = localStorage.getItem('cart');
        const loadedItems = saved ? JSON.parse(saved) : [];
        setLocalCartItems(loadedItems);
    }, []);

    // Total del carrito
    const total = useMemo(() => 
        cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0),
        [cartItems]
    );

    // Procesar pago
    const handlePayment = (e) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            alert("El carrito está vacío.");
            return;
        }

        alert(`Procesando pago de $${total.toFixed(2)} mediante ${paymentMethod.toUpperCase()}. ¡Gracias por tu compra!`);

        // Limpiar carrito
        localStorage.removeItem('cart');
        setLocalCartItems([]);
        setCartItems([]);

        navigate('/productos');
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    };

    return (
        <div className="checkout-wrapper">
            <div className="checkout-content">

                <button onClick={() => navigate(-1)} className="checkout-back-btn">
                    <FaArrowLeft /> Volver al Carrito
                </button>

                <h1 className="checkout-title">
                    <FaLock style={{ marginRight: '10px' }} /> Finalizar Compra
                </h1>

                <form className="checkout-layout" onSubmit={handlePayment}>

                    {/* 🔥 SOLO MÉTODOS DE PAGO */}
                    <div className="checkout-form-column">
                        <h2 className="form-heading payment-heading">Método de Pago</h2>
                        <p className="payment-note">El pago se simulará en esta versión demo.</p>

                        {/* Opciones de pago */}
                        <div className="payment-methods">
                            <button
                                type="button"
                                className={paymentMethod === 'tarjeta' ? 'payment-btn active-payment-btn' : 'payment-btn'}
                                onClick={() => setPaymentMethod('tarjeta')}
                            >
                                <FaCreditCard style={{ marginRight: '5px' }} /> Tarjeta
                            </button>

                            <button
                                type="button"
                                className={paymentMethod === 'paypal' ? 'payment-btn active-payment-btn' : 'payment-btn'}
                                onClick={() => setPaymentMethod('paypal')}
                            >
                                <FaCcPaypal style={{ marginRight: '5px' }} /> PayPal
                            </button>

                            <button
                                type="button"
                                className={paymentMethod === 'efectivo' ? 'payment-btn active-payment-btn' : 'payment-btn'}
                                onClick={() => setPaymentMethod('efectivo')}
                            >
                                <FaMoneyBill style={{ marginRight: '5px' }} /> Efectivo
                            </button>
                        </div>

                        {/* Formularios según método */}
                        <div className="payment-form-detail">
                            {paymentMethod === 'tarjeta' && (
                                <div className="payment-form">
                                    <input type="text" placeholder="Número de Tarjeta" maxLength="16" required />
                                    <div className="card-exp-cvc">
                                        <input type="text" placeholder="MM/AA" maxLength="5" required />
                                        <input type="text" placeholder="CVC" maxLength="3" required />
                                    </div>
                                    <input type="text" placeholder="Nombre en la Tarjeta" required />
                                </div>
                            )}

                            {paymentMethod === 'paypal' && (
                                <div className="paypal-info">
                                    <p>Será redirigido a PayPal para completar su pago.</p>
                                    <input type="email" placeholder="Correo de PayPal" required />
                                </div>
                            )}

                            {paymentMethod === 'efectivo' && (
                                <div className="efectivo-info">
                                    <p>Paga en efectivo al recibir tu pedido.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Resumen del pedido */}
                    <div className="checkout-summary-column">
                        <div className="summary-box">
                            <h2 className="summary-heading">Resumen del Pedido</h2>

                            <ul className="summary-item-list">
                                {cartItems.map(item => (
                                    <li key={item.id} className="summary-item">
                                        <span>{item.name}</span>
                                        <span>${item.price.toFixed(2)} x {item.quantity || 1}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="summary-total">
                                <span>Total a Pagar</span>
                                <span className="final-price">${total.toFixed(2)}</span>
                            </div>

                            <button type="submit" className="final-pay-btn">
                                <FaShoppingCart style={{ marginRight: '10px' }} /> Pagar Ahora
                            </button>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default CheckoutPage;

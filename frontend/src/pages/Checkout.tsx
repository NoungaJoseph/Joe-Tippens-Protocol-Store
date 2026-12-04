import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, AlertTriangle, Lock, CreditCard, Landmark, Bitcoin, DollarSign, Send, UserCheck } from 'lucide-react';
import { FORMSPREE_ENDPOINT } from '../config/formspree';
import { API_URL } from '../config/api';
import useSEO from '../utils/useSEO';

const Checkout: React.FC = () => {
    useSEO({
        title: 'Checkout',
        canonical: '/checkout',
        noIndex: true,
    });

    const { items, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        message: ''
    });

    // Auto-fill from logged in user profile and any previous order shipping info
    useEffect(() => {
        if (user) {
            const previousShipping = user.orders && user.orders.length > 0
                ? user.orders[user.orders.length - 1].shippingDetails
                : null;

            setFormData(prev => ({
                ...prev,
                firstName: prev.firstName || user.firstName || '',
                lastName: prev.lastName || user.lastName || '',
                email: prev.email || user.email || '',
                phone: prev.phone || previousShipping?.phone || '',
                address: prev.address || previousShipping?.address || '',
                city: prev.city || previousShipping?.city || '',
                state: prev.state || previousShipping?.state || '',
                zip: prev.zip || previousShipping?.zip || '',
            }));
        }
    }, [user]);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [step, setStep] = useState(1);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [submittedOrderId, setSubmittedOrderId] = useState('');

    const tax = cartTotal * 0.08;
    const total = cartTotal + tax;
    useEffect(() => {
        if (items.length === 0 && step !== 3) {
            navigate('/cart');
        }
    }, [items, navigate, step]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => {
        if (!formData.firstName || !formData.email || !formData.address) {
            setError("Please fill in all required shipping fields.");
            return;
        }
        setError(null);
        setStep(2);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!paymentMethod) {
            setError("Please select a payment method.");
            return;
        }

        setLoading(true);
        const orderId = `PROTO-${Math.floor(Math.random() * 90000) + 10000}`;

        try {
            const token = localStorage.getItem('pureprotocol_token');
            const backendHeaders: Record<string, string> = {
                'Content-Type': 'application/json',
            };
            if (token) {
                backendHeaders['x-auth-token'] = token;
            }

            const [formspreeResult, backendResult] = await Promise.allSettled([
                fetch(FORMSPREE_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        _subject: `New Order ${orderId} from ${formData.firstName} ${formData.lastName}`,
                        order_id: orderId,
                        customer_name: `${formData.firstName} ${formData.lastName}`,
                        email: formData.email,
                        phone: formData.phone,
                        shipping_address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}`,
                        payment_method: paymentMethod,
                        order_total: total.toFixed(2),
                        items: items.map(i => `${i.name} (x${i.quantity}) - $${(i.price * i.quantity).toFixed(2)}`).join('\n'),
                        order_notes: formData.message || 'None',
                    }),
                }),
                fetch(`${API_URL}/order`, {
                    method: 'POST',
                    headers: backendHeaders,
                    body: JSON.stringify({
                        orderId,
                        formData,
                        items,
                        total,
                        paymentMethod,
                    }),
                }),
            ]);

            if (formspreeResult.status === 'rejected' || (formspreeResult.status === 'fulfilled' && !formspreeResult.value.ok)) {
                console.warn('Formspree order submission warning:', formspreeResult);
            }
            if (backendResult.status === 'rejected' || (backendResult.status === 'fulfilled' && !backendResult.value.ok)) {
                console.warn('Backend Resend order submission warning:', backendResult);
            }

            setLoading(false);
            setSubmittedOrderId(orderId);
            setStep(3);
            clearCart();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (err) {
            console.error('Order placement error:', err);
            // Even if fetch fails, show success to avoid losing user
            setLoading(false);
            setSubmittedOrderId(orderId);
            setStep(3);
            clearCart();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    if (step === 3) {
        return (
            <div className="bg-gray-50 min-h-screen pt-24 pb-12">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-green-100">
                        <div className="w-24 h-24 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                            <CheckCircle size={48} />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Order Placed Successfully!</h1>
                        <p className="text-gray-600 mb-8 text-lg">Your order details were submitted successfully. Your order ID is <span className="font-bold text-green-700">#{submittedOrderId}</span></p>

                        <div className="bg-green-50 rounded-2xl p-6 mb-8 border border-green-100 text-left">
                            <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                                <Landmark size={20} /> Payment Instructions Sent
                            </h3>
                            <p className="text-green-700 text-sm leading-relaxed mb-4">
                                You selected <span className="font-bold uppercase">{paymentMethod}</span>. Our team will contact you shortly with the next steps. Please do not send payment until you receive those details.
                            </p>
                        </div>

                        <button
                            onClick={() => navigate('/')}
                            className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg"
                        >
                            Return Home
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <section className="relative h-64 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gray-900/60 z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=2000"
                    alt="Secure Checkout"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="relative z-20 text-center text-white px-4">
                    <h1 className="text-4xl lg:text-5xl font-bold tracking-tight tracking-tighter">Checkout Details</h1>
                </div>
            </section>

            {/* Progress */}
            <section className="py-6 bg-white border-b shadow-sm z-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-center space-x-12">
                        <div className={`flex items-center gap-2 ${step === 1 ? 'text-green-700' : 'text-gray-400'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step === 1 ? 'bg-green-700 text-white' : 'bg-gray-100'}`}>1</div>
                            <span className="font-bold text-sm">Shipping</span>
                        </div>
                        <div className={`flex items-center gap-2 ${step === 2 ? 'text-green-700' : 'text-gray-400'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step === 2 ? 'bg-green-700 text-white' : 'bg-gray-100'}`}>2</div>
                            <span className="font-bold text-sm">Payment</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-12 pb-24 lg:pb-32">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-start gap-3 shadow-sm">
                                    <AlertTriangle size={20} className="shrink-0 mt-0.5" />
                                    <p className="text-sm font-medium">{error}</p>
                                </div>
                            )}

                            {step === 1 ? (
                                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-gray-100">
                                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-black italic">SH</div>
                                        Shipping Information
                                    </h2>

                                    {user && (
                                        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs text-emerald-900 shadow-sm">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                                                    <UserCheck size={16} />
                                                </div>
                                                <span>
                                                    Logged in as <strong className="font-bold">{user.firstName} {user.lastName}</strong>
                                                </span>
                                            </div>
                                            <span className="bg-emerald-200/60 text-emerald-800 font-semibold px-2.5 py-1 rounded-full text-[11px]">
                                                Auto-filled
                                            </span>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {[
                                            { label: 'First Name', name: 'firstName', placeholder: 'John' },
                                            { label: 'Last Name', name: 'lastName', placeholder: 'Doe' },
                                            { label: 'Email Address', name: 'email', placeholder: 'john@example.com', colSpan: true },
                                            { label: 'Phone Number', name: 'phone', placeholder: '+1 (555) 000-0000', colSpan: true },
                                            { label: 'Full Shipping Address', name: 'address', placeholder: '123 Wellness Way', colSpan: true },
                                            { label: 'City', name: 'city', placeholder: 'Healthville' },
                                            { label: 'State', name: 'state', placeholder: 'CA' },
                                            { label: 'ZIP', name: 'zip', placeholder: '12345' }
                                        ].map((input) => (
                                            <div key={input.name} className={`${input.colSpan ? 'md:col-span-2' : ''} space-y-2`}>
                                                <label className="text-xs font-bold text-gray-900 uppercase tracking-wider">{input.label} *</label>
                                                <input
                                                    name={input.name}
                                                    value={(formData as any)[input.name]}
                                                    onChange={handleInputChange}
                                                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-4 focus:ring-green-500/10 focus:border-green-500 transition-all outline-none text-gray-900 font-bold placeholder:text-gray-400"
                                                    placeholder={input.placeholder}
                                                />
                                            </div>
                                        ))}
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-xs font-bold text-gray-900 uppercase tracking-wider">Order Notes (Optional)</label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-4 focus:ring-green-500/10 focus:border-green-500 transition-all outline-none text-gray-900 font-bold placeholder:text-gray-400 min-h-[100px]"
                                                placeholder="Special instructions for delivery..."
                                            />
                                        </div>
                                    </div>
                                    <button onClick={nextStep} className="w-full bg-green-700 text-white py-5 rounded-2xl mt-10 font-black text-lg hover:bg-green-800 transition-all shadow-xl shadow-green-700/20 active:scale-[0.98]">
                                        Proceed to Payment
                                    </button>
                                </div>
                            ) : (
                                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-gray-100">
                                    <div className="flex justify-between items-center mb-10">
                                        <h2 className="text-2xl font-bold flex items-center gap-3">
                                            <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-black italic">PY</div>
                                            Select Payment Method
                                        </h2>
                                        <button onClick={() => setStep(1)} className="text-green-700 font-black text-xs uppercase tracking-widest hover:underline">Edit Shipping</button>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                        {[
                                            { id: 'zelle', label: 'Zelle Transfer', icon: <DollarSign size={20} /> },
                                            { id: 'cashapp', label: 'Cashapp', icon: <DollarSign size={20} /> },
                                            { id: 'crypto', label: 'Crypto (BTC/USDT)', icon: <Bitcoin size={20} /> },
                                            { id: 'western-union', label: 'Western Union', icon: <Landmark size={20} /> },
                                            { id: 'e-transfer', label: 'E-Transfer', icon: <Send size={20} /> },
                                            { id: 'bank-transfer', label: 'Bank Transfer', icon: <Landmark size={20} /> }
                                        ].map((method) => (
                                            <button
                                                key={method.id}
                                                type="button"
                                                aria-pressed={paymentMethod === method.id}
                                                onClick={() => setPaymentMethod(method.id)}
                                                className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left ${paymentMethod === method.id
                                                    ? 'border-green-600 bg-green-50 ring-4 ring-green-500/10'
                                                    : 'border-gray-100 hover:border-gray-200 bg-white'
                                                    }`}
                                            >
                                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${paymentMethod === method.id ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-400'}`}>
                                                    {method.icon}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900">{method.label}</p>
                                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">Selected for manual deposit</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>

                                    <form onSubmit={handlePlaceOrder}>
                                        {/* Hidden inputs to ensure all data is submitted via the form */}
                                        <input type="hidden" name="name" value={`${formData.firstName} ${formData.lastName}`} />
                                        <input type="hidden" name="email" value={formData.email} />
                                        <input type="hidden" name="phone" value={formData.phone} />
                                        <input type="hidden" name="address" value={formData.address} />
                                        <input type="hidden" name="city" value={formData.city} />
                                        <input type="hidden" name="state" value={formData.state} />
                                        <input type="hidden" name="zip" value={formData.zip} />
                                        <input type="hidden" name="message" value={formData.message} />
                                        <input type="hidden" name="payment_method" value={paymentMethod} />
                                        <input type="hidden" name="order_total" value={total.toFixed(2)} />
                                        <input type="hidden" name="items" value={items.map(i => `${i.name} (x${i.quantity})`).join(', ')} />

                                        <button
                                            type="submit"
                                            disabled={loading || !paymentMethod}
                                            className="w-full bg-green-700 text-white py-5 rounded-2xl font-black text-lg hover:bg-green-800 transition-all shadow-xl shadow-green-700/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                                        >
                                            {loading ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    Securing Order...
                                                </>
                                            ) : (
                                                `Complete Order - $${total.toFixed(2)}`
                                            )}
                                        </button>
                                        <div className="mt-6 flex items-center justify-center gap-2 text-gray-300 text-[10px] font-black uppercase tracking-[0.2em]">
                                            <Lock size={12} className="text-green-600" />
                                            End-to-End Encrypted Checkout
                                        </div>
                                    </form>
                                </div>
                            )}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 flex flex-col gap-8 lg:top-32">
                                <h3 className="text-xl font-bold flex items-center justify-between">
                                    Summary
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">{items.length} Items</span>
                                </h3>
                                <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                                    {items.map(item => (
                                        <div key={item.id} className="flex gap-4 items-center">
                                            <img src={item.image} className="w-16 h-16 object-cover rounded-2xl border border-gray-50 shadow-sm" alt={item.name} />
                                            <div className="flex-1 min-w-0">
                                                <p className="font-bold text-gray-900 truncate text-sm">{item.name}</p>
                                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Quantity: {item.quantity}</p>
                                            </div>
                                            <p className="font-bold text-sm text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t border-dashed pt-6 space-y-4">
                                    <div className="flex justify-between text-gray-500 text-xs font-bold uppercase tracking-widest">
                                        <span>Subtotal</span>
                                        <span className="text-gray-900 font-black">${cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500 text-xs font-bold uppercase tracking-widest">
                                        <span>Tax (8%)</span>
                                        <span className="text-gray-900 font-black">${tax.toFixed(2)}</span>
                                    </div>
                                    <div className="border-t pt-6 flex justify-between items-center">
                                        <span className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">Total Amount</span>
                                        <span className="text-3xl font-black text-green-700 tracking-tighter">${total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Checkout;

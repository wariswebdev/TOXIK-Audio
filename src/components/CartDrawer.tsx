/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent } from 'react';
import { X, Plus, Minus, Trash2, ShieldCheck, Truck, CreditCard, Sparkles, AlertCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, color: 'lime' | 'stealth', delta: number) => void;
  onRemoveItem: (productId: string, color: 'lime' | 'stealth') => void;
  onClearCart: () => void;
}

type CheckoutStep = 'review' | 'shipping' | 'payment' | 'success';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<CheckoutStep>('review');
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    email: ''
  });
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '4242 •••• •••• 4242',
    expiry: '10/28',
    cvv: '•••'
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [simulatedOrderNum, setSimulatedOrderNum] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const total = subtotal; // Free hazard shipping

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingForm(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    if (step === 'review') {
      setStep('shipping');
    } else if (step === 'shipping') {
      // Basic validation
      if (!shippingForm.fullName || !shippingForm.address || !shippingForm.email) {
        alert('Please fill out essential shipping coordinates.');
        return;
      }
      setStep('payment');
    } else if (step === 'payment') {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setSimulatedOrderNum(`TXK-${Math.floor(100000 + Math.random() * 900000)}`);
        setStep('success');
      }, 1500);
    }
  };

  const handleResetCheckout = () => {
    onClearCart();
    setStep('review');
    setShippingForm({ fullName: '', address: '', city: '', postalCode: '', email: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end select-none font-sans" id="cart-drawer-container">
      {/* Dark Overlay */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-[#000000]/80 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Cart Panel Panel */}
      <div 
        className="relative w-full max-w-md bg-[#000000] border-l border-[#39FF14] shadow-[0_0_30px_rgba(57,255,20,0.1)] flex flex-col h-full z-10 transition-transform duration-300"
        id="cart-panel"
      >
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 bg-[#39FF14] animate-pulse"></span>
            <span className="font-mono text-sm uppercase text-gray-400">Tactical Cart</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-[#39FF14] transition-colors duration-200 focus:outline-none border border-transparent hover:border-[#39FF14]"
            id="close-cart-drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Row */}
        {cartItems.length > 0 && step !== 'success' && (
          <div className="bg-[#0A0A0A] border-b border-white/10 py-3 px-4 flex items-center justify-between font-mono text-[10px]">
            <div className={`flex items-center space-x-1 ${step === 'review' ? 'text-[#39FF14]' : 'text-gray-500'}`}>
              <span className="font-bold">01. REVIEW</span>
            </div>
            <div className="text-gray-700">➔</div>
            <div className={`flex items-center space-x-1 ${step === 'shipping' ? 'text-[#39FF14]' : 'text-gray-500'}`}>
              <span className="font-bold">02. DESTINATION</span>
            </div>
            <div className="text-gray-700">➔</div>
            <div className={`flex items-center space-x-1 ${step === 'payment' ? 'text-[#39FF14]' : 'text-gray-500'}`}>
              <span className="font-bold">03. DECRYPT</span>
            </div>
          </div>
        )}

        {/* Dynamic Panel Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {cartItems.length === 0 && step !== 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 font-mono">
              <AlertCircle className="w-12 h-12 text-gray-600 stroke-1" />
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase">Cart containment is empty</p>
                <p className="text-xs text-gray-500 mt-1 uppercase">Load Venom-X parameters to initiate outbreak</p>
              </div>
              <button 
                onClick={onClose}
                className="border border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14] hover:text-black transition-colors duration-200 uppercase text-xs py-2 px-6 font-bold tracking-widest mt-4"
              >
                Scan Catalog
              </button>
            </div>
          ) : (
            <>
              {/* STEP 1: Review Items */}
              {step === 'review' && (
                <div className="space-y-6" id="cart-step-review">
                  <div className="divide-y divide-white/10">
                    {cartItems.map((item, idx) => (
                      <div key={`${item.product.id}-${item.selectedColor}-${idx}`} className="py-4 flex gap-4">
                        <div className="w-16 h-16 bg-[#0A0A0A] border border-white/10 p-1 flex-shrink-0">
                          <img
                            src={item.product.images[item.selectedColor][0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-300"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="text-sm font-semibold text-white tracking-tight uppercase truncate">
                                {item.product.name}
                              </h4>
                              <p className="text-[10px] font-mono text-[#39FF14] mt-1 flex items-center space-x-1">
                                <span className={`inline-block w-2 h-2 rounded-full ${
                                  item.selectedColor === 'lime' ? 'bg-[#39FF14]' : 'bg-gray-600'
                                }`}></span>
                                <span className="uppercase">{item.selectedColor === 'lime' ? 'Lime/Obsidian' : 'Stealth Black'}</span>
                              </p>
                            </div>
                            <span className="font-mono text-sm text-white font-bold">
                              ${item.product.price}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-white/10 bg-[#0A0A0A]">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, -1)}
                                className="p-1 hover:text-[#39FF14] text-gray-400 transition-colors focus:outline-none"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2 font-mono text-xs text-white text-center min-w-[20px]">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, 1)}
                                className="p-1 hover:text-[#39FF14] text-gray-400 transition-colors focus:outline-none"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Remove button */}
                            <button
                              onClick={() => onRemoveItem(item.product.id, item.selectedColor)}
                              className="text-gray-500 hover:text-red-500 p-1 transition-colors duration-150 focus:outline-none"
                              title="Delete Item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#0A0A0A] p-4 border border-white/10 font-mono text-xs space-y-2.5 text-gray-400">
                    <div className="flex justify-between">
                      <span>OUTBREAK LOGISTIC TYPE</span>
                      <span className="text-[#39FF14]">STANDARD PRIORITY</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CONTAINMENT INSURANCE</span>
                      <span className="text-[#39FF14]">INCLUDED</span>
                    </div>
                    <div className="flex justify-between text-white font-bold pt-2 border-t border-white/10">
                      <span>SECURE SUB-TOTAL</span>
                      <span className="text-[#39FF14]">${subtotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Shipping Details Form */}
              {step === 'shipping' && (
                <div className="space-y-5" id="cart-step-shipping">
                  <div className="flex items-center space-x-2 text-white font-mono text-xs pb-2 border-b border-white/10">
                    <Truck className="w-4 h-4 text-[#39FF14]" />
                    <span>02. OUTBREAK SECURE DESTINATION</span>
                  </div>

                  <div className="space-y-4 font-mono text-xs">
                    <div>
                      <label className="block text-gray-400 uppercase mb-1.5 font-bold">RECIPIENT FULL NAME</label>
                      <input
                        type="text"
                        name="fullName"
                        value={shippingForm.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. MORDECAI NOISE"
                        className="w-full bg-[#000000] border border-[#39FF14] p-3 text-white focus:outline-none focus:shadow-[0_0_10px_rgba(57,255,20,0.3)] hover:border-[#39FF14] transition-all uppercase placeholder-gray-700"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 uppercase mb-1.5 font-bold">DIGITAL COMMS / EMAIL</label>
                      <input
                        type="email"
                        name="email"
                        value={shippingForm.email}
                        onChange={handleInputChange}
                        placeholder="SECTOR-9@TOXIKAUDIO.COM"
                        className="w-full bg-[#000000] border border-[#39FF14] p-3 text-white focus:outline-none focus:shadow-[0_0_10px_rgba(57,255,20,0.3)] hover:border-[#39FF14] transition-all uppercase placeholder-gray-700"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 uppercase mb-1.5 font-bold">DROP ADDRESS</label>
                      <input
                        type="text"
                        name="address"
                        value={shippingForm.address}
                        onChange={handleInputChange}
                        placeholder="STEALTH SECTOR WAREHOUSE 88"
                        className="w-full bg-[#000000] border border-[#39FF14] p-3 text-white focus:outline-none focus:shadow-[0_0_10px_rgba(57,255,20,0.3)] hover:border-[#39FF14] transition-all uppercase placeholder-gray-700"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-400 uppercase mb-1.5 font-bold">SECTOR CITY</label>
                        <input
                          type="text"
                          name="city"
                          value={shippingForm.city}
                          onChange={handleInputChange}
                          placeholder="NEON SEOUL"
                          className="w-full bg-[#000000] border border-[#39FF14] p-3 text-white focus:outline-none focus:shadow-[0_0_10px_rgba(57,255,20,0.3)] hover:border-[#39FF14] transition-all uppercase placeholder-gray-700"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 uppercase mb-1.5 font-bold">ZIP SIGNATURE</label>
                        <input
                          type="text"
                          name="postalCode"
                          value={shippingForm.postalCode}
                          onChange={handleInputChange}
                          placeholder="44-23-XS"
                          className="w-full bg-[#000000] border border-[#39FF14] p-3 text-white focus:outline-none focus:shadow-[0_0_10px_rgba(57,255,20,0.3)] hover:border-[#39FF14] transition-all uppercase placeholder-gray-700"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#0A0A0A] p-4 border border-white/10 font-mono text-[10px] space-y-2 text-gray-400">
                    <p className="text-[#39FF14] font-bold">⚠️ TOXIK DISPATCH WARNING</p>
                    <p>CONTAINMENT PACKETS FLOW EXCLUSIVELY UNDER SECURITY PROTOCOLS. MAKE SURE THE DESTINATION ENVELOPE IS SHIELDED.</p>
                  </div>
                </div>
              )}

              {/* STEP 3: Payment Encryption */}
              {step === 'payment' && (
                <div className="space-y-5" id="cart-step-payment">
                  <div className="flex items-center space-x-2 text-white font-mono text-xs pb-2 border-b border-white/10">
                    <CreditCard className="w-4 h-4 text-[#39FF14]" />
                    <span>03. ROUTE COMPLIANT TRANSACTION</span>
                  </div>

                  <div className="space-y-4 font-mono text-xs">
                    <div className="bg-[#0A0A0A] p-4 border border-[#39FF14] relative overflow-hidden flex flex-col justify-between aspect-video select-none">
                      <div className="flex justify-between items-start">
                        <span className="text-gray-500 font-bold tracking-widest text-[10px]">TOXIK SECURE LAB CARD</span>
                        <ShieldCheck className="w-6 h-6 text-[#39FF14]" />
                      </div>
                      
                      <div className="my-3 text-lg text-white font-bold tracking-widest">
                        {paymentForm.cardNumber}
                      </div>

                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-[8px] text-gray-500 uppercase">OPERATOR</p>
                          <p className="text-[10px] text-[#39FF14] font-bold uppercase truncate max-w-[150px]">{shippingForm.fullName || 'SECTOR USER'}</p>
                        </div>
                        <div className="flex space-x-4">
                          <div>
                            <p className="text-[8px] text-gray-500 uppercase">EXPIRES</p>
                            <p className="text-[10px] text-white">{paymentForm.expiry}</p>
                          </div>
                          <div>
                            <p className="text-[8px] text-gray-500 uppercase">CVV</p>
                            <p className="text-[10px] text-white">{paymentForm.cvv}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-400 uppercase mb-1.5 font-bold">CYBERNETIC BILLING ADDRESS</label>
                      <p className="text-[11px] text-[#39FF14] bg-[#0A0A0A] border border-white/10 p-3 uppercase">
                        {shippingForm.address}, {shippingForm.city} ({shippingForm.postalCode})
                      </p>
                    </div>

                    <div className="bg-[#0A0A0A] p-4 border border-white/10 space-y-2">
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>SUBSCRIBED VALUE</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>HAZARDOUS TRANSIT</span>
                        <span className="text-[#39FF14]">FREE</span>
                      </div>
                      <div className="flex justify-between text-sm text-white font-bold pt-1.5 border-t border-white/10">
                        <span>CHARGE VALUE</span>
                        <span className="text-[#39FF14]">${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Success Manifest */}
              {step === 'success' && (
                <div className="h-full flex flex-col items-center justify-center p-4 text-center space-y-6 font-mono" id="cart-step-success">
                  <div className="relative">
                    <div className="w-16 h-16 border-2 border-[#39FF14] rounded-full flex items-center justify-center animate-pulse-glow bg-[#39FF14]/10">
                      <Sparkles className="w-8 h-8 text-[#39FF14]" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-tight">System Outbreak Complete</h3>
                    <p className="text-xs text-[#39FF14] mt-1.5 font-bold">TRANSACTION CERTIFIED & LOCKED</p>
                  </div>

                  <div className="w-full bg-[#0A0A0A] border border-[#39FF14]/50 p-4 text-left text-xs space-y-3 font-mono">
                    <div className="flex justify-between">
                      <span className="text-gray-500">MANIFEST ID</span>
                      <span className="text-white font-bold">{simulatedOrderNum}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">CO-SIGNER</span>
                      <span className="text-white uppercase">{shippingForm.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">DIGITAL DEPOSIT</span>
                      <span className="text-[#39FF14] font-bold">${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">DISPATCH TYPE</span>
                      <span className="text-[#39FF14] uppercase">BIOLOGICAL PRIORITY</span>
                    </div>
                    <div className="pt-2 border-t border-white/10 text-[10px] text-gray-400">
                      An entry certificate with flash manual records has been routed to electronic address: <span className="text-[#39FF14]">{shippingForm.email}</span>. Packets leave Sector-8 within 12 hours.
                    </div>
                  </div>

                  <button
                    onClick={handleResetCheckout}
                    className="w-full bg-[#39FF14] text-black hover:bg-[#2fff00] transition-colors duration-200 uppercase font-black py-4 px-6 text-xs tracking-widest"
                    id="finish-checkout-btn"
                  >
                    CLOSE OUTBREAK
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer actions for step router */}
        {cartItems.length > 0 && step !== 'success' && (
          <div className="p-4 md:p-6 border-t border-white/10 bg-[#0A0A0A] space-y-3 select-none">
            {step === 'review' && (
              <button
                onClick={handleNextStep}
                className="w-full bg-[#39FF14] text-black hover:bg-white hover:text-black transition-all duration-200 uppercase font-black py-4 px-6 text-xs tracking-widest flex items-center justify-center space-x-2"
                id="cart-next-btn-1"
              >
                <span>PROCEED TO HOSTING COORDS</span>
                <span>➔</span>
              </button>
            )}

            {step === 'shipping' && (
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setStep('review')}
                  className="bg-[#1A1A1A] text-gray-400 hover:text-[#39FF14] border border-white/10 uppercase text-[10px] font-bold py-4"
                  id="shipping-back"
                >
                  ◄ Back
                </button>
                <button
                  onClick={handleNextStep}
                  className="col-span-2 bg-[#39FF14] text-black hover:bg-white transition-all uppercase font-black py-4 text-xs tracking-widest"
                  id="shipping-next"
                >
                  SECURE ROUTE ➔
                </button>
              </div>
            )}

            {step === 'payment' && (
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setStep('shipping')}
                  className="bg-[#1A1A1A] text-gray-400 hover:text-[#39FF14] border border-white/10 uppercase text-[10px] font-bold py-4"
                  id="payment-back"
                >
                  ◄ Back
                </button>
                <button
                  onClick={handleNextStep}
                  disabled={isProcessing}
                  className={`col-span-2 bg-[#39FF14] text-black hover:bg-white transition-all uppercase font-black py-4 text-xs tracking-widest flex items-center justify-center space-x-2 ${
                    isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  id="payment-next"
                >
                  {isProcessing ? (
                    <span className="flex items-center space-x-1">
                      <span className="inline-block w-2.5 h-2.5 bg-black animate-ping"></span>
                      <span>ENCRYPTING...</span>
                    </span>
                  ) : (
                    <span>CONFIRM OUTBREAK CHARGE ➔</span>
                  )}
                </button>
              </div>
            )}

            <p className="text-center text-[9px] font-mono text-gray-600 uppercase tracking-widest mt-2">
              🔒 256-BIT HAZE ENCRYPTION ROUTER IN USE
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

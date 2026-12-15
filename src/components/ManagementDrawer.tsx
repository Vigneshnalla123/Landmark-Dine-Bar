import React, { useCallback, useEffect, useState } from 'react';
import { Lock, Plus, Trash2, X } from 'lucide-react';
import type { DietaryType, EnquiryStatus, MenuCourse, MenuCuisine, MenuDish, ReservationEnquiry } from '../types.ts';

interface ManagementDrawerProps {
  open: boolean;
  onClose: () => void;
  dishes: MenuDish[];
  onMenuUpdated: () => void;
}

export const ManagementDrawer: React.FC<ManagementDrawerProps> = ({
  open,
  onClose,
  dishes,
  onMenuUpdated,
}) => {
  const [pin, setPin] = useState('');
  const [verifiedPin, setVerifiedPin] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'menu' | 'enquiries'>('menu');

  const [enquiries, setEnquiries] = useState<ReservationEnquiry[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  // Add dish form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<MenuCourse>('Starters');
  const [cuisine, setCuisine] = useState<MenuCuisine>('Indian Cuisine');
  const [dietary, setDietary] = useState<DietaryType>('Vegetarian');
  const [priceInput, setPriceInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [editingPriceVal, setEditingPriceVal] = useState<string>('');

  const fetchEnquiries = useCallback(async (authPin: string) => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch('/api/reservations', {
        headers: { 'x-manager-pin': authPin },
      });
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data.enquiries || []);
      }
    } finally {
      setLoadingEnquiries(false);
    }
  }, []);

  useEffect(() => {
    if (open && verifiedPin && activeTab === 'enquiries') {
      void fetchEnquiries(verifiedPin);
    }
  }, [open, verifiedPin, activeTab, fetchEnquiries]);

  if (!open) return null;

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await fetch('/api/manager/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pin.trim() }),
      });
      if (!res.ok) {
        setAuthError('Incorrect passcode. Default demo passcode is 2026.');
        return;
      }
      setVerifiedPin(pin.trim());
    } catch {
      setAuthError('Unable to verify passcode.');
    }
  };

  const handleAddDish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifiedPin) return;
    setActionMsg(null);
    setSaving(true);
    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-manager-pin': verifiedPin,
        },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          course,
          cuisine,
          dietary,
          price: priceInput.trim() === '' ? null : Number(priceInput),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionMsg(data.error || 'Could not add dish.');
        return;
      }
      setName('');
      setDescription('');
      setPriceInput('');
      setActionMsg(`Added "${data.item.name}" to the live menu.`);
      onMenuUpdated();
    } finally {
      setSaving(false);
    }
  };

  const handleSavePrice = async (dishId: string) => {
    if (!verifiedPin) return;
    const pricePayload = editingPriceVal.trim() === '' ? null : Number(editingPriceVal);
    const res = await fetch(`/api/menu/${dishId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-manager-pin': verifiedPin,
      },
      body: JSON.stringify({ price: pricePayload }),
    });
    if (res.ok) {
      setEditingPriceId(null);
      setActionMsg('Price updated on live menu.');
      onMenuUpdated();
    }
  };

  const handleToggleAvailability = async (dish: MenuDish) => {
    if (!verifiedPin) return;
    const res = await fetch(`/api/menu/${dish.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-manager-pin': verifiedPin,
      },
      body: JSON.stringify({ available: !dish.available }),
    });
    if (res.ok) {
      onMenuUpdated();
    }
  };

  const handleDeleteDish = async (dishId: string) => {
    if (!verifiedPin) return;
    const res = await fetch(`/api/menu/${dishId}`, {
      method: 'DELETE',
      headers: { 'x-manager-pin': verifiedPin },
    });
    if (res.ok) {
      setActionMsg('Dish removed from menu.');
      onMenuUpdated();
    }
  };

  const handleUpdateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    if (!verifiedPin) return;
    const res = await fetch(`/api/reservations/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-manager-pin': verifiedPin,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      void fetchEnquiries(verifiedPin);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Landmark Management Portal"
      className="fixed inset-0 z-50 bg-[#101010]/80 backdrop-blur-sm flex justify-end"
    >
      <div className="w-full max-w-2xl bg-[#141312] border-l border-[#C6A66A]/25 h-full flex flex-col">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#C6A66A]">
              Hospitality Operations
            </p>
            <h2 className="font-serif text-2xl text-[#F5F0E7]">
              Menu &amp; Enquiry Management
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close management drawer"
            className="w-11 h-11 inline-flex items-center justify-center border border-white/15 text-[#F5F0E7] hover:border-[#C6A66A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!verifiedPin ? (
            <form onSubmit={handleUnlock} className="max-w-sm mx-auto mt-10 space-y-5">
              <div className="flex items-center gap-3 text-[#C6A66A]">
                <Lock className="w-5 h-5" />
                <span className="text-xs uppercase tracking-[0.16em]">Staff Verification</span>
              </div>
              <p className="text-sm text-[#A5A5A5]">
                Enter the management passcode to add dishes, update menu prices, or review pending table enquiries. (Passcode: <span className="text-[#F5F0E7] font-mono">2026</span>)
              </p>
              {authError && (
                <p className="text-xs text-[#e5989b] bg-[#4A101C]/50 p-3 border border-[#C6A66A]/30">
                  {authError}
                </p>
              )}
              <div>
                <label
                  htmlFor="mgr-pin"
                  className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-2"
                >
                  Passcode
                </label>
                <input
                  id="mgr-pin"
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter passcode"
                  className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-2.5 text-sm text-[#F5F0E7]"
                />
              </div>
              <button
                type="submit"
                className="w-full min-h-[44px] bg-[#C6A66A] text-[#101010] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                Unlock Portal
              </button>
            </form>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('menu')}
                  className={`min-h-[40px] px-4 py-2 text-xs uppercase tracking-[0.14em] border cursor-pointer ${
                    activeTab === 'menu'
                      ? 'bg-[#C6A66A] text-[#101010] border-[#C6A66A] font-semibold'
                      : 'bg-[#181716] text-[#F5F0E7] border-white/10'
                  }`}
                >
                  Menu Dishes ({dishes.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('enquiries')}
                  className={`min-h-[40px] px-4 py-2 text-xs uppercase tracking-[0.14em] border cursor-pointer ${
                    activeTab === 'enquiries'
                      ? 'bg-[#C6A66A] text-[#101010] border-[#C6A66A] font-semibold'
                      : 'bg-[#181716] text-[#F5F0E7] border-white/10'
                  }`}
                >
                  Table Enquiries
                </button>
              </div>

              {actionMsg && (
                <div className="p-3 border border-[#C6A66A]/45 bg-[#101010] text-xs text-[#C6A66A]">
                  {actionMsg}
                </div>
              )}

              {activeTab === 'menu' ? (
                <div className="space-y-8">
                  {/* Add Dish Form */}
                  <form
                    onSubmit={handleAddDish}
                    className="p-5 bg-[#181716] border border-white/10 space-y-4"
                  >
                    <h3 className="font-serif text-xl text-[#F5F0E7]">
                      Add New Menu Dish
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Dish name"
                        className="min-h-[42px] bg-[#101010] border border-white/15 px-3 py-2 text-sm text-[#F5F0E7]"
                      />
                      <input
                        type="number"
                        min="0"
                        value={priceInput}
                        onChange={(e) => setPriceInput(e.target.value)}
                        placeholder="Price in ₹ (optional)"
                        className="min-h-[42px] bg-[#101010] border border-white/15 px-3 py-2 text-sm text-[#F5F0E7] tabular-nums"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <select
                        value={course}
                        onChange={(e) => setCourse(e.target.value as MenuCourse)}
                        className="min-h-[42px] bg-[#101010] border border-white/15 px-3 py-2 text-xs text-[#F5F0E7]"
                      >
                        <option value="Starters">Starters</option>
                        <option value="Main Course">Main Course</option>
                        <option value="Desserts">Desserts</option>
                        <option value="Beverages">Beverages</option>
                      </select>
                      <select
                        value={cuisine}
                        onChange={(e) => setCuisine(e.target.value as MenuCuisine)}
                        className="min-h-[42px] bg-[#101010] border border-white/15 px-3 py-2 text-xs text-[#F5F0E7]"
                      >
                        <option value="Indian Cuisine">Indian Cuisine</option>
                        <option value="Chinese Cuisine">Chinese Cuisine</option>
                        <option value="Continental & Bar">Continental &amp; Bar</option>
                      </select>
                      <select
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value as DietaryType)}
                        className="min-h-[42px] bg-[#101010] border border-white/15 px-3 py-2 text-xs text-[#F5F0E7]"
                      >
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Non-Vegetarian">Non-Vegetarian</option>
                      </select>
                    </div>
                    <textarea
                      rows={2}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Short dish description..."
                      className="w-full bg-[#101010] border border-white/15 px-3 py-2 text-sm text-[#F5F0E7]"
                    />
                    <button
                      type="submit"
                      disabled={saving}
                      className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 bg-[#C6A66A] text-[#101010] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{saving ? 'Adding...' : 'Add Dish to Menu'}</span>
                    </button>
                  </form>

                  {/* Existing Dishes Quick Price & Visibility Editor */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-xl text-[#F5F0E7]">
                      Update Existing Dishes &amp; Prices
                    </h3>
                    <div className="divide-y divide-white/10 border border-white/10 bg-[#181716]">
                      {dishes.map((dish) => (
                        <div
                          key={dish.id}
                          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-sm text-[#F5F0E7] truncate">
                              {dish.name}
                            </p>
                            <p className="text-xs text-[#A5A5A5]">
                              {dish.course} &middot; {dish.cuisine} &middot; {dish.dietary}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {editingPriceId === dish.id ? (
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="number"
                                  min="0"
                                  value={editingPriceVal}
                                  onChange={(e) => setEditingPriceVal(e.target.value)}
                                  placeholder="₹"
                                  className="w-20 min-h-[36px] bg-[#101010] border border-[#C6A66A] px-2 text-xs text-[#F5F0E7] tabular-nums"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleSavePrice(dish.id)}
                                  className="min-h-[36px] px-2.5 bg-[#C6A66A] text-[#101010] text-xs font-semibold cursor-pointer"
                                >
                                  Save
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingPriceId(dish.id);
                                  setEditingPriceVal(dish.price !== null ? String(dish.price) : '');
                                }}
                                className="min-h-[36px] px-3 border border-white/15 text-xs text-[#C6A66A] hover:border-[#C6A66A] tabular-nums cursor-pointer"
                              >
                                {dish.price !== null ? `₹${dish.price}` : 'Set Price'}
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => handleToggleAvailability(dish)}
                              className={`min-h-[36px] px-2.5 border text-xs cursor-pointer ${
                                dish.available
                                  ? 'border-white/15 text-[#F5F0E7]'
                                  : 'border-[#4A101C] bg-[#4A101C]/40 text-[#e5989b]'
                              }`}
                            >
                              {dish.available ? 'Visible' : 'Hidden'}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteDish(dish.id)}
                              aria-label={`Remove ${dish.name}`}
                              className="w-9 h-9 inline-flex items-center justify-center border border-white/10 text-[#A5A5A5] hover:text-[#e5989b] hover:border-[#4A101C] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-[#F5F0E7]">
                      Submitted Table Enquiries
                    </h3>
                    <button
                      type="button"
                      onClick={() => verifiedPin && fetchEnquiries(verifiedPin)}
                      className="text-xs uppercase tracking-[0.14em] text-[#C6A66A] cursor-pointer"
                    >
                      Refresh
                    </button>
                  </div>

                  {loadingEnquiries ? (
                    <p className="text-sm text-[#A5A5A5]">Loading enquiries...</p>
                  ) : enquiries.length === 0 ? (
                    <p className="text-sm text-[#A5A5A5] p-6 border border-white/10 bg-[#181716]">
                      No table reservation enquiries have been submitted yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {enquiries.map((enq) => (
                        <div
                          key={enq.id}
                          className="p-4 bg-[#181716] border border-white/10 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-xs font-mono text-[#C6A66A]">
                                {enq.referenceCode}
                              </p>
                              <p className="font-serif text-xl text-[#F5F0E7]">
                                {enq.customerName}
                              </p>
                              <p className="text-xs text-[#A5A5A5] tabular-nums">
                                {enq.phone} {enq.email ? `· ${enq.email}` : ''}
                              </p>
                            </div>
                            <span className="text-xs uppercase tracking-[0.12em] text-[#C6A66A]">
                              {enq.status.replace(/_/g, ' ')}
                            </span>
                          </div>

                          <p className="text-xs text-[#F5F0E7]/85 tabular-nums">
                            {enq.date} &middot; {enq.preferredTime} &middot; {enq.guests} Guests
                          </p>
                          {enq.specialRequests && (
                            <p className="text-xs text-[#A5A5A5] italic">
                              &ldquo;{enq.specialRequests}&rdquo;
                            </p>
                          )}

                          <div className="flex flex-wrap gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleUpdateEnquiryStatus(enq.id, 'confirmed_by_staff')}
                              className="min-h-[36px] px-3 py-1.5 bg-[#C6A66A] text-[#101010] text-xs font-semibold cursor-pointer"
                            >
                              Mark Confirmed
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateEnquiryStatus(enq.id, 'declined')}
                              className="min-h-[36px] px-3 py-1.5 border border-white/20 text-xs text-[#F5F0E7] cursor-pointer"
                            >
                              Mark Declined
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

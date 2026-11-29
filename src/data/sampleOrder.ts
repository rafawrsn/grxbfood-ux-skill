import type { SampleOrder } from '@/types';

/**
 * Prototype assumption (documented per INTERACTION-SPEC 3.3):
 * Requests are allowed while the order is in the "Preparing" stage and
 * within 15 minutes of placement. This is a sample demo rule, NOT a
 * real GrabFood policy.
 */
export const SAMPLE_ORDER: SampleOrder = {
  id: 'GF-88213',
  restaurant: 'Kopi Nusantara',
  restaurantAddress: 'Jl. Sudirman No. 12, Central Jakarta',
  status: 'preparing',
  placedAt: new Date(Date.now() - 8 * 60 * 1000),
  items: [
    { name: 'Iced Coffee Latte', qty: 1 },
    { name: 'Nasi Goreng Spesial', qty: 1 },
    { name: 'Es Teh Manis', qty: 2 },
  ],
  subtotal: 'Rp 74.000',
  deliveryFee: 'Rp 13.000',
  total: 'Rp 87.000',
  deliveryAddress: 'Jl. Melati No. 5, Kebayoran Baru, South Jakarta',
  eligibleWindowMinutes: 15,
};

export const EXAMPLE_REQUEST = 'Please make the iced coffee with less ice.';

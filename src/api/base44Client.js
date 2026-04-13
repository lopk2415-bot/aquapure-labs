import { products, reviews, orders } from '@/data/base44Seed';

const store = {
  Product: [...products],
  Review: [...reviews],
  Order: [...orders],
};

function sortRecords(records, sortKey = '-created_date') {
  const desc = sortKey?.startsWith('-');
  const key = desc ? sortKey.slice(1) : sortKey;
  const sorted = [...records].sort((a, b) => {
    const av = a?.[key] ?? '';
    const bv = b?.[key] ?? '';
    if (av === bv) return 0;
    return av > bv ? 1 : -1;
  });
  return desc ? sorted.reverse() : sorted;
}

function matches(record, query = {}) {
  return Object.entries(query).every(([key, value]) => String(record?.[key]) === String(value));
}

function entityApi(entityName) {
  return {
    async list(sortKey = '-created_date', limit = 50) {
      return sortRecords(store[entityName] || [], sortKey).slice(0, limit);
    },
    async filter(query = {}, sortKey = '-created_date', limit = 50) {
      const filtered = (store[entityName] || []).filter((record) => matches(record, query));
      return sortRecords(filtered, sortKey).slice(0, limit);
    },
  };
}

export const base44 = {
  entities: {
    Product: entityApi('Product'),
    Review: entityApi('Review'),
    Order: entityApi('Order'),
  },
};

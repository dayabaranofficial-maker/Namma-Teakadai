/* ============================================================
   db.js — IndexedDB data layer for the Bakery POS app
   No frameworks, no backend. Everything lives on this device.
   ============================================================ */

const DB_NAME = "bakery_pos_db";
const DB_VERSION = 1;

const STORE = {
  PRODUCTS: "products",
  CATEGORIES: "categories",
  SALES: "sales",
  SETTINGS: "settings"
};

let _db = null;

/** Open (and if needed create) the database. Returns a Promise<IDBDatabase>. */
function openDB() {
  return new Promise((resolve, reject) => {
    if (_db) return resolve(_db);

    const req = indexedDB.open(DB_NAME, DB_VERSION);

    req.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains(STORE.PRODUCTS)) {
        const p = db.createObjectStore(STORE.PRODUCTS, { keyPath: "id" });
        p.createIndex("category", "category", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE.CATEGORIES)) {
        db.createObjectStore(STORE.CATEGORIES, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORE.SALES)) {
        const s = db.createObjectStore(STORE.SALES, { keyPath: "id" });
        s.createIndex("date", "dateKey", { unique: false });
        s.createIndex("status", "status", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE.SETTINGS)) {
        db.createObjectStore(STORE.SETTINGS, { keyPath: "key" });
      }
    };

    req.onsuccess = (event) => {
      _db = event.target.result;
      resolve(_db);
    };

    req.onerror = (event) => {
      reject(event.target.error);
    };
  });
}

function tx(storeName, mode = "readonly") {
  return openDB().then((db) => db.transaction(storeName, mode).objectStore(storeName));
}

/* ---------- generic helpers ---------- */

function idbRequest(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getAll(storeName) {
  const store = await tx(storeName, "readonly");
  return idbRequest(store.getAll());
}

async function getOne(storeName, key) {
  const store = await tx(storeName, "readonly");
  return idbRequest(store.get(key));
}

async function putOne(storeName, value) {
  const store = await tx(storeName, "readwrite");
  return idbRequest(store.put(value));
}

async function deleteOne(storeName, key) {
  const store = await tx(storeName, "readwrite");
  return idbRequest(store.delete(key));
}

async function clearStore(storeName) {
  const store = await tx(storeName, "readwrite");
  return idbRequest(store.clear());
}

/* ---------- id generator ---------- */

function newId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

/* ============================================================
   Public DB API used by app.js
   ============================================================ */

const DB = {
  STORE,
  newId,

  /* ---- Products ---- */
  async getProducts() {
    return getAll(STORE.PRODUCTS);
  },
  async getProduct(id) {
    return getOne(STORE.PRODUCTS, id);
  },
  async saveProduct(product) {
    return putOne(STORE.PRODUCTS, product);
  },
  async deleteProduct(id) {
    return deleteOne(STORE.PRODUCTS, id);
  },

  /* ---- Categories ---- */
  async getCategories() {
    return getAll(STORE.CATEGORIES);
  },
  async saveCategory(cat) {
    return putOne(STORE.CATEGORIES, cat);
  },
  async deleteCategory(id) {
    return deleteOne(STORE.CATEGORIES, id);
  },

  /* ---- Sales ---- */
  async getSales() {
    return getAll(STORE.SALES);
  },
  async getSale(id) {
    return getOne(STORE.SALES, id);
  },
  async saveSale(sale) {
    return putOne(STORE.SALES, sale);
  },

  /* ---- Settings ---- */
  async getSetting(key, fallback = null) {
    const row = await getOne(STORE.SETTINGS, key);
    return row ? row.value : fallback;
  },
  async setSetting(key, value) {
    return putOne(STORE.SETTINGS, { key, value });
  },
  async getAllSettings() {
    return getAll(STORE.SETTINGS);
  },

  /* ---- Export everything ---- */
  async exportAll() {
    const [products, categories, sales, settings] = await Promise.all([
      getAll(STORE.PRODUCTS),
      getAll(STORE.CATEGORIES),
      getAll(STORE.SALES),
      getAll(STORE.SETTINGS)
    ]);
    return {
      __app: "bakery_pos_backup",
      __version: DB_VERSION,
      exportedAt: new Date().toISOString(),
      data: { products, categories, sales, settings }
    };
  },

  /* ---- Import everything (replaces matching records by id/key) ---- */
  async importAll(backup) {
    if (!backup || backup.__app !== "bakery_pos_backup" || !backup.data) {
      throw new Error("INVALID_BACKUP");
    }
    const { products = [], categories = [], sales = [], settings = [] } = backup.data;

    await clearStore(STORE.PRODUCTS);
    await clearStore(STORE.CATEGORIES);
    await clearStore(STORE.SALES);
    await clearStore(STORE.SETTINGS);

    for (const p of products) await putOne(STORE.PRODUCTS, p);
    for (const c of categories) await putOne(STORE.CATEGORIES, c);
    for (const s of sales) await putOne(STORE.SALES, s);
    for (const st of settings) await putOne(STORE.SETTINGS, st);

    return {
      products: products.length,
      categories: categories.length,
      sales: sales.length,
      settings: settings.length
    };
  },

  /* ---- Erase everything (keeps DB structure) ---- */
  async eraseAll() {
    await clearStore(STORE.PRODUCTS);
    await clearStore(STORE.CATEGORIES);
    await clearStore(STORE.SALES);
    // settings intentionally kept (bakery name, QR, currency, threshold)
  }
};

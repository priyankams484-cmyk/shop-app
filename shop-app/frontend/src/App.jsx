import React, { useEffect, useState } from 'react';

const API = '/products';

const emptyForm = { name: '', price: '', description: '', category: 'General', stock: '' };

export default function App() {
  const [products, setProducts]   = useState([]);
  const [form, setForm]           = useState(emptyForm);
  const [editId, setEditId]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [success, setSuccess]     = useState('');

  // ── Fetch all products ───────────────────────────────────────
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res  = await fetch(API);
      const data = await res.json();
      setProducts(data);
    } catch {
      setError('Could not reach the backend. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  // ── Flash helpers ────────────────────────────────────────────
  const flash = (msg, isError = false) => {
    if (isError) setError(msg); else setSuccess(msg);
    setTimeout(() => { setError(''); setSuccess(''); }, 3000);
  };

  // ── Submit (add or update) ───────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const url    = editId ? `${API}/${editId}` : API;
    const method = editId ? 'PUT' : 'POST';
    const body   = { ...form, price: Number(form.price), stock: Number(form.stock) };

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      flash(editId ? 'Product updated ✓' : 'Product added ✓');
      setForm(emptyForm);
      setEditId(null);
      fetchProducts();
    } catch (err) {
      flash(err.message, true);
    }
  };

  // ── Delete ───────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      flash('Product deleted');
      fetchProducts();
    } catch (err) {
      flash(err.message, true);
    }
  };

  // ── Begin edit ───────────────────────────────────────────────
  const startEdit = (p) => {
    setEditId(p._id);
    setForm({ name: p.name, price: p.price, description: p.description, category: p.category, stock: p.stock });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => { setEditId(null); setForm(emptyForm); };

  // ── Render ───────────────────────────────────────────────────
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <span style={styles.logo}>🛍 ShopAPI</span>
        <span style={styles.subtitle}>Express · MongoDB · React</span>
      </header>

      {/* Flash messages */}
      {error   && <div style={{ ...styles.flash, background: '#fef2f2', color: '#b91c1c', border: '1px solid #fca5a5' }}>{error}</div>}
      {success && <div style={{ ...styles.flash, background: '#f0fdf4', color: '#15803d', border: '1px solid #86efac' }}>{success}</div>}

      <div style={styles.layout}>
        {/* ── Form ── */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>{editId ? '✏️ Edit Product' : '➕ Add Product'}</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            {[
              { label: 'Name *',        key: 'name',        type: 'text',   placeholder: 'e.g. Wireless Mouse' },
              { label: 'Price (₹) *',   key: 'price',       type: 'number', placeholder: '0.00' },
              { label: 'Description',   key: 'description', type: 'text',   placeholder: 'Short description' },
              { label: 'Category',      key: 'category',    type: 'text',   placeholder: 'Electronics, Kitchen…' },
              { label: 'Stock',         key: 'stock',       type: 'number', placeholder: '0' },
            ].map(({ label, key, type, placeholder }) => (
              <label key={key} style={styles.label}>
                {label}
                <input
                  type={type}
                  placeholder={placeholder}
                  value={form[key]}
                  min={type === 'number' ? 0 : undefined}
                  step={key === 'price' ? '0.01' : undefined}
                  required={label.endsWith('*')}
                  onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  style={styles.input}
                />
              </label>
            ))}
            <div style={styles.btnRow}>
              <button type="submit" style={styles.btnPrimary}>
                {editId ? 'Update' : 'Add Product'}
              </button>
              {editId && <button type="button" onClick={cancelEdit} style={styles.btnSecondary}>Cancel</button>}
            </div>
          </form>
        </section>

        {/* ── Product list ── */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>📦 Products ({products.length})</h2>
          {loading && <p style={{ color: '#6b7280' }}>Loading…</p>}
          {!loading && products.length === 0 && <p style={{ color: '#6b7280' }}>No products yet. Add one!</p>}
          <div style={styles.list}>
            {products.map(p => (
              <div key={p._id} style={styles.productCard}>
                <div style={styles.productTop}>
                  <div>
                    <div style={styles.productName}>{p.name}</div>
                    <div style={styles.productMeta}>{p.category} · Stock: {p.stock}</div>
                    {p.description && <div style={styles.productDesc}>{p.description}</div>}
                  </div>
                  <div style={styles.price}>₹{Number(p.price).toFixed(2)}</div>
                </div>
                <div style={styles.productActions}>
                  <button onClick={() => startEdit(p)}      style={styles.btnEdit}>Edit</button>
                  <button onClick={() => handleDelete(p._id)} style={styles.btnDelete}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: "'Poppins', sans-serif",
    paddingBottom: '2rem',
    color: '#fff',
  },

  header: {
    padding: '1.5rem 2rem',
    display: 'flex',
    alignItems: 'center',
    backdropFilter: 'blur(12px)',
    background: 'rgba(255,255,255,0.1)',
    borderBottom: '1px solid rgba(255,255,255,0.15)',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },

  logo: {
    fontSize: '1.8rem',
    fontWeight: 800,
    color: '#fff',
  },

  subtitle: {
    marginLeft: 'auto',
    color: '#e0e7ff',
    fontSize: '0.9rem',
  },

  flash: {
    margin: '1rem 2rem',
    padding: '1rem',
    borderRadius: '14px',
    fontWeight: 600,
    backdropFilter: 'blur(10px)',
  },

  layout: {
    display: 'grid',
    gridTemplateColumns: '350px 1fr',
    gap: '1.5rem',
    padding: '2rem',
    alignItems: 'start',
  },

  card: {
  background: 'rgba(20,20,40,0.55)',
  backdropFilter: 'blur(18px)',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: '24px',
  padding: '1.5rem',
  boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
  },

  cardTitle: {
    marginBottom: '1rem',
    fontSize: '1.2rem',
    fontWeight: 700,
    color: '#fff',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },

  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    fontWeight: 600,
    color: '#f8fafc',
  },

  input: {
    padding: '0.8rem 1rem',
    borderRadius: '12px',
    border: 'none',
    outline: 'none',
    background: 'rgba(255,255,255,0.18)',
    color: '#fff',
    fontSize: '0.95rem',
  },

  btnRow: {
    display: 'flex',
    gap: '0.75rem',
    marginTop: '0.5rem',
  },

  btnPrimary: {
    flex: 1,
    padding: '0.9rem',
    border: 'none',
    borderRadius: '14px',
    background: 'linear-gradient(135deg,#ff9966,#ff5e62)',
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: '1rem',
    transition: '0.3s',
  },

  btnSecondary: {
    padding: '0.9rem 1rem',
    border: 'none',
    borderRadius: '14px',
    background: 'rgba(255,255,255,0.2)',
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
  },

  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))',
    gap: '1rem',
  },

  productCard: {
  background: 'rgba(15,23,42,0.85)',
  borderRadius: '20px',
  padding: '1rem',
  border: '1px solid rgba(255,255,255,0.1)',
  transition: '0.3s',
},
  productTop: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '1rem',
  },

  productName: {
  fontWeight: 800,
  fontSize: '1.15rem',
  color: '#ffffff',
  lineHeight: '1.4',
},

  productMeta: {
  fontSize: '0.82rem',
  color: '#cbd5e1',
  marginTop: '4px',
},

  productDesc: {
  marginTop: '8px',
  fontSize: '0.88rem',
  color: '#f8fafc',
  lineHeight: '1.5',
},
  price: {
  fontWeight: 900,
  fontSize: '1.25rem',
  color: '#facc15',
  whiteSpace: 'nowrap',
},

  productActions: {
    display: 'flex',
    gap: '0.6rem',
    marginTop: '1rem',
  },

  btnEdit: {
    flex: 1,
    padding: '0.55rem',
    border: 'none',
    borderRadius: '10px',
    background: 'linear-gradient(135deg,#36d1dc,#5b86e5)',
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
  },

  btnDelete: {
    flex: 1,
    padding: '0.55rem',
    border: 'none',
    borderRadius: '10px',
    background: 'linear-gradient(135deg,#ff416c,#ff4b2b)',
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
  },
};
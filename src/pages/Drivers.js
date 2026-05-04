import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API = 'https://zyryde-backend-production.up.railway.app';

const styles = {
  app: { display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', Arial, sans-serif", background: '#f1f5f9' },
  sidebar: { width: '200px', minWidth: '200px', background: '#0D1B3E', display: 'flex', flexDirection: 'column' },
  sidebarLogo: { padding: '20px 16px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '10px' },
  logoIcon: { width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #4DA6FF 0%, #1a5aba 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', color: 'white', fontSize: '18px' },
  logoText: { fontSize: '14px', fontWeight: '800', color: 'white', letterSpacing: '1px' },
  logoSub: { fontSize: '9px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px', marginTop: '1px' },
  navSection: { padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' },
  navSectionTitle: { fontSize: '9px', fontWeight: '700', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '1.5px', padding: '0 16px 8px' },
  navItem: { display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 16px', fontSize: '12px', fontWeight: '500', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', borderLeft: '2px solid transparent' },
  navItemActive: { display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 16px', fontSize: '12px', fontWeight: '600', color: 'white', cursor: 'pointer', borderLeft: '2px solid #4DA6FF', background: 'rgba(77,166,255,0.1)' },
  main: { flex: 1, display: 'flex', flexDirection: 'column' },
  topbar: { background: 'white', borderBottom: '1px solid #e2e8f0', padding: '0 24px', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  topbarTitle: { fontSize: '14px', fontWeight: '700', color: '#1e293b' },
  topbarRight: { display: 'flex', alignItems: 'center', gap: '12px' },
  avatar: { width: '28px', height: '28px', borderRadius: '50%', background: '#0D1B3E', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700' },
  content: { padding: '24px', flex: 1 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' },
  statCard: { background: 'white', borderRadius: '10px', padding: '16px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', borderTop: '3px solid #e2e8f0' },
  statLabel: { fontSize: '11px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' },
  statValue: { fontSize: '28px', fontWeight: '800', color: '#1e293b', marginTop: '6px' },
  card: { background: 'white', borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden' },
  cardHeader: { padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: '13px', fontWeight: '700', color: '#1e293b' },
  addBtn: { background: '#1a5aba', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' },
  cancelBtn: { background: '#f1f5f9', color: '#64748b', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' },
  formArea: { padding: '20px', borderBottom: '1px solid #f1f5f9', background: '#f8fafc' },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', maxWidth: '560px' },
  formField: { display: 'flex', flexDirection: 'column', gap: '4px' },
  formLabel: { fontSize: '11px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.3px' },
  formInput: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '13px', fontFamily: 'inherit', outline: 'none', background: 'white' },
  saveBtn: { marginTop: '14px', background: '#1a5aba', color: 'white', border: 'none', padding: '9px 22px', borderRadius: '6px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '10px 20px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', background: '#f8fafc', borderBottom: '1px solid #f1f5f9' },
  td: { padding: '14px 20px', fontSize: '13px', color: '#1e293b', borderBottom: '1px solid #f8fafc' },
  badgeActive: { background: '#dcfce7', color: '#15803d', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700' },
  badgeInactive: { background: '#fee2e2', color: '#dc2626', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700' },
  deleteBtn: { background: '#fee2e2', color: '#dc2626', border: 'none', padding: '5px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', cursor: 'pointer' },
};

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', licenseNumber: '', vehiclePlate: '' });
  const [saving, setSaving] = useState(false);
  const [activeNav, setActiveNav] = useState('Drivers');
  const navigate = useNavigate();

  const fetchDrivers = () => {
    axios.get(`${API}/api/drivers`)
      .then(res => { setDrivers(res.data.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  };

  useEffect(() => { fetchDrivers(); }, []);

  const handleAdd = () => {
    setSaving(true);
    axios.post(`${API}/api/drivers`, form)
      .then(() => {
        fetchDrivers();
        setShowForm(false);
        setForm({ name: '', phone: '', licenseNumber: '', vehiclePlate: '' });
        setSaving(false);
      })
      .catch(err => { console.error(err); setSaving(false); });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this driver?')) {
      axios.delete(`${API}/api/drivers/${id}`)
        .then(() => fetchDrivers())
        .catch(err => console.error(err));
    }
  };

  const handleNav = (label) => {
    setActiveNav(label);
    if (label === 'Rent Tracker') navigate('/rent-tracker');
    if (label === 'Drivers') navigate('/');
  };

  const navItems = [
    { section: 'Main', items: [{ icon: '📊', label: 'Dashboard' }, { icon: '👤', label: 'Drivers' }, { icon: '🚗', label: 'Fleet' }, { icon: '💰', label: 'Rent Tracker' }] },
    { section: 'Operations', items: [{ icon: '🔧', label: 'Maintenance' }, { icon: '📋', label: 'Reports' }] },
    { section: 'System', items: [{ icon: '⚙️', label: 'Settings' }, { icon: '🔒', label: 'Logout' }] },
  ];

  return (
    <div style={styles.app}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
          <div style={styles.logoIcon}>Z</div>
          <div>
            <div style={styles.logoText}>ZYRYDE</div>
            <div style={styles.logoSub}>ADMIN PANEL</div>
          </div>
        </div>
        {navItems.map(section => (
          <div key={section.section} style={styles.navSection}>
            <div style={styles.navSectionTitle}>{section.section}</div>
            {section.items.map(item => (
              <div key={item.label} style={activeNav === item.label ? styles.navItemActive : styles.navItem} onClick={() => handleNav(item.label)}>
                <span>{item.icon}</span> {item.label}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div style={styles.main}>
        <div style={styles.topbar}>
          <div style={styles.topbarTitle}>Fleet Management — Terminal 1</div>
          <div style={styles.topbarRight}>
            <span style={{ fontSize: '11px', color: '#64748b' }}>Amit Rawal</span>
            <div style={styles.avatar}>AR</div>
          </div>
        </div>

        <div style={styles.content}>
          <div style={styles.statsGrid}>
            <div style={{ ...styles.statCard, borderTopColor: '#1a5aba' }}>
              <div style={styles.statLabel}>Total Drivers</div>
              <div style={{ ...styles.statValue, color: '#1a5aba' }}>{drivers.length}</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#15803d' }}>
              <div style={styles.statLabel}>Active Drivers</div>
              <div style={{ ...styles.statValue, color: '#15803d' }}>{drivers.filter(d => d.isActive).length}</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#F5A623' }}>
              <div style={styles.statLabel}>Total Weekly Rent</div>
              <div style={{ ...styles.statValue, color: '#F5A623' }}>₹{drivers.reduce((s, d) => s + d.weeklyRent, 0)}</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#dc2626' }}>
              <div style={styles.statLabel}>Total Due</div>
              <div style={{ ...styles.statValue, color: '#dc2626' }}>₹{drivers.reduce((s, d) => s + d.totalDue, 0)}</div>
            </div>
          </div>

          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={styles.cardTitle}>👤 All Drivers</div>
              <button style={showForm ? styles.cancelBtn : styles.addBtn} onClick={() => setShowForm(!showForm)}>
                {showForm ? '✕ Cancel' : '+ Add Driver'}
              </button>
            </div>

            {showForm && (
              <div style={styles.formArea}>
                <div style={styles.formGrid}>
                  <div style={styles.formField}>
                    <label style={styles.formLabel}>Full Name</label>
                    <input style={styles.formInput} placeholder="Driver full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div style={styles.formField}>
                    <label style={styles.formLabel}>Phone</label>
                    <input style={styles.formInput} placeholder="10 digit number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div style={styles.formField}>
                    <label style={styles.formLabel}>License Number</label>
                    <input style={styles.formInput} placeholder="MH04-2020-XXXX" value={form.licenseNumber} onChange={e => setForm({ ...form, licenseNumber: e.target.value })} />
                  </div>
                  <div style={styles.formField}>
                    <label style={styles.formLabel}>Vehicle Plate</label>
                    <input style={styles.formInput} placeholder="MH 58 B XXXX" value={form.vehiclePlate} onChange={e => setForm({ ...form, vehiclePlate: e.target.value })} />
                  </div>
                </div>
                <button style={styles.saveBtn} onClick={handleAdd} disabled={saving}>
                  {saving ? 'Saving...' : 'Save Driver'}
                </button>
              </div>
            )}

            {loading ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#64748b', fontSize: '13px' }}>Loading drivers...</div>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Phone</th>
                    <th style={styles.th}>Vehicle</th>
                    <th style={styles.th}>License</th>
                    <th style={styles.th}>Weekly Rent</th>
                    <th style={styles.th}>Total Due</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {drivers.map((driver, i) => (
                    <tr key={driver._id} style={{ background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                      <td style={{ ...styles.td, fontWeight: '600' }}>{driver.name}</td>
                      <td style={styles.td}>{driver.phone}</td>
                      <td style={{ ...styles.td, fontFamily: 'monospace', fontWeight: '600', color: '#1a5aba' }}>{driver.vehiclePlate}</td>
                      <td style={{ ...styles.td, color: '#64748b', fontSize: '12px' }}>{driver.licenseNumber}</td>
                      <td style={styles.td}>₹{driver.weeklyRent}</td>
                      <td style={{ ...styles.td, color: driver.totalDue > 0 ? '#dc2626' : '#1e293b', fontWeight: driver.totalDue > 0 ? '700' : '400' }}>₹{driver.totalDue}</td>
                      <td style={styles.td}>
                        <span style={driver.isActive ? styles.badgeActive : styles.badgeInactive}>
                          {driver.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <button style={styles.deleteBtn} onClick={() => handleDelete(driver._id)}>
                          🗑 Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Drivers;
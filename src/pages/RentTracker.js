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
  card: { background: 'white', borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden', marginBottom: '20px' },
  cardHeader: { padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: '13px', fontWeight: '700', color: '#1e293b' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '10px 20px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', background: '#f8fafc', borderBottom: '1px solid #f1f5f9' },
  td: { padding: '14px 20px', fontSize: '13px', color: '#1e293b', borderBottom: '1px solid #f8fafc' },
  badgeActive: { background: '#dcfce7', color: '#15803d', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700' },
  badgeDue: { background: '#fee2e2', color: '#dc2626', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700' },
  input: { padding: '7px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '13px', fontFamily: 'inherit', outline: 'none', width: '90px', textAlign: 'center' },
  collectBtn: { background: '#15803d', color: 'white', border: 'none', padding: '6px 14px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', cursor: 'pointer' },
};

function RentTracker() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rentInputs, setRentInputs] = useState({});
  const [activeNav, setActiveNav] = useState('Rent Tracker');
  const navigate = useNavigate();

  const fetchDrivers = () => {
    axios.get(`${API}/api/drivers`)
      .then(res => { setDrivers(res.data.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  };

  useEffect(() => { fetchDrivers(); }, []);

  const handleCollect = (driver) => {
    const amount = parseInt(rentInputs[driver._id] || 0);
    if (!amount || amount <= 0) return alert('Please enter a valid amount!');
    const newDue = Math.max(0, driver.totalDue - amount);
    axios.put(`${API}/api/drivers/${driver._id}`, { totalDue: newDue })
      .then(() => { fetchDrivers(); setRentInputs(prev => ({ ...prev, [driver._id]: '' })); })
      .catch(err => console.error(err));
  };

  const handleSetWeeklyRent = (driver) => {
    const amount = parseInt(rentInputs[`rent_${driver._id}`] || 0);
    if (!amount || amount <= 0) return alert('Please enter a valid weekly rent!');
    axios.put(`${API}/api/drivers/${driver._id}`, { weeklyRent: amount })
      .then(() => { fetchDrivers(); setRentInputs(prev => ({ ...prev, [`rent_${driver._id}`]: '' })); })
      .catch(err => console.error(err));
  };

  const handleAddDue = (driver) => {
    const newDue = driver.totalDue + driver.weeklyRent;
    axios.put(`${API}/api/drivers/${driver._id}`, { totalDue: newDue })
      .then(() => fetchDrivers())
      .catch(err => console.error(err));
  };

  const handleNav = (label) => {
    setActiveNav(label);
    if (label === 'Drivers') navigate('/drivers');
    if (label === 'Rent Tracker') navigate('/rent-tracker');
    if (label === 'Logout') {
      localStorage.removeItem('zyryde_user');
      navigate('/login');
    }
  };

  const totalDue = drivers.reduce((s, d) => s + d.totalDue, 0);
  const totalWeeklyRent = drivers.reduce((s, d) => s + d.weeklyRent, 0);
  const user = JSON.parse(localStorage.getItem('zyryde_user') || '{}');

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
          <div style={styles.topbarTitle}>Rent Tracker — Weekly Collection</div>
          <div style={styles.topbarRight}>
            <span style={{ fontSize: '11px', color: '#64748b' }}>{user.name || 'Amit Rawal'}</span>
            <div style={styles.avatar}>{user.initials || 'AR'}</div>
          </div>
        </div>

        <div style={styles.content}>
          <div style={styles.statsGrid}>
            <div style={{ ...styles.statCard, borderTopColor: '#1a5aba' }}>
              <div style={styles.statLabel}>Total Drivers</div>
              <div style={{ ...styles.statValue, color: '#1a5aba' }}>{drivers.length}</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#F5A623' }}>
              <div style={styles.statLabel}>Weekly Rent Expected</div>
              <div style={{ ...styles.statValue, color: '#F5A623' }}>₹{totalWeeklyRent}</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#dc2626' }}>
              <div style={styles.statLabel}>Total Due</div>
              <div style={{ ...styles.statValue, color: '#dc2626' }}>₹{totalDue}</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#15803d' }}>
              <div style={styles.statLabel}>Drivers Cleared</div>
              <div style={{ ...styles.statValue, color: '#15803d' }}>{drivers.filter(d => d.totalDue === 0).length}</div>
            </div>
          </div>

          <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button onClick={() => { if (window.confirm("Add this week's rent to all drivers due?")) drivers.forEach(d => handleAddDue(d)); }}
              style={{ background: '#F5A623', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer' }}>
              ➕ Add This Week's Rent to All
            </button>
            <span style={{ fontSize: '12px', color: '#64748b' }}>Adds each driver's weekly rent to their total due</span>
          </div>

          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={styles.cardTitle}>💰 Weekly Rent Collection</div>
            </div>
            {loading ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading...</div>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Driver</th>
                    <th style={styles.th}>Vehicle</th>
                    <th style={styles.th}>Weekly Rent</th>
                    <th style={styles.th}>Set Weekly Rent</th>
                    <th style={styles.th}>Total Due</th>
                    <th style={styles.th}>Collect Payment</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {drivers.map((driver, i) => (
                    <tr key={driver._id} style={{ background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                      <td style={{ ...styles.td, fontWeight: '600' }}>{driver.name}</td>
                      <td style={{ ...styles.td, fontFamily: 'monospace', color: '#1a5aba', fontWeight: '600' }}>{driver.vehiclePlate}</td>
                      <td style={{ ...styles.td, fontWeight: '700', color: '#F5A623' }}>₹{driver.weeklyRent}</td>
                      <td style={styles.td}>
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <input style={styles.input} type="number" placeholder="₹ amount"
                            value={rentInputs[`rent_${driver._id}`] || ''}
                            onChange={e => setRentInputs(prev => ({ ...prev, [`rent_${driver._id}`]: e.target.value }))} />
                          <button style={{ ...styles.collectBtn, background: '#1a5aba' }} onClick={() => handleSetWeeklyRent(driver)}>Set</button>
                        </div>
                      </td>
                      <td style={{ ...styles.td, fontWeight: '700', color: driver.totalDue > 0 ? '#dc2626' : '#15803d' }}>₹{driver.totalDue}</td>
                      <td style={styles.td}>
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <input style={styles.input} type="number" placeholder="₹ paid"
                            value={rentInputs[driver._id] || ''}
                            onChange={e => setRentInputs(prev => ({ ...prev, [driver._id]: e.target.value }))} />
                          <button style={styles.collectBtn} onClick={() => handleCollect(driver)}>Collect</button>
                        </div>
                      </td>
                      <td style={styles.td}>
                        <span style={driver.totalDue === 0 ? styles.badgeActive : styles.badgeDue}>
                          {driver.totalDue === 0 ? '✅ Cleared' : '⚠️ Due'}
                        </span>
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

export default RentTracker;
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
  sidebarBottom: { marginTop: 'auto', padding: '16px', borderTop: '1px solid rgba(255,255,255,0.08)' },
  userChip: { display: 'flex', alignItems: 'center', gap: '10px' },
  userAvatar: { width: '32px', height: '32px', borderRadius: '50%', background: '#1a5aba', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700' },
  userName: { fontSize: '12px', fontWeight: '600', color: 'white' },
  userRole: { fontSize: '10px', color: 'rgba(255,255,255,0.4)' },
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
  td: { padding: '12px 20px', fontSize: '13px', color: '#1e293b', borderBottom: '1px solid #f8fafc' },
  input: { padding: '7px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '13px', fontFamily: 'inherit', outline: 'none', width: '90px', textAlign: 'center' },
  collectBtn: { background: '#15803d', color: 'white', border: 'none', padding: '6px 14px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', cursor: 'pointer' },
  badgePaid: { background: '#dcfce7', color: '#15803d', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700' },
  badgePending: { background: '#fee2e2', color: '#dc2626', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700' },
};

function RentTracker() {
  const [drivers, setDrivers] = useState([]);
  const [rentLogs, setRentLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rentInputs, setRentInputs] = useState({});
  const [activeNav, setActiveNav] = useState('Rent Tracker');
  const [activeTab, setActiveTab] = useState('weekly');
  const [logForm, setLogForm] = useState({ driver: '', date: new Date().toISOString().split('T')[0], amount: '', status: 'paid', note: '' });
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('zyryde_user') || '{}');

  const fetchDrivers = () => {
    axios.get(`${API}/api/drivers`)
      .then(res => { setDrivers(res.data.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  };

  const fetchRentLogs = () => {
    axios.get(`${API}/api/rentlogs`)
      .then(res => setRentLogs(res.data.data))
      .catch(err => console.error(err));
  };

  useEffect(() => { fetchDrivers(); fetchRentLogs(); }, []);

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

  const handleAddLog = () => {
    if (!logForm.driver || !logForm.amount) return alert('Please fill all fields!');
    axios.post(`${API}/api/rentlogs`, logForm)
      .then(() => { fetchRentLogs(); setLogForm({ driver: '', date: new Date().toISOString().split('T')[0], amount: '', status: 'paid', note: '' }); })
      .catch(err => console.error(err));
  };

  const handleDeleteLog = (id) => {
    if (window.confirm('Delete this log entry?')) {
      axios.delete(`${API}/api/rentlogs/${id}`)
        .then(() => fetchRentLogs())
        .catch(err => console.error(err));
    }
  };

  const handleNav = (label) => {
    setActiveNav(label);
    if (label === 'Dashboard') navigate('/dashboard');
    if (label === 'Drivers') navigate('/drivers');
    if (label === 'Rent Tracker') navigate('/rent-tracker');
    if (label === 'Logout') { localStorage.removeItem('zyryde_user'); navigate('/login'); }
  };

  const totalDue = drivers.reduce((s, d) => s + d.totalDue, 0);
  const totalWeeklyRent = drivers.reduce((s, d) => s + d.weeklyRent, 0);
  const totalCollected = rentLogs.filter(l => l.status === 'paid').reduce((s, l) => s + l.amount, 0);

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
        <div style={styles.sidebarBottom}>
          <div style={styles.userChip}>
            <div style={styles.userAvatar}>{user.initials || 'AR'}</div>
            <div>
              <div style={styles.userName}>{user.name || 'Amit Rawal'}</div>
              <div style={styles.userRole}>Admin</div>
            </div>
          </div>
        </div>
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
          {/* Stats */}
          <div style={styles.statsGrid}>
            <div style={{ ...styles.statCard, borderTopColor: '#1a5aba' }}>
              <div style={styles.statLabel}>Total Drivers</div>
              <div style={{ ...styles.statValue, color: '#1a5aba' }}>{drivers.length}</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#F5A623' }}>
              <div style={styles.statLabel}>Weekly Rent Expected</div>
              <div style={{ ...styles.statValue, color: '#F5A623' }}>₹{totalWeeklyRent.toLocaleString()}</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#15803d' }}>
              <div style={styles.statLabel}>Total Collected</div>
              <div style={{ ...styles.statValue, color: '#15803d' }}>₹{totalCollected.toLocaleString()}</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#dc2626' }}>
              <div style={styles.statLabel}>Total Due</div>
              <div style={{ ...styles.statValue, color: '#dc2626' }}>₹{totalDue.toLocaleString()}</div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            {['weekly', 'daily-log'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '8px 20px', borderRadius: '6px', border: 'none', fontSize: '12px', fontWeight: '700', cursor: 'pointer', background: activeTab === tab ? '#0D1B3E' : 'white', color: activeTab === tab ? 'white' : '#64748b', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                {tab === 'weekly' ? '📅 Weekly Collection' : '📋 Daily Rent Log'}
              </button>
            ))}
          </div>

          {/* Weekly Tab */}
          {activeTab === 'weekly' && (
            <>
              <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button onClick={() => { if (window.confirm("Add this week's rent to all drivers?")) drivers.forEach(d => handleAddDue(d)); }}
                  style={{ background: '#F5A623', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer' }}>
                  ➕ Add This Week's Rent to All
                </button>
                <span style={{ fontSize: '12px', color: '#64748b' }}>Adds each driver's weekly rent to their total due</span>
              </div>

              <div style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardTitle}>💰 Weekly Rent Collection</div>
                </div>
                {loading ? <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading...</div> : (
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
                          <td style={{ ...styles.td, fontWeight: '600' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: ['#1a5aba', '#15803d', '#ea580c', '#7c3aed'][i % 4], color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '700' }}>
                                {driver.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                              </div>
                              {driver.name}
                            </div>
                          </td>
                          <td style={{ ...styles.td, fontFamily: 'monospace', color: '#1a5aba', fontWeight: '600' }}>{driver.vehiclePlate}</td>
                          <td style={{ ...styles.td, fontWeight: '700', color: '#F5A623' }}>₹{driver.weeklyRent}</td>
                          <td style={styles.td}>
                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                              <input style={styles.input} type="number" placeholder="₹ amount" value={rentInputs[`rent_${driver._id}`] || ''} onChange={e => setRentInputs(prev => ({ ...prev, [`rent_${driver._id}`]: e.target.value }))} />
                              <button style={{ ...styles.collectBtn, background: '#1a5aba' }} onClick={() => handleSetWeeklyRent(driver)}>Set</button>
                            </div>
                          </td>
                          <td style={{ ...styles.td, fontWeight: '700', color: driver.totalDue > 0 ? '#dc2626' : '#15803d' }}>₹{driver.totalDue}</td>
                          <td style={styles.td}>
                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                              <input style={styles.input} type="number" placeholder="₹ paid" value={rentInputs[driver._id] || ''} onChange={e => setRentInputs(prev => ({ ...prev, [driver._id]: e.target.value }))} />
                              <button style={styles.collectBtn} onClick={() => handleCollect(driver)}>Collect</button>
                            </div>
                          </td>
                          <td style={styles.td}>
                            <span style={driver.totalDue === 0 ? styles.badgePaid : styles.badgePending}>
                              {driver.totalDue === 0 ? '✅ Cleared' : '⚠️ Due'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          )}

          {/* Daily Log Tab */}
          {activeTab === 'daily-log' && (
            <>
              {/* Add Log Form */}
              <div style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardTitle}>➕ Add Daily Rent Entry</div>
                </div>
                <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', alignItems: 'end' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>DRIVER</label>
                    <select value={logForm.driver} onChange={e => setLogForm({ ...logForm, driver: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '13px', fontFamily: 'inherit' }}>
                      <option value="">Select Driver</option>
                      {drivers.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>DATE</label>
                    <input type="date" value={logForm.date} onChange={e => setLogForm({ ...logForm, date: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '13px', fontFamily: 'inherit' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>AMOUNT</label>
                    <input type="number" placeholder="₹ amount" value={logForm.amount} onChange={e => setLogForm({ ...logForm, amount: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '13px', fontFamily: 'inherit' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>STATUS</label>
                    <select value={logForm.status} onChange={e => setLogForm({ ...logForm, status: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '13px', fontFamily: 'inherit' }}>
                      <option value="paid">✅ Paid</option>
                      <option value="pending">⚠️ Pending</option>
                    </select>
                  </div>
                  <button onClick={handleAddLog} style={{ background: '#1a5aba', color: 'white', border: 'none', padding: '9px 20px', borderRadius: '6px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
                    + Add Entry
                  </button>
                </div>
              </div>

              {/* Log Table */}
              <div style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardTitle}>📋 Daily Rent Log</div>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>{rentLogs.length} entries</span>
                </div>
                {rentLogs.length === 0 ? (
                  <div style={{ padding: '40px', textAlign: 'center', color: '#64748b', fontSize: '13px' }}>No entries yet — add your first rent log above! 📋</div>
                ) : (
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Driver</th>
                        <th style={styles.th}>Vehicle</th>
                        <th style={styles.th}>Date</th>
                        <th style={styles.th}>Amount</th>
                        <th style={styles.th}>Status</th>
                        <th style={styles.th}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rentLogs.map((log, i) => (
                        <tr key={log._id} style={{ background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                          <td style={{ ...styles.td, fontWeight: '600' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#1a5aba', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '700' }}>
                                {log.driver?.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
                              </div>
                              {log.driver?.name}
                            </div>
                          </td>
                          <td style={{ ...styles.td, fontFamily: 'monospace', color: '#1a5aba', fontWeight: '600' }}>{log.driver?.vehiclePlate}</td>
                          <td style={styles.td}>{new Date(log.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                          <td style={{ ...styles.td, fontWeight: '700', color: '#15803d' }}>₹{log.amount.toLocaleString()}</td>
                          <td style={styles.td}>
                            <span style={log.status === 'paid' ? styles.badgePaid : styles.badgePending}>
                              {log.status === 'paid' ? '✅ Paid' : '⚠️ Pending'}
                            </span>
                          </td>
                          <td style={styles.td}>
                            <button onClick={() => handleDeleteLog(log._id)} style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '5px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                              🗑 Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default RentTracker;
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
  statCard: { background: 'white', borderRadius: '10px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', borderTop: '3px solid #e2e8f0' },
  statLabel: { fontSize: '11px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' },
  statValue: { fontSize: '32px', fontWeight: '800', color: '#1e293b', marginTop: '6px' },
  statSub: { fontSize: '11px', color: '#94a3b8', marginTop: '4px' },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' },
  card: { background: 'white', borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden' },
  cardHeader: { padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: '13px', fontWeight: '700', color: '#1e293b' },
  cardBody: { padding: '16px 20px' },
};

function Dashboard() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeNav, setActiveNav] = useState('Dashboard');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('zyryde_user') || '{}');

  useEffect(() => {
    axios.get(`${API}/api/drivers`)
      .then(res => { setDrivers(res.data.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const handleNav = (label) => {
    setActiveNav(label);
    if (label === 'Dashboard') navigate('/dashboard');
    if (label === 'Drivers') navigate('/drivers');
    if (label === 'Rent Tracker') navigate('/rent-tracker');
    if (label === 'Logout') {
      localStorage.removeItem('zyryde_user');
      navigate('/login');
    }
  };

  const totalWeeklyRent = drivers.reduce((s, d) => s + d.weeklyRent, 0);
  const totalDue = drivers.reduce((s, d) => s + d.totalDue, 0);
  const activeDrivers = drivers.filter(d => d.isActive).length;
  const clearedDrivers = drivers.filter(d => d.totalDue === 0).length;

  const navItems = [
    { section: 'Main', items: [{ icon: '📊', label: 'Dashboard' }, { icon: '👤', label: 'Drivers' }, { icon: '🚗', label: 'Fleet' }, { icon: '💰', label: 'Rent Tracker' }] },
    { section: 'Operations', items: [{ icon: '🔧', label: 'Maintenance' }, { icon: '📋', label: 'Reports' }] },
    { section: 'System', items: [{ icon: '⚙️', label: 'Settings' }, { icon: '🔒', label: 'Logout' }] },
  ];

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div style={styles.app}>
      {/* Sidebar */}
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

      {/* Main */}
      <div style={styles.main}>
        <div style={styles.topbar}>
          <div style={styles.topbarTitle}>Dashboard — Overview</div>
          <div style={styles.topbarRight}>
            <span style={{ fontSize: '11px', color: '#64748b' }}>{today}</span>
            <div style={styles.avatar}>{user.initials || 'AR'}</div>
          </div>
        </div>

        <div style={styles.content}>
          {/* Welcome Banner */}
          <div style={{ background: 'linear-gradient(135deg, #0D1B3E 0%, #1a5aba 100%)', borderRadius: '12px', padding: '20px 24px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: 'white' }}>Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user.name?.split(' ')[0] || 'Amit'}! 👋</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginTop: '4px' }}>Here's your Zyryde fleet overview for today</div>
            </div>
            <div style={{ fontSize: '48px' }}>🚗</div>
          </div>

          {/* Stats */}
          <div style={styles.statsGrid}>
            <div style={{ ...styles.statCard, borderTopColor: '#1a5aba' }}>
              <div style={styles.statLabel}>Total Drivers</div>
              <div style={{ ...styles.statValue, color: '#1a5aba' }}>{drivers.length}</div>
              <div style={styles.statSub}>{activeDrivers} active</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#15803d' }}>
              <div style={styles.statLabel}>Weekly Revenue</div>
              <div style={{ ...styles.statValue, color: '#15803d' }}>₹{totalWeeklyRent.toLocaleString()}</div>
              <div style={styles.statSub}>Expected this week</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#dc2626' }}>
              <div style={styles.statLabel}>Total Due</div>
              <div style={{ ...styles.statValue, color: '#dc2626' }}>₹{totalDue.toLocaleString()}</div>
              <div style={styles.statSub}>{drivers.length - clearedDrivers} drivers pending</div>
            </div>
            <div style={{ ...styles.statCard, borderTopColor: '#F5A623' }}>
              <div style={styles.statLabel}>Cleared Drivers</div>
              <div style={{ ...styles.statValue, color: '#F5A623' }}>{clearedDrivers}/{drivers.length}</div>
              <div style={styles.statSub}>Payments cleared</div>
            </div>
          </div>

          {/* Two column grid */}
          <div style={styles.grid2}>

            {/* Driver Status */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <div style={styles.cardTitle}>👤 Driver Status</div>
                <span onClick={() => navigate('/drivers')} style={{ fontSize: '11px', color: '#1a5aba', cursor: 'pointer', fontWeight: '600' }}>View All →</span>
              </div>
              <div style={styles.cardBody}>
                {loading ? (
                  <div style={{ textAlign: 'center', color: '#64748b', padding: '20px' }}>Loading...</div>
                ) : drivers.map((driver, i) => (
                  <div key={driver._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < drivers.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: ['#1a5aba', '#15803d', '#ea580c', '#7c3aed'][i % 4], color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700' }}>
                        {driver.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: '600', color: '#1e293b' }}>{driver.name}</div>
                        <div style={{ fontSize: '11px', color: '#64748b', fontFamily: 'monospace' }}>{driver.vehiclePlate}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '13px', fontWeight: '700', color: driver.totalDue > 0 ? '#dc2626' : '#15803d' }}>₹{driver.totalDue}</div>
                      <span style={{ background: driver.isActive ? '#dcfce7' : '#fee2e2', color: driver.isActive ? '#15803d' : '#dc2626', padding: '2px 8px', borderRadius: '20px', fontSize: '10px', fontWeight: '700' }}>
                        {driver.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions + Alerts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Quick Actions */}
              <div style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardTitle}>⚡ Quick Actions</div>
                </div>
                <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {[
                    { icon: '👤', label: 'Add Driver', color: '#1a5aba', action: () => navigate('/drivers') },
                    { icon: '💰', label: 'Collect Rent', color: '#15803d', action: () => navigate('/rent-tracker') },
                    { icon: '📋', label: 'View Reports', color: '#7c3aed', action: () => {} },
                    { icon: '🚗', label: 'Fleet Status', color: '#F5A623', action: () => {} },
                  ].map(btn => (
                    <button key={btn.label} onClick={btn.action} style={{ background: btn.color, color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                      {btn.icon} {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Alerts */}
              <div style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardTitle}>🔔 Alerts</div>
                </div>
                <div style={styles.cardBody}>
                  {totalDue > 0 ? (
                    <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px', fontSize: '12px', color: '#b91c1c', marginBottom: '10px' }}>
                      ⚠️ <strong>₹{totalDue.toLocaleString()}</strong> total rent due from {drivers.filter(d => d.totalDue > 0).length} driver(s)
                    </div>
                  ) : (
                    <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '8px', padding: '12px', fontSize: '12px', color: '#15803d', marginBottom: '10px' }}>
                      ✅ All drivers are cleared! No pending dues.
                    </div>
                  )}
                  <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '12px', fontSize: '12px', color: '#1d4ed8' }}>
                    📊 <strong>{drivers.length}</strong> drivers registered · <strong>{activeDrivers}</strong> active · Weekly revenue ₹{totalWeeklyRent.toLocaleString()}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Fleet Summary */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={styles.cardTitle}>🚗 Fleet Summary</div>
            </div>
            <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              {drivers.map((driver, i) => (
                <div key={driver._id} style={{ background: '#f8fafc', borderRadius: '8px', padding: '14px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#0D1B3E', fontFamily: 'monospace' }}>{driver.vehiclePlate}</div>
                    <span style={{ background: driver.isActive ? '#dcfce7' : '#fee2e2', color: driver.isActive ? '#15803d' : '#dc2626', padding: '2px 8px', borderRadius: '20px', fontSize: '10px', fontWeight: '700' }}>
                      {driver.isActive ? '🟢 Active' : '🔴 Inactive'}
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>{driver.name}</div>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>Weekly: <span style={{ fontWeight: '700', color: '#F5A623' }}>₹{driver.weeklyRent}</span></div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>Due: <span style={{ fontWeight: '700', color: driver.totalDue > 0 ? '#dc2626' : '#15803d' }}>₹{driver.totalDue}</span></div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
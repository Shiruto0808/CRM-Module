// ================================================================
// AMERTA LOKA RESORT — Hotel ERP System
// Vue 3 (CDN Global Build) | No build step required
// Design: Earthy Natural — Primary #6B704C | Secondary #B8977E
// ================================================================

// Destructure from Vue global (loaded via CDN)
const { createApp, ref, reactive, computed, onMounted, nextTick, watch } = Vue;

// ── API Service (ready for real backend) ──────────────────────
const API_BASE = '/api/v1';  // Ganti dengan URL backend Anda

const api = {
  async get(path, params = {}) {
    try {
      const res = await axios.get(API_BASE + path, { params });
      return res.data;
    } catch (e) {
      console.warn('[API] GET', path, '→ mock mode:', e.message);
      return null;
    }
  },
  async post(path, data = {}) {
    try {
      const res = await axios.post(API_BASE + path, data);
      return res.data;
    } catch (e) {
      console.warn('[API] POST', path, '→ mock mode:', e.message);
      return null;
    }
  },
  async put(path, data = {}) {
    try {
      const res = await axios.put(API_BASE + path, data);
      return res.data;
    } catch (e) {
      console.warn('[API] PUT', path, '→ mock mode:', e.message);
      return null;
    }
  },
  async del(path) {
    try {
      const res = await axios.delete(API_BASE + path);
      return res.data;
    } catch (e) {
      console.warn('[API] DELETE', path, '→ mock mode:', e.message);
      return null;
    }
  }
};

// ── Mock Data ──────────────────────────────────────────────────
const MOCK = {
  hotel: { name: 'Amerta Loka Resort', location: 'Ubud, Bali', stars: 5 },

  customers: [
    { id: 1, name: 'Arjuna Mahardhika', email: 'arjuna@email.com', phone: '+62 812-3456-7890', segment: 'VIP', tier: 'Platinum', visits: 12, lastVisit: '2026-05-28', totalSpent: 48200000, preferences: ['Villa Suite', 'Garden View', 'Breakfast'], tags: ['VIP', 'Business', 'Loyal'], score: 94, country: 'Indonesia' },
    { id: 2, name: 'Siti Rahayu', email: 'siti.rahayu@corp.id', phone: '+62 821-9876-5432', segment: 'Corporate', tier: 'Gold', visits: 7, lastVisit: '2026-06-01', totalSpent: 22500000, preferences: ['Deluxe Room', 'Pool Access', 'Spa'], tags: ['Corporate', 'Frequent'], score: 78, country: 'Indonesia' },
    { id: 3, name: 'James T. Holbrook', email: 'j.holbrook@gmail.com', phone: '+1 415-555-0102', segment: 'Tourist', tier: 'Silver', visits: 3, lastVisit: '2026-04-10', totalSpent: 8750000, preferences: ['Family Villa', 'Rice Terrace View'], tags: ['Tourist', 'Family'], score: 62, country: 'USA' },
    { id: 4, name: 'Dewi Kusuma', email: 'dewi.k@email.com', phone: '+62 813-4567-8901', segment: 'Leisure', tier: 'Bronze', visits: 2, lastVisit: '2026-03-22', totalSpent: 4200000, preferences: ['Superior Room'], tags: ['New', 'Leisure'], score: 45, country: 'Indonesia' },
    { id: 5, name: 'Takeshi Nakamura', email: 'takeshi.n@yahoo.jp', phone: '+81 90-1234-5678', segment: 'Tourist', tier: 'Gold', visits: 5, lastVisit: '2026-05-15', totalSpent: 18300000, preferences: ['Joglo Suite', 'Jungle View'], tags: ['Tourist', 'Return'], score: 72, country: 'Japan' },
    { id: 6, name: 'Budi Santoso', email: 'budi.s@company.com', phone: '+62 822-3456-7890', segment: 'Corporate', tier: 'Platinum', visits: 18, lastVisit: '2026-06-05', totalSpent: 72100000, preferences: ['Presidential Villa', 'Butler Service'], tags: ['VIP', 'Corporate', 'Loyal'], score: 98, country: 'Indonesia' },
  ],

  pipelineStages: [
    { id: 'inquiry', label: 'Inquiry' },
    { id: 'qualified', label: 'Qualified' },
    { id: 'proposal', label: 'Proposal' },
    { id: 'negotiation', label: 'Negotiating' },
    { id: 'won', label: 'Confirmed' },
  ],

  pipeline: [
    { id: 1, stage: 'inquiry', customer: 'Ananda Putri', value: 3500000, nights: 3, roomType: 'Joglo Suite', checkIn: '2026-06-15', source: 'Traveloka', priority: 'high' },
    { id: 2, stage: 'inquiry', customer: 'Tom Richardson', value: 7200000, nights: 5, roomType: 'Presidential Villa', checkIn: '2026-07-04', source: 'Direct', priority: 'medium' },
    { id: 3, stage: 'qualified', customer: 'PT Garuda Corp', value: 45000000, nights: 30, roomType: 'Multiple Rooms', checkIn: '2026-08-01', source: 'Email', priority: 'high' },
    { id: 4, stage: 'qualified', customer: 'Maria Santos', value: 4800000, nights: 4, roomType: 'Superior Room', checkIn: '2026-06-20', source: 'Agoda', priority: 'low' },
    { id: 5, stage: 'proposal', customer: 'Wedding Package - Lestari', value: 120000000, nights: 2, roomType: 'Garden Pavilion', checkIn: '2026-09-10', source: 'Walk-in', priority: 'high' },
    { id: 6, stage: 'negotiation', customer: 'Rudi Hermawan', value: 9600000, nights: 8, roomType: 'Deluxe Room', checkIn: '2026-06-25', source: 'Traveloka', priority: 'medium' },
    { id: 7, stage: 'won', customer: 'Arjuna Mahardhika', value: 14400000, nights: 12, roomType: 'Villa Suite', checkIn: '2026-07-01', source: 'Direct', priority: 'high' },
    { id: 8, stage: 'won', customer: 'Budi Santoso', value: 8100000, nights: 3, roomType: 'Joglo Suite', checkIn: '2026-06-12', source: 'Direct', priority: 'high' },
  ],

  channels: [
    { id: 'traveloka', name: 'Traveloka', code: 'TL', color: '#0170CE', bg: '#EBF5FF', connected: true, enabled: true, bookings: 124, revenue: 89200000, commission: 12, rooms: 45, lastSync: '2 menit lalu' },
    { id: 'agoda', name: 'Agoda', code: 'AG', color: '#C8102E', bg: '#FFEBEE', connected: true, enabled: true, bookings: 98, revenue: 71500000, commission: 15, rooms: 45, lastSync: '5 menit lalu' },
    { id: 'booking', name: 'Booking.com', code: 'BK', color: '#003580', bg: '#EBF0FF', connected: true, enabled: true, bookings: 76, revenue: 58300000, commission: 18, rooms: 38, lastSync: '1 menit lalu' },
    { id: 'expedia', name: 'Expedia', code: 'EX', color: '#FFB81C', bg: '#FFF8E1', connected: true, enabled: false, bookings: 31, revenue: 24100000, commission: 20, rooms: 20, lastSync: '1 jam lalu' },
    { id: 'airbnb', name: 'Airbnb', code: 'AB', color: '#FF5A5F', bg: '#FFEBEC', connected: false, enabled: false, bookings: 0, revenue: 0, commission: 3, rooms: 0, lastSync: 'Belum tersambung' },
    { id: 'tiket', name: 'Tiket.com', code: 'TK', color: '#00B14F', bg: '#EBFFF3', connected: true, enabled: true, bookings: 42, revenue: 28700000, commission: 10, rooms: 30, lastSync: '8 menit lalu' },
  ],

  roomTypes: [
    { id: 'standard', name: 'Superior Room', total: 20, available: 8, baseRate: 850000 },
    { id: 'deluxe', name: 'Deluxe Room', total: 15, available: 5, baseRate: 1200000 },
    { id: 'joglo', name: 'Joglo Suite', total: 10, available: 4, baseRate: 2500000 },
    { id: 'villa', name: 'Villa Suite', total: 8, available: 3, baseRate: 4500000 },
    { id: 'family', name: 'Family Villa', total: 4, available: 1, baseRate: 6800000 },
    { id: 'presidential', name: 'Presidential Villa', total: 2, available: 1, baseRate: 12000000 },
  ],

  activities: [
    { id: 1, text: 'Booking baru dari Traveloka – Arjuna Mahardhika', time: '3 menit lalu', icon: 'hotel', color: 'var(--color-primary)' },
    { id: 2, text: 'Check-in: Budi Santoso – Presidential Villa', time: '12 menit lalu', icon: 'login', color: 'var(--color-success)' },
    { id: 3, text: 'Sinkronisasi channel selesai – 45 tarif diperbarui', time: '24 menit lalu', icon: 'sync', color: 'var(--color-primary-light)' },
    { id: 4, text: 'Lead teridentifikasi: PT Garuda Corp (Rp 45M)', time: '1 jam lalu', icon: 'star', color: 'var(--color-secondary)' },
    { id: 5, text: 'Check-out: James Holbrook – Deluxe Room 203', time: '2 jam lalu', icon: 'logout', color: 'var(--color-warning)' },
    { id: 6, text: 'Risiko overbooking terdeteksi – Booking.com 2026-07-15', time: '3 jam lalu', icon: 'warning', color: 'var(--color-danger)' },
  ],

  campaigns: [
    { id: 1, name: 'Platinum Harvest Promo', desc: 'Diskon 20% untuk tamu Platinum, July 2026.', status: 'Aktif', statusC: 'badge-success', date: 'Jun 1–30, 2026', sent: '284', opened: '62%', converted: '28%' },
    { id: 2, name: 'Re-engagement Tamu Lama', desc: 'Penawaran khusus bagi tamu yang belum kembali 6 bulan.', status: 'Aktif', statusC: 'badge-success', date: 'Mei 15–Jun 15', sent: '512', opened: '41%', converted: '15%' },
    { id: 3, name: 'Paket Anniversary Bali', desc: 'Paket anniversary personal untuk tamu setia.', status: 'Terjadwal', statusC: 'badge-warning', date: 'Jul 1–7, 2026', sent: '—', opened: '—', converted: '—' },
    { id: 4, name: 'Rate Korporat Q3 2026', desc: 'Outreach negosiasi rate korporat triwulan 3.', status: 'Draft', statusC: 'badge-neutral', date: 'TBD', sent: '—', opened: '—', converted: '—' },
    { id: 5, name: 'Paket Liburan Lebaran', desc: 'Bundled package Eid & akhir tahun semua tier.', status: 'Selesai', statusC: 'badge-primary', date: 'Apr 2026', sent: '1.240', opened: '74%', converted: '42%' },
    { id: 6, name: 'Onboarding QR Check-in', desc: 'Tutorial QR check-in mandiri untuk tamu baru.', status: 'Aktif', statusC: 'badge-success', date: 'Berlanjut', sent: '892', opened: '55%', converted: '88%' },
  ],
};

// ── Helper ──────────────────────────────────────────────────
function formatRp(val) {
  if (!val) return 'Rp 0';
  if (val >= 1000000000) return 'Rp ' + (val / 1000000000).toFixed(1) + 'M';
  if (val >= 1000000) return 'Rp ' + (val / 1000000).toFixed(1) + 'Jt';
  return 'Rp ' + val.toLocaleString('id-ID');
}

function getInitials(name) {
  return (name || '').split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
}

function tierBg(tier) {
  const m = { Platinum: 'var(--color-tertiary)', Gold: 'var(--color-secondary)', Silver: 'var(--color-neutral-400)', Bronze: '#A1887F' };
  return m[tier] || 'var(--color-primary)';
}

function tierBadge(tier) {
  const m = { Platinum: 'badge-tertiary', Gold: 'badge-secondary', Silver: 'badge-neutral', Bronze: 'badge-neutral' };
  return m[tier] || 'badge-neutral';
}

// ── CHART DEFAULTS (earthy theme) ─────────────────────────────
function setChartDefaults() {
  Chart.defaults.color = '#9A9978';
  Chart.defaults.borderColor = 'rgba(107,112,76,0.12)';
  Chart.defaults.font.family = 'Plus Jakarta Sans';
  Chart.defaults.font.size = 11;
}

// ── COMPONENT: Sidebar ────────────────────────────────────────
const SidebarComp = {
  name: 'SidebarComp',
  props: { currentPage: String, collapsed: Boolean },
  emits: ['navigate', 'toggle'],
  template: `
    <aside class="sidebar" :class="{ collapsed }">
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">AL</div>
        <div class="sidebar-logo-text">
          <div class="sidebar-brand">Amerta Loka</div>
          <div class="sidebar-sub">Resort ERP v2.0</div>
        </div>
      </div>

      <nav class="sidebar-nav">
        <div class="sidebar-section"><div class="sidebar-section-label">Utama</div></div>
        <div class="sidebar-item" :class="{ active: currentPage === 'dashboard' }" @click="$emit('navigate','dashboard')">
          <span class="material-icons-round">dashboard</span>
          <span class="sidebar-item-label">Dashboard</span>
        </div>

        <div class="sidebar-section"><div class="sidebar-section-label">Manajemen Tamu</div></div>
        <div class="sidebar-item" :class="{ active: currentPage === 'crm' }" @click="$emit('navigate','crm')">
          <span class="material-icons-round">people</span>
          <span class="sidebar-item-label">CRM</span>
          <span class="sidebar-badge">6</span>
        </div>
        <div class="sidebar-item" :class="{ active: currentPage === 'bookings' }" @click="$emit('navigate','bookings')">
          <span class="material-icons-round">book_online</span>
          <span class="sidebar-item-label">Reservasi</span>
          <span class="sidebar-badge" style="background:var(--color-warning)">3</span>
        </div>

        <div class="sidebar-section"><div class="sidebar-section-label">Distribusi</div></div>
        <div class="sidebar-item" :class="{ active: currentPage === 'channels' }" @click="$emit('navigate','channels')">
          <span class="material-icons-round">hub</span>
          <span class="sidebar-item-label">Channel Manager</span>
        </div>
        <div class="sidebar-item" :class="{ active: currentPage === 'rates' }" @click="$emit('navigate','rates')">
          <span class="material-icons-round">price_change</span>
          <span class="sidebar-item-label">Manajemen Tarif</span>
        </div>

        <div class="sidebar-section"><div class="sidebar-section-label">Operasional</div></div>
        <div class="sidebar-item" :class="{ active: currentPage === 'frontoffice' }" @click="$emit('navigate','frontoffice')">
          <span class="material-icons-round">desk</span>
          <span class="sidebar-item-label">Front Office</span>
        </div>
        <div class="sidebar-item" :class="{ active: currentPage === 'housekeeping' }" @click="$emit('navigate','housekeeping')">
          <span class="material-icons-round">cleaning_services</span>
          <span class="sidebar-item-label">Housekeeping</span>
        </div>
        <div class="sidebar-item" :class="{ active: currentPage === 'pos' }" @click="$emit('navigate','pos')">
          <span class="material-icons-round">point_of_sale</span>
          <span class="sidebar-item-label">POS F&amp;B</span>
        </div>

        <div class="sidebar-section"><div class="sidebar-section-label">Keuangan</div></div>
        <div class="sidebar-item" :class="{ active: currentPage === 'billing' }" @click="$emit('navigate','billing')">
          <span class="material-icons-round">receipt_long</span>
          <span class="sidebar-item-label">Billing</span>
        </div>
        <div class="sidebar-item" :class="{ active: currentPage === 'ledger' }" @click="$emit('navigate','ledger')">
          <span class="material-icons-round">account_balance</span>
          <span class="sidebar-item-label">Buku Besar</span>
        </div>
      </nav>

      <div class="sidebar-footer">
        <button class="sidebar-toggle" @click="$emit('toggle')">
          <span class="material-icons-round">{{ collapsed ? 'chevron_right' : 'chevron_left' }}</span>
          <span v-if="!collapsed" style="font-size:12px">Tutup Panel</span>
        </button>
      </div>
    </aside>
  `
};

// ── COMPONENT: Topbar ─────────────────────────────────────────
const TopbarComp = {
  name: 'TopbarComp',
  props: { pageTitle: String },
  emits: ['showToast'],
  template: `
    <header class="topbar">
      <div class="topbar-breadcrumb">
        <span class="topbar-crumb">Amerta Loka</span>
        <span class="material-icons-round topbar-sep">chevron_right</span>
        <span class="topbar-current">{{ pageTitle }}</span>
      </div>
      <div class="topbar-right">
        <div class="live-badge">
          <div class="live-dot"></div>
          Live Sync
        </div>
        <div class="search-field">
          <span class="material-icons-round">search</span>
          <input type="text" placeholder="Cari tamu, reservasi...">
        </div>
        <button class="icon-btn" @click="$emit('showToast','3 notifikasi baru','info')">
          <span class="material-icons-round">notifications</span>
          <span class="notif-dot"></span>
        </button>
        <button class="icon-btn">
          <span class="material-icons-round">settings</span>
        </button>
        <div class="user-avatar">AU</div>
      </div>
    </header>
  `
};

// ── PAGE: Dashboard ───────────────────────────────────────────
const PageDashboard = {
  name: 'PageDashboard',
  props: ['mockData', 'api'],
  emits: ['showToast', 'navigate'],
  template: `
    <div>
      <div class="page-header">
        <div>
          <h1 class="page-title">Selamat Datang, Admin 🌿</h1>
          <p class="page-subtitle">Sabtu, 7 Juni 2026 &nbsp;·&nbsp; Tingkat hunian saat ini <strong style="color:var(--color-primary)">78%</strong></p>
        </div>
        <div class="page-actions">
          <button class="btn btn-outlined" @click="$emit('navigate','channels')">
            <span class="material-icons-round">hub</span> Channel Manager
          </button>
          <button class="btn btn-primary" @click="$emit('navigate','crm')">
            <span class="material-icons-round">people</span> Buka CRM
          </button>
        </div>
      </div>

      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-icon stat-icon-primary"><span class="material-icons-round">hotel</span></div>
          <div class="stat-value">78%</div>
          <div class="stat-label">Tingkat Hunian</div>
          <div class="stat-change up"><span class="material-icons-round">arrow_upward</span>+5% dari kemarin</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-secondary"><span class="material-icons-round">payments</span></div>
          <div class="stat-value">Rp 271Jt</div>
          <div class="stat-label">Pendapatan Bulan Ini</div>
          <div class="stat-change up"><span class="material-icons-round">arrow_upward</span>+12% MoM</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-tertiary"><span class="material-icons-round">book_online</span></div>
          <div class="stat-value">371</div>
          <div class="stat-label">Total Reservasi (Juni)</div>
          <div class="stat-change up"><span class="material-icons-round">arrow_upward</span>+8 hari ini</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-success"><span class="material-icons-round">people</span></div>
          <div class="stat-value">1.284</div>
          <div class="stat-label">Kontak CRM</div>
          <div class="stat-change up"><span class="material-icons-round">arrow_upward</span>+18 minggu ini</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-warning"><span class="material-icons-round">hub</span></div>
          <div class="stat-value">5</div>
          <div class="stat-label">Channel OTA Aktif</div>
          <div class="stat-change up"><span class="material-icons-round">check_circle</span>Semua tersinkron</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-danger"><span class="material-icons-round">warning</span></div>
          <div class="stat-value">2</div>
          <div class="stat-label">Peringatan Overbooking</div>
          <div class="stat-change down"><span class="material-icons-round">error_outline</span>Perlu perhatian</div>
        </div>
      </div>

      <div class="grid-2 mb-5">
        <div class="card">
          <div class="card-header">
            <div><div class="card-title">Pendapatan per Channel</div><div class="card-subtitle">Juni 2026</div></div>
            <button class="btn btn-ghost btn-sm">Ekspor</button>
          </div>
          <canvas id="dash-revenue" height="200"></canvas>
        </div>
        <div class="card">
          <div class="card-header">
            <div><div class="card-title">Tren Hunian</div><div class="card-subtitle">14 hari terakhir</div></div>
          </div>
          <canvas id="dash-occ" height="200"></canvas>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div class="card-title">Aktivitas Terkini</div>
            <span class="badge badge-success"><span class="badge-dot"></span>Live</span>
          </div>
          <div class="timeline">
            <div class="timeline-item" v-for="act in mockData.activities" :key="act.id">
              <div class="timeline-dot" :style="{ borderColor: act.color }">
                <span class="material-icons-round" :style="{ color: act.color, fontSize: '13px' }">{{ act.icon }}</span>
              </div>
              <div class="timeline-body">
                <div class="timeline-title">{{ act.text }}</div>
                <div class="timeline-time">{{ act.time }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-header">
            <div class="card-title">Segmen Tamu</div>
            <button class="btn btn-ghost btn-sm" @click="$emit('navigate','crm')">Lihat Semua</button>
          </div>
          <canvas id="dash-segment" height="200"></canvas>
          <div class="flex gap-4 mt-4 wrap">
            <div v-for="s in segments" :key="s.label" class="flex items-center gap-2 text-sm">
              <span style="width:10px;height:10px;border-radius:3px;flex-shrink:0" :style="{ background: s.color }"></span>
              <span class="text-muted">{{ s.label }}</span>
              <span class="font-semibold" style="color:var(--text-primary)">{{ s.value }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  setup(props, { emit }) {
    const segments = [
      { label: 'VIP', value: 18, color: '#3E2A1F' },
      { label: 'Korporat', value: 32, color: '#6B704C' },
      { label: 'Wisatawan', value: 28, color: '#B8977E' },
      { label: 'Leisure', value: 22, color: '#4A7C59' },
    ];

    onMounted(() => {
      setChartDefaults();

      // Revenue bar
      const rEl = document.getElementById('dash-revenue');
      if (rEl) new Chart(rEl, {
        type: 'bar',
        data: {
          labels: ['Traveloka', 'Agoda', 'Booking', 'Expedia', 'Tiket', 'Direct'],
          datasets: [{ data: [89.2, 71.5, 58.3, 24.1, 28.7, 42.1], backgroundColor: ['#6B704C','#B8977E','#3E2A1F','#C4832A','#4A7C59','#9A9978'], borderRadius: 8, borderWidth: 0 }]
        },
        options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(107,112,76,0.08)' } } } }
      });

      // Occupancy line
      const oEl = document.getElementById('dash-occ');
      if (oEl) {
        const labels = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return d.getDate() + '/' + (d.getMonth() + 1); });
        new Chart(oEl, {
          type: 'line',
          data: {
            labels,
            datasets: [{ data: [62,65,70,68,74,78,72,75,80,76,79,82,78,78], borderColor: '#6B704C', backgroundColor: 'rgba(107,112,76,0.08)', fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: '#6B704C', borderWidth: 2 }]
          },
          options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { min: 50, max: 100, grid: { color: 'rgba(107,112,76,0.08)' }, ticks: { callback: v => v + '%' } } } }
        });
      }

      // Segment donut
      const sEl = document.getElementById('dash-segment');
      if (sEl) new Chart(sEl, {
        type: 'doughnut',
        data: { labels: segments.map(s => s.label), datasets: [{ data: segments.map(s => s.value), backgroundColor: segments.map(s => s.color), borderWidth: 0, hoverOffset: 6 }] },
        options: { responsive: true, cutout: '68%', plugins: { legend: { display: false } } }
      });
    });

    return { segments };
  }
};

// ── PAGE: CRM ─────────────────────────────────────────────────
const PageCRM = {
  name: 'PageCRM',
  props: ['mockData', 'api'],
  emits: ['showToast'],
  template: `
    <div>
      <div class="page-header">
        <div>
          <h1 class="page-title">Customer Relationship Management</h1>
          <p class="page-subtitle">Kelola profil tamu, preferensi, dan pipeline penjualan</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-outlined">
            <span class="material-icons-round">download</span> Ekspor
          </button>
          <button class="btn btn-primary" @click="addModal = true">
            <span class="material-icons-round">person_add</span> Tambah Tamu
          </button>
        </div>
      </div>

      <!-- Stats -->
      <div class="stat-grid mb-5">
        <div class="stat-card">
          <div class="stat-icon stat-icon-tertiary"><span class="material-icons-round">star</span></div>
          <div class="stat-value">{{ mockData.customers.filter(c=>c.tier==='Platinum').length }}</div>
          <div class="stat-label">Anggota Platinum</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-secondary"><span class="material-icons-round">workspace_premium</span></div>
          <div class="stat-value">{{ mockData.customers.filter(c=>c.tier==='Gold').length }}</div>
          <div class="stat-label">Anggota Gold</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-primary"><span class="material-icons-round">trending_up</span></div>
          <div class="stat-value">{{ totalLTV }}</div>
          <div class="stat-label">Total Lifetime Value</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-success"><span class="material-icons-round">sentiment_satisfied</span></div>
          <div class="stat-value">{{ avgScore }}</div>
          <div class="stat-label">Rata-rata Kepuasan</div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tab-bar">
        <div class="tab-item" :class="{ active: tab==='guests' }" @click="tab='guests'; selectedGuest=null">
          <span class="material-icons-round">people</span> Profil Tamu
        </div>
        <div class="tab-item" :class="{ active: tab==='pipeline' }" @click="tab='pipeline'">
          <span class="material-icons-round">view_kanban</span> Pipeline
        </div>
        <div class="tab-item" :class="{ active: tab==='analytics' }" @click="tab='analytics'; renderAnalytics()">
          <span class="material-icons-round">analytics</span> Analitik
        </div>
        <div class="tab-item" :class="{ active: tab==='campaigns' }" @click="tab='campaigns'">
          <span class="material-icons-round">campaign</span> Kampanye
        </div>
      </div>

      <!-- ── GUESTS TAB ── -->
      <div v-if="tab==='guests'">
        <!-- Filter bar -->
        <div class="flex gap-3 mb-4 wrap" v-if="!selectedGuest">
          <div class="search-field" style="width:260px">
            <span class="material-icons-round">search</span>
            <input type="text" v-model="q" placeholder="Cari nama, email...">
          </div>
          <select class="form-select" style="width:140px" v-model="filterTier">
            <option value="">Semua Tier</option>
            <option>Platinum</option><option>Gold</option><option>Silver</option><option>Bronze</option>
          </select>
          <select class="form-select" style="width:150px" v-model="filterSeg">
            <option value="">Semua Segmen</option>
            <option>VIP</option><option>Corporate</option><option>Tourist</option><option>Leisure</option>
          </select>
        </div>

        <!-- Back button when viewing detail -->
        <div v-if="selectedGuest" class="flex items-center gap-3 mb-4">
          <button class="btn btn-outlined btn-sm" @click="selectedGuest=null">
            <span class="material-icons-round">arrow_back</span> Kembali
          </button>
          <span class="text-muted text-sm">Profil detail tamu</span>
        </div>

        <!-- Guest cards grid -->
        <div class="grid-2 mb-5" v-if="!selectedGuest">
          <div class="card" style="cursor:pointer" v-for="g in filteredGuests" :key="g.id" @click="selectedGuest=g">
            <div class="flex items-start gap-3">
              <div class="guest-avatar" :style="{ background: tierBg(g.tier), color: 'var(--text-on-primary)' }">
                {{ getInitials(g.name) }}
              </div>
              <div class="flex-1">
                <div class="font-semibold" style="font-size:14px">{{ g.name }}</div>
                <div class="text-sm text-muted">{{ g.email }}</div>
                <div class="flex gap-2 mt-2 wrap">
                  <span class="badge" :class="tierBadge(g.tier)">
                    <span class="material-icons-round" style="font-size:10px">star</span>
                    {{ g.tier }}
                  </span>
                  <span class="badge badge-neutral">{{ g.segment }}</span>
                  <span class="badge badge-neutral">{{ g.country }}</span>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0">
                <div style="font-size:14px;font-weight:700;color:var(--color-primary)">{{ formatRp(g.totalSpent) }}</div>
                <div class="text-xs text-muted">{{ g.visits }} kunjungan</div>
                <div class="flex items-center gap-1 mt-2" style="justify-content:flex-end">
                  <span class="material-icons-round" style="font-size:13px;color:var(--color-warning)">star</span>
                  <span class="font-semibold text-sm">{{ g.score }}</span>
                </div>
              </div>
            </div>
            <div class="divider mt-3 mb-3"></div>
            <div class="flex gap-4 text-xs text-muted wrap">
              <span><strong style="color:var(--text-secondary)">Terakhir menginap:</strong> {{ g.lastVisit }}</span>
              <span><strong style="color:var(--text-secondary)">Preferensi:</strong> {{ g.preferences.slice(0,2).join(', ') }}</span>
            </div>
          </div>
          <div v-if="filteredGuests.length===0" class="card col-2" style="text-align:center;padding:48px;color:var(--text-muted)">
            <span class="material-icons-round" style="font-size:40px;opacity:0.3">person_search</span>
            <div class="mt-3">Tidak ada tamu ditemukan</div>
          </div>
        </div>

        <!-- Guest Detail -->
        <div v-if="selectedGuest" class="card">
          <div class="card-header">
            <div class="flex items-center gap-3">
              <div class="guest-avatar" style="width:60px;height:60px;font-size:20px;border-radius:50%" :style="{ background: tierBg(selectedGuest.tier), color: 'var(--text-on-primary)' }">
                {{ getInitials(selectedGuest.name) }}
              </div>
              <div>
                <div style="font-size:18px;font-weight:800;color:var(--text-primary)">{{ selectedGuest.name }}</div>
                <div class="text-sm text-muted">{{ selectedGuest.email }} &nbsp;·&nbsp; {{ selectedGuest.phone }}</div>
                <div class="flex gap-2 mt-2">
                  <span class="badge" :class="tierBadge(selectedGuest.tier)">{{ selectedGuest.tier }}</span>
                  <span v-for="t in selectedGuest.tags" :key="t" class="badge badge-neutral">{{ t }}</span>
                </div>
              </div>
            </div>
            <div class="flex gap-2">
              <button class="btn btn-outlined btn-sm">
                <span class="material-icons-round">email</span> Email
              </button>
              <button class="btn btn-primary btn-sm" @click="$emit('showToast','Booking baru dibuat untuk '+selectedGuest.name,'success')">
                <span class="material-icons-round">add</span> Booking Baru
              </button>
            </div>
          </div>

          <div class="grid-2 gap-4 mt-4">
            <div>
              <div class="grid-2 gap-3 mb-4">
                <div class="stat-card" style="padding:16px">
                  <div class="stat-icon stat-icon-primary" style="width:32px;height:32px;margin-bottom:8px"><span class="material-icons-round" style="font-size:15px">payments</span></div>
                  <div class="stat-value" style="font-size:18px">{{ formatRp(selectedGuest.totalSpent) }}</div>
                  <div class="stat-label">Lifetime Value</div>
                </div>
                <div class="stat-card" style="padding:16px">
                  <div class="stat-icon stat-icon-secondary" style="width:32px;height:32px;margin-bottom:8px"><span class="material-icons-round" style="font-size:15px">hotel</span></div>
                  <div class="stat-value" style="font-size:18px">{{ selectedGuest.visits }}</div>
                  <div class="stat-label">Total Menginap</div>
                </div>
              </div>
              <div class="card mb-4" style="background:var(--surface-bg)">
                <div class="card-title mb-3">Skor Kepuasan</div>
                <div class="flex items-center gap-4">
                  <div style="font-size:30px;font-weight:800;color:var(--color-primary)">{{ selectedGuest.score }}</div>
                  <div class="flex-1">
                    <div class="progress"><div class="progress-bar" :style="{ width: selectedGuest.score+'%' }"></div></div>
                    <div class="text-xs text-muted mt-2">{{ selectedGuest.score>=90?'Sangat Baik':selectedGuest.score>=70?'Baik':'Cukup' }}</div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div class="card mb-4" style="background:var(--surface-bg)">
                <div class="card-title mb-3">
                  <span class="material-icons-round" style="color:var(--color-primary);vertical-align:middle;font-size:16px;margin-right:4px">psychology</span>
                  Preferensi (AI-Personalized)
                </div>
                <div class="flex gap-2 wrap mb-3">
                  <span v-for="p in selectedGuest.preferences" :key="p" class="badge badge-primary">{{ p }}</span>
                </div>
                <div class="divider mb-3"></div>
                <div class="text-sm text-muted">
                  <strong style="color:var(--text-secondary)">Rekomendasi:</strong> Tawarkan {{ selectedGuest.preferences[0] }} dengan sarapan gratis untuk reservasi berikutnya.
                </div>
              </div>
              <div class="card" style="background:var(--surface-bg)">
                <div class="card-title mb-3">Riwayat Menginap</div>
                <div class="timeline">
                  <div v-for="i in Math.min(selectedGuest.visits,4)" :key="i" class="timeline-item">
                    <div class="timeline-dot" style="border-color:var(--color-primary)">
                      <span class="material-icons-round" style="color:var(--color-primary);font-size:13px">hotel</span>
                    </div>
                    <div class="timeline-body">
                      <div class="timeline-title">Menginap #{{ selectedGuest.visits-i+1 }} — {{ selectedGuest.preferences[0] }}</div>
                      <div class="timeline-time">{{ i===1?selectedGuest.lastVisit:'Sebelumnya' }} &nbsp;·&nbsp; {{ [2,3,4,5,7][i%5] }} malam</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ── PIPELINE TAB ── -->
      <div v-if="tab==='pipeline'">
        <div class="kanban-board">
          <div class="kanban-col" v-for="stage in mockData.pipelineStages" :key="stage.id">
            <div class="kanban-col-header">
              <span class="kanban-col-title">{{ stage.label }}</span>
              <span class="kanban-col-count">{{ byStage(stage.id).length }}</span>
            </div>
            <div class="kanban-card" v-for="item in byStage(stage.id)" :key="item.id"
              @click="$emit('showToast', 'Membuka: '+item.customer,'info')">
              <div class="flex items-center justify-between mb-2">
                <div class="kanban-card-name">{{ item.customer }}</div>
                <span class="badge" :class="item.priority==='high'?'badge-danger':item.priority==='medium'?'badge-warning':'badge-neutral'">
                  {{ item.priority==='high'?'Tinggi':item.priority==='medium'?'Sedang':'Rendah' }}
                </span>
              </div>
              <div class="kanban-card-meta">{{ item.roomType }}</div>
              <div class="kanban-card-meta">Check-in: {{ item.checkIn }}</div>
              <div class="kanban-card-meta">Sumber: {{ item.source }}</div>
              <div class="kanban-card-value">{{ formatRp(item.value) }}</div>
              <div class="flex gap-2 mt-2">
                <span class="badge badge-neutral">{{ item.nights }} malam</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ── ANALYTICS TAB ── -->
      <div v-if="tab==='analytics'">
        <div class="grid-2 gap-4">
          <div class="card">
            <div class="card-header"><div class="card-title">Akuisisi Tamu per Sumber</div></div>
            <canvas id="crm-acq" height="210"></canvas>
          </div>
          <div class="card">
            <div class="card-header"><div class="card-title">Distribusi Tier Anggota</div></div>
            <canvas id="crm-tier" height="210"></canvas>
          </div>
          <div class="card col-2">
            <div class="card-header"><div class="card-title">Top Tamu berdasarkan Lifetime Value</div></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>#</th><th>Nama Tamu</th><th>Tier</th><th>Kunjungan</th>
                    <th>Total Belanja</th><th>Skor</th><th>Terakhir Menginap</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(g,i) in sortedGuests" :key="g.id" @click="selectedGuest=g;tab='guests'">
                    <td><strong>#{{ i+1 }}</strong></td>
                    <td>
                      <div class="flex items-center gap-2">
                        <div class="guest-avatar" style="width:28px;height:28px;font-size:10px;border-radius:50%" :style="{ background: tierBg(g.tier), color: '#fff' }">{{ getInitials(g.name) }}</div>
                        {{ g.name }}
                      </div>
                    </td>
                    <td><span class="badge" :class="tierBadge(g.tier)">{{ g.tier }}</span></td>
                    <td>{{ g.visits }}</td>
                    <td style="color:var(--color-primary);font-weight:700">{{ formatRp(g.totalSpent) }}</td>
                    <td>
                      <div class="flex items-center gap-2">
                        <div class="progress" style="width:56px"><div class="progress-bar" :style="{ width: g.score+'%' }"></div></div>
                        <span class="text-sm">{{ g.score }}</span>
                      </div>
                    </td>
                    <td class="text-muted">{{ g.lastVisit }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- ── CAMPAIGNS TAB ── -->
      <div v-if="tab==='campaigns'">
        <div class="grid-3 gap-4">
          <div class="card" v-for="c in mockData.campaigns" :key="c.id">
            <div class="flex items-center justify-between mb-3">
              <span class="badge" :class="c.statusC">{{ c.status }}</span>
              <span class="text-xs text-muted">{{ c.date }}</span>
            </div>
            <div class="card-title mb-2">{{ c.name }}</div>
            <div class="text-sm text-muted mb-4">{{ c.desc }}</div>
            <div class="divider mb-3"></div>
            <div class="flex gap-4 text-sm">
              <div><div class="font-semibold">{{ c.sent }}</div><div class="text-xs text-muted">Terkirim</div></div>
              <div><div class="font-semibold text-success">{{ c.opened }}</div><div class="text-xs text-muted">Dibuka</div></div>
              <div><div class="font-semibold" style="color:var(--color-primary)">{{ c.converted }}</div><div class="text-xs text-muted">Konversi</div></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Tambah Tamu -->
      <transition name="scale">
        <div class="modal-backdrop" v-if="addModal" @click.self="addModal=false">
          <div class="modal">
            <div class="modal-header">
              <div class="modal-title">Tambah Tamu Baru</div>
              <button class="icon-btn" @click="addModal=false"><span class="material-icons-round">close</span></button>
            </div>
            <div class="modal-body">
              <div class="grid-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Nama Lengkap *</label>
                  <input class="form-input" v-model="newG.name" placeholder="Nama tamu">
                </div>
                <div class="form-group">
                  <label class="form-label">Email *</label>
                  <input class="form-input" v-model="newG.email" type="email" placeholder="email@contoh.com">
                </div>
                <div class="form-group">
                  <label class="form-label">Telepon</label>
                  <input class="form-input" v-model="newG.phone" placeholder="+62 ...">
                </div>
                <div class="form-group">
                  <label class="form-label">Negara</label>
                  <input class="form-input" v-model="newG.country" placeholder="Indonesia">
                </div>
                <div class="form-group">
                  <label class="form-label">Segmen</label>
                  <select class="form-select" v-model="newG.segment">
                    <option>VIP</option><option>Corporate</option><option>Tourist</option><option>Leisure</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Tier</label>
                  <select class="form-select" v-model="newG.tier">
                    <option>Bronze</option><option>Silver</option><option>Gold</option><option>Platinum</option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Preferensi (pisahkan dengan koma)</label>
                <input class="form-input" v-model="newG.pref" placeholder="Joglo Suite, Garden View, ...">
              </div>
              <div class="form-group">
                <label class="form-label">Catatan</label>
                <textarea class="form-textarea" v-model="newG.note" placeholder="Catatan tambahan..."></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-ghost" @click="addModal=false">Batal</button>
              <button class="btn btn-primary" @click="saveGuest">
                <span class="material-icons-round">save</span> Simpan Tamu
              </button>
            </div>
          </div>
        </div>
      </transition>
    </div>
  `,
  setup(props, { emit }) {
    const tab = ref('guests');
    const q = ref('');
    const filterTier = ref('');
    const filterSeg = ref('');
    const selectedGuest = ref(null);
    const addModal = ref(false);
    const newG = reactive({ name: '', email: '', phone: '', country: 'Indonesia', segment: 'Leisure', tier: 'Bronze', pref: '', note: '' });

    const filteredGuests = computed(() =>
      props.mockData.customers.filter(g => {
        const s = q.value.toLowerCase();
        return (!s || g.name.toLowerCase().includes(s) || g.email.toLowerCase().includes(s))
          && (!filterTier.value || g.tier === filterTier.value)
          && (!filterSeg.value || g.segment === filterSeg.value);
      })
    );

    const sortedGuests = computed(() => [...props.mockData.customers].sort((a, b) => b.totalSpent - a.totalSpent));
    const totalLTV = computed(() => formatRp(props.mockData.customers.reduce((s, c) => s + c.totalSpent, 0)));
    const avgScore = computed(() => Math.round(props.mockData.customers.reduce((s, c) => s + c.score, 0) / props.mockData.customers.length));

    function byStage(id) { return props.mockData.pipeline.filter(p => p.stage === id); }

    function saveGuest() {
      emit('showToast', `Tamu "${newG.name}" berhasil disimpan`, 'success');
      addModal.value = false;
      Object.assign(newG, { name: '', email: '', phone: '', country: 'Indonesia', segment: 'Leisure', tier: 'Bronze', pref: '', note: '' });
    }

    let chartsRendered = false;
    function renderAnalytics() {
      if (chartsRendered) return;
      nextTick(() => {
        setChartDefaults();
        const acEl = document.getElementById('crm-acq');
        if (acEl) new Chart(acEl, {
          type: 'bar',
          data: { labels: ['Direct', 'Traveloka', 'Agoda', 'Booking', 'Referral', 'Email'], datasets: [{ data: [340,280,220,180,140,124], backgroundColor: ['#6B704C','#B8977E','#3E2A1F','#C4832A','#4A7C59','#9A9978'], borderRadius: 8, borderWidth: 0 }] },
          options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(107,112,76,0.08)' } } } }
        });
        const tEl = document.getElementById('crm-tier');
        if (tEl) new Chart(tEl, {
          type: 'doughnut',
          data: { labels: ['Platinum','Gold','Silver','Bronze'], datasets: [{ data: [18,32,28,22], backgroundColor: ['#3E2A1F','#B8977E','#9A9978','#D4D2B4'], borderWidth: 0, hoverOffset: 6 }] },
          options: { responsive: true, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { padding: 16 } } } }
        });
        chartsRendered = true;
      });
    }

    return { tab, q, filterTier, filterSeg, selectedGuest, addModal, newG, filteredGuests, sortedGuests, totalLTV, avgScore, byStage, saveGuest, renderAnalytics, formatRp, getInitials, tierBg, tierBadge };
  }
};

// ── PAGE: Channel Manager ──────────────────────────────────────
const PageChannels = {
  name: 'PageChannels',
  props: ['mockData', 'api'],
  emits: ['showToast'],
  template: `
    <div>
      <div class="page-header">
        <div>
          <h1 class="page-title">Channel Manager</h1>
          <p class="page-subtitle">Sinkronisasi real-time inventaris kamar ke semua OTA untuk mencegah overbooking</p>
        </div>
        <div class="page-actions">
          <div class="live-badge">
            <div class="live-dot"></div>
            Semua tersinkron
          </div>
          <button class="btn btn-outlined" @click="syncAll">
            <span class="material-icons-round">sync</span> Sync Semua
          </button>
          <button class="btn btn-primary" @click="connectModal=true">
            <span class="material-icons-round">add_link</span> Hubungkan Channel
          </button>
        </div>
      </div>

      <!-- Stats -->
      <div class="stat-grid mb-5">
        <div class="stat-card">
          <div class="stat-icon stat-icon-success"><span class="material-icons-round">hub</span></div>
          <div class="stat-value">{{ activeCount }}</div>
          <div class="stat-label">Channel Aktif</div>
          <div class="stat-change up"><span class="material-icons-round">check_circle</span>Semua tersinkron</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-primary"><span class="material-icons-round">book_online</span></div>
          <div class="stat-value">{{ totalBookings }}</div>
          <div class="stat-label">Booking Bulan Ini</div>
          <div class="stat-change up"><span class="material-icons-round">arrow_upward</span>+24% vs bulan lalu</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-secondary"><span class="material-icons-round">payments</span></div>
          <div class="stat-value">{{ formatRp(totalRevenue) }}</div>
          <div class="stat-label">Gross Revenue</div>
          <div class="stat-change up"><span class="material-icons-round">arrow_upward</span>+18%</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon-warning"><span class="material-icons-round">percent</span></div>
          <div class="stat-value">{{ avgCommission }}%</div>
          <div class="stat-label">Rata-rata Komisi</div>
          <div class="stat-change down"><span class="material-icons-round">arrow_downward</span>-1.2% dioptimalkan</div>
        </div>
      </div>

      <!-- View Toggle -->
      <div class="flex items-center justify-between mb-4">
        <div class="card-title">Platform OTA</div>
        <div class="flex gap-2">
          <button class="btn btn-sm" :class="viewMode==='grid'?'btn-primary':'btn-ghost'" @click="viewMode='grid'">
            <span class="material-icons-round">grid_view</span>
          </button>
          <button class="btn btn-sm" :class="viewMode==='table'?'btn-primary':'btn-ghost'" @click="viewMode='table'">
            <span class="material-icons-round">table_rows</span>
          </button>
        </div>
      </div>

      <!-- Grid View -->
      <div class="channel-grid mb-5" v-if="viewMode==='grid'">
        <div class="channel-card" v-for="ch in channels" :key="ch.id"
          :class="{ 'active-ch': ch.connected && ch.enabled }"
          @click="drawer=ch">
          <div class="flex items-center justify-between mb-3">
            <div class="ch-logo" :style="{ background: ch.bg, color: ch.color }">
              {{ ch.code }}
            </div>
            <span class="badge" :class="ch.connected?(ch.enabled?'badge-success':'badge-warning'):'badge-danger'">
              <span class="badge-dot"></span>
              {{ ch.connected?(ch.enabled?'Aktif':'Dijeda'):'Terputus' }}
            </span>
          </div>
          <div class="ch-name">{{ ch.name }}</div>
          <div class="ch-meta">Komisi {{ ch.commission }}% &nbsp;·&nbsp; {{ ch.lastSync }}</div>
          <div class="ch-stats">
            <div>
              <div class="ch-stat-value">{{ ch.bookings }}</div>
              <div class="ch-stat-label">Booking</div>
            </div>
            <div>
              <div class="ch-stat-value" style="color:var(--color-primary)">{{ ch.rooms }}</div>
              <div class="ch-stat-label">Kamar</div>
            </div>
            <div>
              <div class="ch-stat-value" style="font-size:13px">{{ ch.revenue?formatRp(ch.revenue):'—' }}</div>
              <div class="ch-stat-label">Revenue</div>
            </div>
          </div>
          <div class="ch-footer" @click.stop>
            <label class="toggle">
              <input type="checkbox" v-model="ch.enabled" @change="toggleCh(ch)" :disabled="!ch.connected">
              <div class="toggle-track"></div>
            </label>
            <span class="text-sm text-muted">{{ ch.enabled?'Aktif':'Nonaktif' }}</span>
            <button class="btn btn-ghost btn-sm ml-auto" @click.stop="syncCh(ch)">
              <span class="material-icons-round" style="font-size:14px">sync</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Table View -->
      <div class="card mb-5" v-if="viewMode==='table'">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Channel</th><th>Status</th><th>Booking</th>
                <th>Revenue</th><th>Komisi</th><th>Kamar</th>
                <th>Terakhir Sync</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="ch in channels" :key="ch.id">
                <td>
                  <div class="flex items-center gap-2">
                    <div style="width:28px;height:28px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800" :style="{ background: ch.bg, color: ch.color }">{{ ch.code }}</div>
                    <span class="font-semibold">{{ ch.name }}</span>
                  </div>
                </td>
                <td>
                  <span class="badge" :class="ch.connected?(ch.enabled?'badge-success':'badge-warning'):'badge-danger'">
                    <span class="badge-dot"></span>
                    {{ ch.connected?(ch.enabled?'Aktif':'Dijeda'):'Terputus' }}
                  </span>
                </td>
                <td class="font-semibold">{{ ch.bookings }}</td>
                <td style="color:var(--color-primary);font-weight:700">{{ formatRp(ch.revenue) }}</td>
                <td>{{ ch.commission }}%</td>
                <td>{{ ch.rooms }}</td>
                <td class="text-muted text-sm">{{ ch.lastSync }}</td>
                <td>
                  <div class="flex gap-2">
                    <button class="btn btn-outlined btn-sm" @click="syncCh(ch)">Sync</button>
                    <button class="btn btn-secondary btn-sm" @click="drawer=ch">Setting</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Availability Calendar -->
      <div class="card mb-5">
        <div class="card-header mb-4">
          <div>
            <div class="card-title">Kalender Ketersediaan Kamar</div>
            <div class="card-subtitle">14 hari ke depan — semua channel</div>
          </div>
          <div class="flex gap-2 items-center">
            <span class="badge badge-success"><span class="badge-dot"></span>Tersedia</span>
            <span class="badge badge-primary"><span class="badge-dot"></span>Dipesan</span>
            <span class="badge badge-danger"><span class="badge-dot"></span>Diblokir</span>
          </div>
        </div>
        <div style="overflow-x:auto">
          <div class="avail-grid" :style="{ gridTemplateColumns: 'minmax(150px,1fr) repeat(14, minmax(42px,1fr))' }">
            <div class="avail-cell hd">Tipe Kamar</div>
            <div class="avail-cell hd" v-for="d in calDates" :key="d.f">{{ d.l }}</div>
            <template v-for="r in mockData.roomTypes" :key="r.id">
              <div class="avail-cell" style="background:var(--surface-overlay);border-radius:6px;justify-content:flex-start;padding:0 10px;font-size:12px;font-weight:600;color:var(--text-secondary)">
                {{ r.name }}
              </div>
              <div class="avail-cell" v-for="d in calDates" :key="d.f"
                :class="cellClass(r,d)"
                :title="cellTip(r,d)"
                @click="$emit('showToast', cellTip(r,d), 'info')">
                {{ cellVal(r,d) }}
              </div>
            </template>
          </div>
        </div>
      </div>

      <!-- Revenue Charts -->
      <div class="grid-2 gap-4">
        <div class="card">
          <div class="card-header"><div class="card-title">Revenue per Channel</div></div>
          <canvas id="ch-rev" height="220"></canvas>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Distribusi Booking</div></div>
          <canvas id="ch-dist" height="220"></canvas>
        </div>
      </div>

      <!-- Connect Modal -->
      <transition name="scale">
        <div class="modal-backdrop" v-if="connectModal" @click.self="connectModal=false">
          <div class="modal">
            <div class="modal-header">
              <div class="modal-title">Hubungkan Channel Baru</div>
              <button class="icon-btn" @click="connectModal=false"><span class="material-icons-round">close</span></button>
            </div>
            <div class="modal-body">
              <p class="text-sm text-muted mb-4">Pilih platform OTA dan masukkan kredensial API Anda.</p>
              <div class="form-group">
                <label class="form-label">Platform OTA</label>
                <select class="form-select" v-model="newCh.platform">
                  <option value="">Pilih platform...</option>
                  <option>Traveloka</option><option>Agoda</option><option>Booking.com</option>
                  <option>Expedia</option><option>Airbnb</option><option>Tiket.com</option>
                  <option>Hotels.com</option><option>Trip.com</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">API Key / Hotel ID</label>
                <input class="form-input" v-model="newCh.apiKey" placeholder="Masukkan API key...">
              </div>
              <div class="form-group">
                <label class="form-label">Kode Properti</label>
                <input class="form-input" v-model="newCh.code" placeholder="Kode hotel/properti">
              </div>
              <div class="form-group">
                <label class="form-label">Default Komisi (%)</label>
                <input class="form-input" type="number" v-model="newCh.commission" placeholder="15">
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-ghost" @click="connectModal=false">Batal</button>
              <button class="btn btn-primary" @click="connectCh">
                <span class="material-icons-round">link</span> Hubungkan
              </button>
            </div>
          </div>
        </div>
      </transition>

      <!-- Channel Settings Drawer -->
      <transition name="drawer">
        <div class="side-drawer" v-if="drawer" @click.self="drawer=null">
          <div class="flex items-center justify-between mb-6">
            <div class="card-title">Pengaturan — {{ drawer.name }}</div>
            <button class="icon-btn" @click="drawer=null"><span class="material-icons-round">close</span></button>
          </div>
          <div class="flex items-center gap-3 mb-5">
            <div style="width:52px;height:52px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800" :style="{ background: drawer.bg, color: drawer.color }">{{ drawer.code }}</div>
            <div>
              <div style="font-size:16px;font-weight:700">{{ drawer.name }}</div>
              <span class="badge" :class="drawer.connected?'badge-success':'badge-danger'">{{ drawer.connected?'Terhubung':'Terputus' }}</span>
            </div>
          </div>
          <div class="grid-2 gap-3 mb-5">
            <div class="stat-card" style="padding:14px">
              <div class="stat-value" style="font-size:20px">{{ drawer.bookings }}</div>
              <div class="stat-label">Booking</div>
            </div>
            <div class="stat-card" style="padding:14px">
              <div class="stat-value" style="font-size:18px">{{ formatRp(drawer.revenue) }}</div>
              <div class="stat-label">Revenue</div>
            </div>
          </div>
          <div class="divider mb-5"></div>
          <div class="flex flex-col gap-4">
            <div class="form-group">
              <label class="form-label">Komisi (%)</label>
              <input type="number" class="form-input" :value="drawer.commission">
            </div>
            <div class="form-group">
              <label class="form-label">Kamar Terdaftar</label>
              <input type="number" class="form-input" :value="drawer.rooms">
            </div>
            <div class="form-group">
              <label class="form-label">Markup Tarif (%)</label>
              <input type="number" class="form-input" value="0">
            </div>
            <div class="flex items-center justify-between" style="padding:12px;background:var(--surface-bg);border-radius:var(--radius-md)">
              <div>
                <div class="text-sm font-medium">Auto-Sync Tarif</div>
                <div class="text-xs text-muted">Dorong pembaruan tarif otomatis</div>
              </div>
              <label class="toggle"><input type="checkbox" checked><div class="toggle-track"></div></label>
            </div>
            <div class="flex items-center justify-between" style="padding:12px;background:var(--surface-bg);border-radius:var(--radius-md)">
              <div>
                <div class="text-sm font-medium">Proteksi Overbooking</div>
                <div class="text-xs text-muted">Buffer untuk mencegah konflik</div>
              </div>
              <label class="toggle"><input type="checkbox" checked><div class="toggle-track"></div></label>
            </div>
          </div>
          <div class="divider mt-5 mb-5"></div>
          <div class="flex gap-3">
            <button class="btn btn-outlined flex-1" @click="syncCh(drawer)">
              <span class="material-icons-round">sync</span> Sync Sekarang
            </button>
            <button class="btn btn-primary flex-1" @click="$emit('showToast','Pengaturan disimpan untuk '+drawer.name,'success');drawer=null">
              <span class="material-icons-round">save</span> Simpan
            </button>
          </div>
        </div>
      </transition>
    </div>
  `,
  setup(props, { emit }) {
    const channels = ref(props.mockData.channels.map(c => ({ ...c })));
    const viewMode = ref('grid');
    const drawer = ref(null);
    const connectModal = ref(false);
    const newCh = reactive({ platform: '', apiKey: '', code: '', commission: 15 });

    const activeCount = computed(() => channels.value.filter(c => c.connected && c.enabled).length);
    const totalBookings = computed(() => channels.value.reduce((s, c) => s + c.bookings, 0));
    const totalRevenue = computed(() => channels.value.reduce((s, c) => s + c.revenue, 0));
    const avgCommission = computed(() => {
      const a = channels.value.filter(c => c.connected);
      return a.length ? (a.reduce((s, c) => s + c.commission, 0) / a.length).toFixed(1) : 0;
    });

    const calDates = computed(() => {
      const out = [];
      for (let i = 0; i < 14; i++) {
        const d = new Date(); d.setDate(d.getDate() + i);
        out.push({ f: d.toISOString().split('T')[0], l: d.getDate() + '/' + (d.getMonth() + 1) });
      }
      return out;
    });

    function cellClass(r, d) {
      const idx = (r.id.length * 3 + d.l.length * 7) % 3;
      return idx === 0 ? 'av' : idx === 1 ? 'bk' : (r.available > 2 ? 'av' : 'bk');
    }
    function cellVal(r, d) {
      const c = cellClass(r, d);
      return c === 'av' ? r.available : (r.total - r.available);
    }
    function cellTip(r, d) {
      const c = cellClass(r, d);
      return `${r.name} — ${d.f}: ${c === 'av' ? cellVal(r, d) + ' tersedia' : cellVal(r, d) + ' dipesan'}`;
    }

    function syncCh(ch) {
      ch.lastSync = 'baru saja';
      emit('showToast', `${ch.name} berhasil disinkron`, 'success');
    }
    function syncAll() {
      channels.value.forEach(c => { if (c.connected) c.lastSync = 'baru saja'; });
      emit('showToast', 'Semua channel berhasil disinkronkan!', 'success');
    }
    function toggleCh(ch) {
      emit('showToast', `${ch.name} ${ch.enabled ? 'diaktifkan' : 'dijeda'}`, ch.enabled ? 'success' : 'warning');
    }
    function connectCh() {
      if (!newCh.platform) { emit('showToast', 'Pilih platform terlebih dahulu', 'error'); return; }
      emit('showToast', `${newCh.platform} sedang dihubungkan...`, 'success');
      connectModal.value = false;
      Object.assign(newCh, { platform: '', apiKey: '', code: '', commission: 15 });
    }

    onMounted(() => {
      setChartDefaults();
      const crEl = document.getElementById('ch-rev');
      if (crEl) new Chart(crEl, {
        type: 'bar',
        data: {
          labels: channels.value.map(c => c.name),
          datasets: [{ data: channels.value.map(c => c.revenue / 1000000), backgroundColor: ['#6B704C','#B8977E','#3E2A1F','#C4832A','#4A7C59','#9A9978'], borderRadius: 8, borderWidth: 0 }]
        },
        options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(107,112,76,0.08)' }, ticks: { callback: v => v + 'Jt' } } } }
      });

      const distEl = document.getElementById('ch-dist');
      if (distEl) {
        const active = channels.value.filter(c => c.bookings > 0);
        new Chart(distEl, {
          type: 'doughnut',
          data: { labels: active.map(c => c.name), datasets: [{ data: active.map(c => c.bookings), backgroundColor: ['#6B704C','#B8977E','#3E2A1F','#C4832A','#4A7C59'], borderWidth: 0, hoverOffset: 8 }] },
          options: { responsive: true, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { padding: 16 } } } }
        });
      }
    });

    return { channels, viewMode, drawer, connectModal, newCh, activeCount, totalBookings, totalRevenue, avgCommission, calDates, cellClass, cellVal, cellTip, syncCh, syncAll, toggleCh, connectCh, formatRp };
  }
};

// ── PAGE: Rate Management ─────────────────────────────────────
const PageRates = {
  name: 'PageRates',
  props: ['mockData', 'api'],
  emits: ['showToast'],
  template: `
    <div>
      <div class="page-header">
        <div>
          <h1 class="page-title">Manajemen Tarif</h1>
          <p class="page-subtitle">Kelola dan sinkronisasi tarif kamar ke semua channel OTA</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-outlined">
            <span class="material-icons-round">history</span> Riwayat Tarif
          </button>
          <button class="btn btn-primary" @click="$emit('showToast','Tarif didorong ke semua channel','success')">
            <span class="material-icons-round">sync</span> Dorong Semua Tarif
          </button>
        </div>
      </div>

      <div class="card mb-5">
        <div class="card-header mb-4">
          <div class="card-title">Matriks Tarif Kamar</div>
          <div class="flex gap-3">
            <select class="form-select" style="width:150px">
              <option>Semua Channel</option>
              <option>Traveloka</option><option>Agoda</option><option>Booking.com</option>
            </select>
            <input type="month" class="form-input" value="2026-07" style="width:150px">
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Tipe Kamar</th><th>Tarif Dasar</th><th>Traveloka</th>
                <th>Agoda</th><th>Booking.com</th><th>Direct</th><th>Ketersediaan</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in mockData.roomTypes" :key="r.id">
                <td class="font-semibold">{{ r.name }}</td>
                <td style="color:var(--color-primary);font-weight:700">{{ formatRp(r.baseRate) }}</td>
                <td><input type="number" class="form-input" style="width:100px;padding:5px 8px" :value="Math.round(r.baseRate*1.12)"></td>
                <td><input type="number" class="form-input" style="width:100px;padding:5px 8px" :value="Math.round(r.baseRate*1.15)"></td>
                <td><input type="number" class="form-input" style="width:100px;padding:5px 8px" :value="Math.round(r.baseRate*1.18)"></td>
                <td><input type="number" class="form-input" style="width:100px;padding:5px 8px" :value="r.baseRate"></td>
                <td>
                  <div class="flex items-center gap-2">
                    <span :class="r.available>3?'text-success':r.available>0?'text-warning':'text-danger'" class="font-semibold">{{ r.available }}/{{ r.total }}</span>
                    <div class="progress" style="width:56px"><div class="progress-bar" :class="r.available>3?'':'warning'" :style="{ width: ((r.total-r.available)/r.total*100)+'%' }"></div></div>
                  </div>
                </td>
                <td>
                  <button class="btn btn-primary btn-sm" @click="$emit('showToast','Tarif '+r.name+' diperbarui','success')">
                    <span class="material-icons-round">sync</span> Dorong
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2 gap-4">
        <div class="card">
          <div class="card-header">
            <div class="card-title">Aturan Penetapan Harga Dinamis</div>
            <button class="btn btn-ghost btn-sm" @click="$emit('showToast','Tambah aturan baru','info')">
              <span class="material-icons-round">add</span> Tambah Aturan
            </button>
          </div>
          <div class="flex flex-col gap-2">
            <div v-for="rule in rules" :key="rule.id" class="flex items-center justify-between" style="padding:12px;background:var(--surface-bg);border-radius:var(--radius-md)">
              <div>
                <div class="text-sm font-semibold">{{ rule.name }}</div>
                <div class="text-xs text-muted">{{ rule.cond }}</div>
              </div>
              <div class="flex items-center gap-3">
                <span class="badge" :class="rule.type==='up'?'badge-success':'badge-warning'">{{ rule.val }}</span>
                <label class="toggle"><input type="checkbox" :checked="rule.active" @change="rule.active=!rule.active"><div class="toggle-track"></div></label>
              </div>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Proyeksi Pendapatan</div></div>
          <canvas id="rate-forecast" height="250"></canvas>
        </div>
      </div>
    </div>
  `,
  setup(props, { emit }) {
    const rules = ref([
      { id: 1, name: 'Peak Season Surge', cond: 'Jul–Ags: Hunian > 80%', type: 'up', val: '+25%', active: true },
      { id: 2, name: 'Diskon Last-Minute', cond: '< 24 jam, hunian < 50%', type: 'down', val: '-15%', active: true },
      { id: 3, name: 'Insentif Long Stay', cond: '7+ malam', type: 'down', val: '-10%', active: true },
      { id: 4, name: 'Premium Weekend', cond: 'Jumat–Minggu', type: 'up', val: '+12%', active: false },
      { id: 5, name: 'Rate Korporat', cond: 'Akun korporat terverifikasi', type: 'down', val: '-8%', active: true },
    ]);

    onMounted(() => {
      setChartDefaults();
      const el = document.getElementById('rate-forecast');
      if (el) new Chart(el, {
        type: 'line',
        data: {
          labels: ['Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'],
          datasets: [
            { label: 'Proyeksi', data: [280,320,260,290,340,410], borderColor: '#6B704C', backgroundColor: 'rgba(107,112,76,0.08)', fill: true, tension: 0.4, pointRadius: 4, borderWidth: 2 },
            { label: 'Tahun Lalu', data: [240,275,220,250,310,380], borderColor: '#B8977E', borderDash: [5,5], fill: false, tension: 0.4, pointRadius: 3, borderWidth: 1.5 }
          ]
        },
        options: { responsive: true, plugins: { legend: { labels: { padding: 16 } } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(107,112,76,0.08)' }, ticks: { callback: v => v + 'Jt' } } } }
      });
    });

    return { rules, formatRp };
  }
};

// ── PAGE: Bookings ────────────────────────────────────────────
const PageBookings = {
  name: 'PageBookings',
  props: ['mockData', 'api'],
  emits: ['showToast'],
  template: `
    <div>
      <div class="page-header">
        <div>
          <h1 class="page-title">Reservasi</h1>
          <p class="page-subtitle">Semua reservasi lintas channel</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" @click="$emit('showToast','Form reservasi baru dibuka','info')">
            <span class="material-icons-round">add</span> Reservasi Baru
          </button>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="card-title">Daftar Reservasi Aktif</div>
          <div class="flex gap-3">
            <select class="form-select" style="width:150px">
              <option>Semua Channel</option>
              <option>Traveloka</option><option>Agoda</option><option>Direct</option>
            </select>
            <select class="form-select" style="width:130px">
              <option>Semua Status</option>
              <option>Confirmed</option><option>Checked-in</option><option>Pending</option>
            </select>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID Booking</th><th>Tamu</th><th>Tipe Kamar</th><th>Check-in</th>
                <th>Check-out</th><th>Channel</th><th>Status</th><th>Total</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="b in bookings" :key="b.id">
                <td style="color:var(--color-primary);font-weight:700">#{{ b.id }}</td>
                <td class="font-semibold">{{ b.guest }}</td>
                <td class="text-muted">{{ b.room }}</td>
                <td>{{ b.ci }}</td>
                <td>{{ b.co }}</td>
                <td><span class="badge badge-neutral">{{ b.ch }}</span></td>
                <td><span class="badge" :class="b.sc">{{ b.status }}</span></td>
                <td class="font-semibold">{{ formatRp(b.total) }}</td>
                <td>
                  <div class="flex gap-2">
                    <button class="btn btn-ghost btn-sm" @click="$emit('showToast','Membuka booking #'+b.id,'info')">Detail</button>
                    <button class="btn btn-success-soft btn-sm" @click="$emit('showToast','Check-in diproses','success')" v-if="b.status==='Confirmed'">Check-in</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  setup(props, { emit }) {
    const bookings = [
      { id: 'BK-2601', guest: 'Arjuna Mahardhika', room: 'Presidential Villa', ci: '2026-07-01', co: '2026-07-13', ch: 'Direct', status: 'Confirmed', sc: 'badge-success', total: 14400000 },
      { id: 'BK-2602', guest: 'Budi Santoso', room: 'Villa Suite', ci: '2026-06-12', co: '2026-06-15', ch: 'Direct', status: 'Checked-in', sc: 'badge-primary', total: 8100000 },
      { id: 'BK-2603', guest: 'Tom Richardson', room: 'Joglo Suite', ci: '2026-07-04', co: '2026-07-09', ch: 'Traveloka', status: 'Pending', sc: 'badge-warning', total: 7200000 },
      { id: 'BK-2604', guest: 'Siti Rahayu', room: 'Deluxe Room', ci: '2026-06-20', co: '2026-06-23', ch: 'Agoda', status: 'Confirmed', sc: 'badge-success', total: 4800000 },
      { id: 'BK-2605', guest: 'Takeshi Nakamura', room: 'Joglo Suite', ci: '2026-06-25', co: '2026-07-03', ch: 'Traveloka', status: 'Confirmed', sc: 'badge-success', total: 9600000 },
      { id: 'BK-2606', guest: 'Dewi Kusuma', room: 'Superior Room', ci: '2026-06-18', co: '2026-06-20', ch: 'Tiket.com', status: 'Cancelled', sc: 'badge-danger', total: 2200000 },
    ];
    return { bookings, formatRp };
  }
};

// ── PAGE: Coming Soon ─────────────────────────────────────────
const PageSoon = {
  name: 'PageSoon',
  props: ['mockData', 'api', 'pageLabel'],
  emits: ['navigate'],
  template: `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60vh;text-align:center">
      <div style="width:72px;height:72px;background:var(--color-primary-subtle);border:2px solid var(--surface-border);border-radius:20px;display:flex;align-items:center;justify-content:center;margin-bottom:24px">
        <span class="material-icons-round" style="font-size:32px;color:var(--color-primary)">construction</span>
      </div>
      <h2 style="font-size:20px;font-weight:800;margin-bottom:8px;color:var(--text-primary)">Segera Hadir</h2>
      <p style="color:var(--text-muted);max-width:380px;line-height:1.7;font-size:13px">
        Modul <strong>{{ pageLabel }}</strong> sedang dalam pengembangan. CRM dan Channel Manager sudah siap digunakan.
      </p>
      <div class="flex gap-3 mt-6">
        <button class="btn btn-outlined" @click="$emit('navigate','crm')">
          <span class="material-icons-round">people</span> Buka CRM
        </button>
        <button class="btn btn-primary" @click="$emit('navigate','channels')">
          <span class="material-icons-round">hub</span> Channel Manager
        </button>
      </div>
    </div>
  `
};

// ── ROOT APP ──────────────────────────────────────────────────
const App = {
  name: 'App',
  components: { SidebarComp, TopbarComp, PageDashboard, PageCRM, PageChannels, PageRates, PageBookings, PageSoon },
  template: `
    <div style="display:flex;height:100vh;overflow:hidden">
      <sidebar-comp
        :current-page="page"
        :collapsed="sidebarCollapsed"
        @navigate="goTo"
        @toggle="sidebarCollapsed=!sidebarCollapsed"
      />
      <div class="main-area">
        <topbar-comp :page-title="pageTitle" @show-toast="toast" />
        <main class="page-content">
          <transition name="slide" mode="out-in">
            <component
              :is="pageComp"
              :key="page"
              :mock-data="MOCK"
              :api="api"
              :page-label="pageTitle"
              @show-toast="toast"
              @navigate="goTo"
            />
          </transition>
        </main>
      </div>

      <!-- Toasts -->
      <div class="toast-container">
        <transition-group name="slide">
          <div v-for="t in toasts" :key="t.id" class="toast" :class="t.type">
            <span class="material-icons-round" style="font-size:17px;flex-shrink:0;color:inherit"
              :style="{ color: t.type==='success'?'var(--color-success)':t.type==='error'?'var(--color-danger)':t.type==='warning'?'var(--color-warning)':'var(--color-primary)' }">
              {{ {success:'check_circle',error:'error',warning:'warning',info:'info'}[t.type] }}
            </span>
            <span class="toast-msg">{{ t.msg }}</span>
            <button class="icon-btn" style="width:22px;height:22px;flex-shrink:0" @click="closeToast(t.id)">
              <span class="material-icons-round" style="font-size:14px">close</span>
            </button>
          </div>
        </transition-group>
      </div>
    </div>
  `,
  setup() {
    const page = ref('crm');
    const sidebarCollapsed = ref(false);
    const toasts = ref([]);
    let tid = 0;

    const pages = {
      dashboard:    { title: 'Dashboard',          comp: 'PageDashboard' },
      crm:          { title: 'CRM',                comp: 'PageCRM' },
      bookings:     { title: 'Reservasi',          comp: 'PageBookings' },
      channels:     { title: 'Channel Manager',   comp: 'PageChannels' },
      rates:        { title: 'Manajemen Tarif',    comp: 'PageRates' },
      frontoffice:  { title: 'Front Office',       comp: 'PageSoon' },
      housekeeping: { title: 'Housekeeping',       comp: 'PageSoon' },
      pos:          { title: 'POS F&B',            comp: 'PageSoon' },
      billing:      { title: 'Billing',            comp: 'PageSoon' },
      ledger:       { title: 'Buku Besar',         comp: 'PageSoon' },
    };

    const pageTitle = computed(() => pages[page.value]?.title || 'Dashboard');
    const pageComp = computed(() => pages[page.value]?.comp || 'PageDashboard');

    function goTo(p) { page.value = p; }

    function toast(msg, type = 'info') {
      const id = ++tid;
      toasts.value.push({ id, msg, type });
      setTimeout(() => closeToast(id), 4000);
    }

    function closeToast(id) {
      const i = toasts.value.findIndex(t => t.id === id);
      if (i !== -1) toasts.value.splice(i, 1);
    }

    return { page, sidebarCollapsed, toasts, pageTitle, pageComp, goTo, toast, closeToast, MOCK, api };
  }
};

// ── MOUNT ──────────────────────────────────────────────────────
const app = createApp(App);
app.mount('#app');

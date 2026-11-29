const APP_NAME = 'KlaVex';
const PERSONNEL = { user: 'admin', pass: 'admin123' };
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const ymd = (daysAgo = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toLocaleDateString('en-CA');
};

const DB = {
  students: [
    { sid: '2023-00020-BN-0', name: 'Candice Valdecanas',           section: 'BSIT 4-1',  registered: true },
    { sid: '2023-00073-BN-0', name: 'John Gabriel Victoriano',      section: 'BSIT 4-1',  registered: true },
    { sid: '2023-00216-BN-0', name: 'Pauleen Fraxene Buenaventura', section: 'BSIT 4-1',  registered: true },
    { sid: '2023-00494-BN-0', name: 'Rachelle Ann Yia',             section: 'BSCPE 4-1', registered: true },
    { sid: '2023-00475-BN-0', name: 'Karel Mirana',                 section: 'BSCPE 4-1', registered: true },
    { sid: '2023-00428-BN-0', name: 'Frinna Mae Candelaria',        section: 'BSCPE 4-1', registered: true },
    { sid: '2023-00123-BN-0', name: 'Rose Panagsagan',              section: 'BSCPE 4-1', registered: false }
  ],
  rooms: [
    
    { id: 'R101',  name: 'Room 101',         type: 'Classroom',  available: true },
    { id: 'R102',  name: 'Room 102',         type: 'Classroom',  available: true },
    { id: 'R103',  name: 'Room 103',         type: 'Classroom',  available: false },
    { id: 'CL104', name: 'Computer Lab 104', type: 'Laboratory', available: true },
    { id: 'CL105', name: 'Computer Lab 105', type: 'Laboratory', available: false },

    
    { id: 'R201',  name: 'Room 201',         type: 'Classroom',  available: true },
    { id: 'R202',  name: 'Room 202',         type: 'Classroom',  available: false },
    { id: 'R203',  name: 'Room 203',         type: 'Classroom',  available: true },
    { id: 'CL204', name: 'Computer Lab 204', type: 'Laboratory', available: true },
    { id: 'CL205', name: 'Computer Lab 205', type: 'Laboratory', available: false },

    { id: 'R301',  name: 'Room 301',         type: 'Classroom',  available: true },
    { id: 'R302',  name: 'Room 302',         type: 'Classroom',  available: true },
    { id: 'R303',  name: 'Room 303',         type: 'Classroom',  available: false },
    { id: 'CL304', name: 'Computer Lab 304', type: 'Laboratory', available: true },
    { id: 'CL305', name: 'Computer Lab 305', type: 'Laboratory', available: false },

    { id: 'R401',  name: 'Room 401',         type: 'Classroom',  available: true },
    { id: 'R402',  name: 'Room 402',         type: 'Classroom',  available: false },
    { id: 'R403',  name: 'Room 403',         type: 'Classroom',  available: true },
    { id: 'CL404', name: 'Computer Lab 404', type: 'Laboratory', available: true },
    { id: 'CL405', name: 'Computer Lab 405', type: 'Laboratory', available: false }
  ],
  accessories: [
    { id: 'A1', name: 'HDMI cable',     total: 5, available: true },
    { id: 'A2', name: 'TV remote',      total: 3, available: true },
    { id: 'A3', name: 'Extension cord', total: 2, available: false }
  ],
  schedules: [

    { id: 1, room: 'R101',  section: 'BSIT 4-1', day: 'Mon', start: '8:00 AM',  end: '10:30 AM' },
    { id: 2, room: 'CL104', section: 'BSIT 4-1', day: 'Tue', start: '1:00 PM',  end: '4:00 PM' },
    { id: 3, room: 'R201',  section: 'BSIT 4-1', day: 'Wed', start: '9:30 AM',  end: '12:00 PM' },
    { id: 4, room: 'CL304', section: 'BSIT 4-1', day: 'Thu', start: '5:00 PM',  end: '8:00 PM' },

    { id: 5, room: 'R102',  section: 'BSCPE 4-1', day: 'Tue', start: '8:30 AM',  end: '11:00 AM' },
    { id: 6, room: 'R203',  section: 'BSCPE 4-1', day: 'Wed', start: '2:00 PM',  end: '4:30 PM' },
    { id: 7, room: 'CL204', section: 'BSCPE 4-1', day: 'Thu', start: '10:30 AM', end: '1:00 PM' },
    { id: 8, room: 'CL404', section: 'BSCPE 4-1', day: 'Fri', start: '5:00 PM',  end: '8:00 PM' }
  ],
  reqs: [
    { id: 'TX-0001', sid: '2023-00494-BN-0', name: 'Rachelle Ann Yia', room: 'R203', acc: ['HDMI cable'],
      status: 'approved', kioskState: 'ACTIVE BORROWING', returned: false, date: ymd(1), time: '7:40 AM', code: 'KT-7K2Q9',
      qrWindow: '1:30 PM – 5:00 PM (30 mins before to 30 mins after class)' },
    { id: 'TX-0002', sid: '2023-00020-BN-0', name: 'Candice Valdecanas', room: 'CL204', acc: [],
      status: 'pending', kioskState: '', returned: false, date: ymd(0), time: '8:05 AM',
      note: 'Schedule does not match – Forwarded to Authorized Personnel review' },
    { id: 'TX-0003', sid: '2023-00475-BN-0', name: 'Karel Mirana', room: 'CL204', acc: ['TV remote'],
      status: 'approved', kioskState: 'RETURNED', returned: true, date: ymd(3), time: '1:10 PM', code: 'KT-3M8D1',
      qrWindow: '10:00 AM – 1:30 PM (30 mins before to 30 mins after class)' },
    { id: 'TX-0004', sid: '2023-00123-BN-0', name: 'Rose Panagsagan', room: 'R101', acc: [],
      status: 'rejected', kioskState: '', returned: false, date: ymd(2), time: '9:15 AM',
      note: 'INVALID: Student ID number is not registered.' },
    { id: 'TX-0005', sid: '2023-00073-BN-0', name: 'John Gabriel Victoriano', room: 'CL104', acc: ['HDMI cable'],
      status: 'approved', kioskState: 'RETURNED', returned: true, date: ymd(5), time: '12:50 PM', code: 'KT-9X4B2',
      qrWindow: '12:30 PM – 4:30 PM (30 mins before to 30 mins after class)' }
  ],
  reports: [
    {
      id: 'RP-001',
      sid: '2023-00494-BN-0',
      name: 'Rachelle Ann Yia',
      category: 'Kiosk Door Did Not Auto-Open',
      room: 'Room 203',
      message: 'Scanned my QR code at the kiosk for Room 203, status updated but the compartment door did not auto-open.',
      date: ymd(0),
      time: '8:15 AM',
      read: false,
      studentUnread: false,
      resolved: false,
      replies: []
    }
  ]
};

const S = {
  route: 'home',
  student: null,
  personnel: false,
  last: null,
  lastChecks: [],
  edit: null,
  q: '',
  filter: 'all',
  period: 'daily',
  detail: null,
  reportOpen: false
};

const v = (id) => document.getElementById(id).value.trim();

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const LABEL = {
  approved: 'Approved',
  pending: 'For Personnel Review',
  rejected: 'Rejected',
  borrowed: 'Active Borrowing',
  returned: 'Returned',
  exception: 'Return Exception'
};

const badge = (kind, label) => `<span class="badge b-${kind}">${label || LABEL[kind] || kind}</span>`;

const roomOf = (id) => DB.rooms.find((r) => r.id === id);
const rname = (id) => (roomOf(id) ? roomOf(id).name : id);

const keyOut = (roomId) =>
  DB.reqs.some((r) => r.room === roomId && r.status === 'approved' && !r.returned);

const isFree = (room) => room.available && !keyOut(room.id);

const accBorrowedCount = (accName) =>
  DB.reqs.filter((r) => r.status === 'approved' && !r.returned && r.acc.includes(accName)).length;

const accAvailableCount = (acc) => {
  if (!acc.available) return 0;
  return Math.max(0, (acc.total || 0) - accBorrowedCount(acc.name));
};

const isAccFree = (acc) => acc.available && accAvailableCount(acc) > 0;

const unreturned = (sid) =>
  DB.reqs.filter((r) => r.sid === sid && r.status === 'approved' && !r.returned);

const txStatus = (r) => {
  if (r.kioskState === 'RETURN EXCEPTION') return 'exception';
  if (r.status === 'approved') return r.returned ? 'returned' : 'borrowed';
  return r.status;
};

const newTx = () => 'TX-' + String(DB.reqs.length + 1).padStart(4, '0');
const newRp = () => 'RP-' + String(DB.reports.length + 1).padStart(3, '0');
const newCode = () => 'KT-' + Math.random().toString(36).slice(2, 7).toUpperCase();

function parseClockToMinutes(timeStr) {
  if (!timeStr) return null;
  const raw = String(timeStr).trim();

  const ampmMatch = raw.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (ampmMatch) {
    let h = parseInt(ampmMatch[1], 10);
    const m = parseInt(ampmMatch[2], 10);
    const mer = ampmMatch[3].toUpperCase();
    if (h < 1 || h > 12 || m < 0 || m > 59) return null;
    if (mer === 'AM') h = h === 12 ? 0 : h;
    else h = h === 12 ? 12 : h + 12;
    return h * 60 + m;
  }

  const hmMatch = raw.match(/^(\d{1,2}):(\d{2})$/);
  if (hmMatch) {
    const h = parseInt(hmMatch[1], 10);
    const m = parseInt(hmMatch[2], 10);
    if (h < 0 || h > 23 || m < 0 || m > 59) return null;
    return h * 60 + m;
  }

  return null;
}

function formatMinutes12(mins) {
  const norm = ((mins % 1440) + 1440) % 1440;
  const h24 = Math.floor(norm / 60);
  const m = norm % 60;
  const mer = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${mer}`;
}

function fmtTimeAmPm(timeStr) {
  const mins = parseClockToMinutes(timeStr);
  return mins === null ? esc(timeStr) : formatMinutes12(mins);
}

function shiftMinutes(timeStr, mins) {
  const base = parseClockToMinutes(timeStr);
  if (base === null) return fmtTimeAmPm(timeStr);
  return formatMinutes12(base + mins);
}

function getQrWindow(roomId, section) {
  const sched = DB.schedules.find((s) => s.room === roomId && s.section === section);
  if (!sched) return '30 mins before class until 30 mins after class';
  return `${shiftMinutes(sched.start, -30)} – ${shiftMinutes(sched.end, 30)} (30 mins before to 30 mins after class)`;
}

function isScheduleActiveNow(roomId, section, now = new Date()) {
  const currentDay = DAYS[now.getDay()];
  const nowMins = now.getHours() * 60 + now.getMinutes();

  return DB.schedules.some((s) => {
    if (s.room !== roomId || s.section !== section) return false;
    if (s.day !== currentDay) return false;
    const startMins = parseClockToMinutes(s.start);
    const endMins = parseClockToMinutes(s.end);
    if (startMins === null || endMins === null) return false;
    return nowMins >= startMins - 30 && nowMins <= endMins + 30;
  });
}

function toast(message) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

const table = (heads, rows, bodyId = '', stack = true) => `
  <div class="wrap${stack ? ' stackable' : ''}">
    <table>
      <thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody ${bodyId ? `id="${bodyId}"` : ''}>
        ${rows || `<tr><td colspan="${heads.length}">Nothing here yet.</td></tr>`}
      </tbody>
    </table>
  </div>`;

const tr = (cells) => `<tr>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`;

const cards = (list) => `
  <div class="cards">
    ${list.map(([n, l]) => `<div class="card"><b>${n}</b><span>${l}</span></div>`).join('')}
  </div>`;

const QRGen = (() => {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  const gfMul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

  function rsPoly(ecLen) {
    let g = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(g.length + 1).fill(0);
      for (let j = 0; j < g.length; j++) {
        next[j] ^= g[j];
        next[j + 1] ^= gfMul(g[j], EXP[i]);
      }
      g = next;
    }
    return g;
  }

  function rsEncode(data, ecLen) {
    const gen = rsPoly(ecLen);
    const res = new Array(data.length + ecLen).fill(0);
    for (let i = 0; i < data.length; i++) res[i] = data[i];
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  function buildMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    const ver = bytes.length <= 52 ? 3 : 4;
    const size = ver === 3 ? 29 : 33;
    const dataCap = ver === 3 ? 55 : 80;
    const ecLen = ver === 3 ? 15 : 20;
    const alignPos = ver === 3 ? 22 : 26;

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    for (const b of bytes) pushBits(b, 8);
    pushBits(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      codewords.push(byte);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (codewords.length < dataCap) codewords.push(pads[p++ % 2]);

    const fullCodewords = codewords.concat(rsEncode(codewords, ecLen));
    const mod = Array.from({ length: size }, () => new Int8Array(size));
    const res = Array.from({ length: size }, () => new Uint8Array(size));

    const setMod = (r, c, dark) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        mod[r][c] = dark ? 1 : -1;
        res[r][c] = 1;
      }
    };

    const placeFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const inBox = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const dark = inBox && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
          setMod(r0 + r, c0 + c, dark);
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const dark = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
        setMod(alignPos + r, alignPos + c, dark);
      }
    }

    for (let i = 8; i < size - 8; i++) {
      if (!res[6][i]) setMod(6, i, i % 2 === 0);
      if (!res[i][6]) setMod(i, 6, i % 2 === 0);
    }

    setMod(size - 8, 8, true);
    for (let i = 0; i <= 8; i++) {
      if (!res[8][i]) res[8][i] = 1;
      if (!res[i][8]) res[i][8] = 1;
    }
    for (let i = 0; i < 8; i++) {
      res[size - 1 - i][8] = 1;
      if (i < 7) res[8][size - 1 - i] = 1;
    }

    const allBits = [];
    for (const cw of fullCodewords) {
      for (let b = 7; b >= 0; b--) allBits.push((cw >>> b) & 1);
    }

    let bitIdx = 0;
    let up = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const r = up ? size - 1 - i : i;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!res[r][c]) {
            const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
            const masked = bit ^ (((r + c) % 2 === 0) ? 1 : 0);
            mod[r][c] = masked ? 1 : -1;
          }
        }
      }
      up = !up;
    }

    const fmt = 0x77c4;
    const fBits = [];
    for (let i = 14; i >= 0; i--) fBits.push((fmt >>> i) & 1);

    const c1 = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    const c2 = [
      [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8],
      [size - 5, 8], [size - 6, 8], [size - 7, 8], [8, size - 8],
      [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4],
      [8, size - 3], [8, size - 2], [8, size - 1]
    ];
    for (let i = 0; i < 15; i++) {
      mod[c1[i][0]][c1[i][1]] = fBits[i] ? 1 : -1;
      mod[c2[i][0]][c2[i][1]] = fBits[i] ? 1 : -1;
    }

    return mod;
  }

  function toCanvas(text, pxSize = 170) {
    const matrix = buildMatrix(text);
    const count = matrix.length;
    const quiet = 2;
    const total = count + quiet * 2;
    const scale = Math.max(4, Math.floor(pxSize / total));
    const dim = total * scale;

    const canvas = document.createElement('canvas');
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, dim, dim);

    ctx.fillStyle = '#1A0D10';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (matrix[r][c] === 1) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    return canvas;
  }

  return { toCanvas };
})();

function studentReportWidget() {
  if (!S.student || !S.route.startsWith('s-')) return '';

  const u = S.student;
  const myReports = DB.reports.filter((rp) => rp.sid === u.sid).slice().reverse();
  const unreadReplies = myReports.filter((rp) => rp.studentUnread).length;

  const roomOptions = DB.rooms.map((r) => `<option value="${esc(r.name)}">${esc(r.name)}</option>`).join('');

  const reportCards = myReports.map((rp) => {
    const repliesHtml = rp.replies.length
      ? rp.replies.map((rep) => `
          <div class="reply-box">
            <div class="reply-meta"><strong>Authorized Personnel</strong> · ${rep.date} ${rep.time}</div>
            <div>${esc(rep.text)}</div>
          </div>
        `).join('')
      : `<div class="hint" style="margin-top:8px">Waiting for Authorized Personnel response...</div>`;

    return `
      <div class="report-item">
        <div class="row" style="justify-content:space-between">
          <div>
            <strong>${rp.id}</strong> · <span class="badge b-rejected">${esc(rp.category)}</span>
            ${rp.room ? `<span class="chip" style="margin-left:6px">${esc(rp.room)}</span>` : ''}
          </div>
          <div>${rp.resolved ? badge('approved', 'Resolved') : badge('pending', 'Open')}</div>
        </div>
        <p style="margin:8px 0 4px;font-size:14px">${esc(rp.message)}</p>
        <div class="hint" style="margin-top:0">Submitted: ${rp.date} ${rp.time}</div>
        ${repliesHtml}
      </div>`;
  }).join('');

  return `
    <button class="fab-report" data-act="open-report" title="Report a Kiosk / Door Problem">
      <span>Report a Problem</span>
      ${unreadReplies > 0 ? `<span class="notif-badge">${unreadReplies}</span>` : ''}
    </button>

    ${S.reportOpen ? `
      <div class="modal-backdrop" data-act="close-report-bg">
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="rp-title">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h2 id="rp-title">Report a Kiosk / Door Problem</h2>
            <button class="btn ghost sm" data-act="close-report">Close</button>
          </div>
          <p class="hint" style="margin-top:0">
            Did the kiosk compartment door fail to auto-open? Send a report below so Authorized Personnel can assist and reply immediately.
          </p>

          <div class="form-grid">
            <div>
              <label for="rp-cat">Issue Type</label>
              <select id="rp-cat">
                <option value="Kiosk Door Did Not Auto-Open">Kiosk Door Did Not Auto-Open</option>
                <option value="Kiosk Door Stuck / Won't Lock">Kiosk Door Stuck / Won't Lock</option>
                <option value="QR Scanner / Kiosk Error">QR Scanner / Kiosk Error</option>
                <option value="Missing / Damaged Key or Equipment">Missing / Damaged Key or Equipment</option>
                <option value="Other Issue">Other Issue</option>
              </select>
            </div>
            <div>
              <label for="rp-room">Compartment / Room</label>
              <select id="rp-room">
                ${roomOptions}
                <option value="General Kiosk">General Kiosk</option>
              </select>
            </div>
          </div>

          <label for="rp-msg">Details / Message</label>
          <textarea id="rp-msg" rows="3" placeholder="Example: Scanned my QR code for Room 203, but the compartment door did not auto-open..."></textarea>

          <div class="row" style="margin-top:14px">
            <button class="btn" data-act="submit-report">Send Report to Personnel</button>
          </div>

          ${myReports.length ? `
            <div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--line)">
              <h3 style="font-size:16px;margin-bottom:10px">Your Reports & Personnel Replies</h3>
              <div class="report-list">${reportCards}</div>
            </div>
          ` : ''}
        </div>
      </div>
    ` : ''}`;
}

function home() {
  return `
    <section class="hero">
      <h1>${APP_NAME}: Room keys, without the paperwork.</h1>
      <p>
        Request a room key or equipment online, get checked automatically,
        and pick it up with a QR code at the kiosk. No logbooks, no ID deposits.
      </p>
      <div class="cta">
        <button class="btn gold lg" data-go="student-info">Student Portal</button>
        <button class="btn ghost lg" data-go="personnel-login">Authorized Personnel</button>
      </div>
    </section>

    <section class="about" id="about">
      <h2>About ${APP_NAME}</h2>
      <p class="lead">
        ${APP_NAME} is a web-based room key and equipment borrowing system for
        PUP Biñan Campus. It checks every request against registration,
        unreturned items, key availability, class schedule, and equipment availability.
      </p>
      <div class="steps">
        <div class="panel"><b>1</b><h3>Request</h3><p class="hint">Log in with your Student ID, then choose a room key and/or equipment.</p></div>
        <div class="panel"><b>2</b><h3>Auto-Verify</h3><p class="hint">System checks unreturned items, key availability, schedule, and equipment.</p></div>
        <div class="panel"><b>3</b><h3>Scan QR at Kiosk</h3><p class="hint">Present your Transaction QR at the kiosk to unlock the compartment.</p></div>
      </div>
    </section>`;
}

function studentInfo() {
  return `
    <div class="panel auth-box">
      <h1 style="font-size:28px">Student Portal</h1>
      <p class="lead" style="margin-bottom:0">Log in using your registered Student ID number.</p>

      <label for="nm">Student name</label>
      <input id="nm" type="text" autocomplete="name" placeholder="Name">

      <label for="sid">Student ID number</label>
      <input id="sid" type="text" placeholder="Student ID">

      <div class="row" style="margin-top:18px">
        <button class="btn" data-act="login-student">Log In</button>
        <button class="btn ghost" data-go="home">Back</button>
      </div>
    </div>`;
}

function sDashboard() {
  const u = S.student;
  const mine = DB.reqs.filter((r) => r.sid === u.sid).slice().reverse();
  const borrowed = mine.filter((r) => txStatus(r) === 'borrowed');
  const pending = mine.filter((r) => r.status === 'pending');
  const unreadReplies = DB.reports.filter((rp) => rp.sid === u.sid && rp.studentUnread);

  const roomRows = DB.rooms.map((r) =>
    tr([r.name, r.type, isFree(r) ? badge('approved', 'Available') : badge('rejected', 'Not available')])
  ).join('');

  const accRows = DB.accessories.map((a) => {
    const avail = accAvailableCount(a);
    return tr([
      a.name,
      `${avail} / ${a.total} left`,
      isAccFree(a) ? badge('approved', `${avail} Available`) : badge('rejected', 'Out of stock')
    ]);
  }).join('');

  const miniRows = (list) => list.map((r) =>
    tr([r.id, rname(r.room), `${r.date} ${r.time}`, badge(txStatus(r))])
  ).join('');

  return `
    <div class="row" style="justify-content:space-between">
      <div>
        <h1>Welcome, ${esc(u.name.split(' ')[0])}</h1>
        <p class="lead" style="margin-bottom:0">${esc(u.name)} · ${u.sid} · ${esc(u.section)}</p>
      </div>
      <button class="btn lg" data-act="start-borrowing">Borrowing Request</button>
    </div>

    ${unreadReplies.length > 0 ? `
      <div class="alert-banner" style="background:var(--okbg);color:var(--ok);border-color:var(--ok)">
        <span><strong>New Reply from Authorized Personnel:</strong> Your problem report (${unreadReplies.map((r) => r.id).join(', ')}) has a response.</span>
        <button class="btn ok sm" data-act="open-report">View Reply</button>
      </div>` : ''}

    ${borrowed.length > 0 ? `
      <div class="alert-banner">
        <span><strong>Notice:</strong> You still have unreturned items (${borrowed.map((b) => rname(b.room)).join(', ')}). Return them at the kiosk before making a new request.</span>
      </div>` : ''}

    ${cards([[borrowed.length, 'Active borrowings'], [pending.length, 'For personnel review']])}

    <h2>Available rooms and equipment</h2>
    <div class="panel resource-box">
      <div class="resource-grid">
        <div>
          <h3 class="sub-heading">Room Keys</h3>
          ${table(['Room', 'Type', 'Key'], roomRows, '', false)}
        </div>
        <div>
          <h3 class="sub-heading">Equipment / Accessories</h3>
          ${table(['Equipment', 'Stock', 'Status'], accRows, '', false)}
        </div>
      </div>
    </div>

    <h2 class="sec">Current borrowing status</h2>
    ${table(['Transaction', 'Room', 'Date', 'Status'], miniRows(borrowed))}

    <h2 class="sec">Pending personnel review</h2>
    ${table(['Transaction', 'Room', 'Date', 'Status'], miniRows(pending))}

    <h2 class="sec">Previous transactions</h2>
    ${table(['Transaction', 'Room', 'Date', 'Status'], miniRows(mine.slice(0, 5)))}
    <button class="btn ghost" data-go="s-history">View full history</button>`;
}

function roomInfo(id) {
  const r = roomOf(id);
  if (!r) return '';
  const sched = DB.schedules.filter((x) => x.room === id)
    .map((x) => `${x.section} · ${x.day} ${fmtTimeAmPm(x.start)} – ${fmtTimeAmPm(x.end)}`).join('; ');
  return `
    <b>${r.name}</b> · ${r.type}<br>
    Key: ${isFree(r) ? badge('approved', 'Available') : badge('rejected', 'Not available')}<br>
    <span class="hint">Scheduled: ${sched || 'No class schedule yet'}</span>`;
}

function sRequest() {
  const freeRooms = DB.rooms.filter(isFree);

  const roomOptions = freeRooms.length
    ? freeRooms.map((r) => `<option value="${r.id}">${r.name} (${r.type})</option>`).join('')
    : '<option value="" disabled selected>No available rooms right now</option>';

  const accBoxes = DB.accessories.map((a) => {
    const avail = accAvailableCount(a);
    const ok = isAccFree(a);
    return `<label class="chk ${ok ? '' : 'disabled'}" ${ok ? '' : 'aria-disabled="true"'}>
      <input type="checkbox" name="acc" value="${esc(a.name)}" ${ok ? '' : 'disabled'}>
      <span class="chk-name">${esc(a.name)}</span>
      <span class="badge ${ok ? 'b-approved' : 'b-rejected'}">
        ${ok ? `${avail} available` : 'Out of stock'}
      </span>
    </label>`;
  }).join('');

  return `
    <div class="center-box">
      <h1>Borrowing request</h1>
      <p class="lead">Choose the requested room key and/or equipment.</p>
      <div class="panel">
        <label for="room">Room or laboratory (key)</label>
        <select id="room" ${freeRooms.length ? '' : 'disabled'}>${roomOptions}</select>
        <div id="info" class="hint" style="margin-top:12px">
          ${freeRooms.length ? roomInfo(freeRooms[0].id) : 'All room keys are currently unavailable.'}
        </div>

        <label>Added equipment / accessories</label>
        ${accBoxes}

        <div class="row" style="margin-top:18px">
          <button class="btn" data-act="submit-request" ${freeRooms.length ? '' : 'disabled'}>Submit Borrowing Request</button>
          <button class="btn ghost" data-go="s-dashboard">Cancel</button>
        </div>
      </div>
    </div>`;
}

function submitRequest() {
  const u = S.student;
  const roomId = v('room');
  const room = roomOf(roomId);
  if (!room) return toast('Please select an available room.');
  const acc = [...document.querySelectorAll('[name=acc]:checked:not(:disabled)')].map((c) => c.value);

  const hasUnreturned = unreturned(u.sid).length > 0;
  const keyAvailable = isFree(room);
  const hasSectionRoomSched = DB.schedules.some((s) => s.room === roomId && s.section === u.section);
  const scheduleMatches = isScheduleActiveNow(roomId, u.section);
  const equipmentAvailable = acc.every((name) => {
    const item = DB.accessories.find((a) => a.name === name);
    return item && isAccFree(item);
  });

  const checks = [
    { label: 'No unreturned items',            ok: !hasUnreturned },
    { label: 'Key available',                  ok: keyAvailable },
    { label: 'Schedule matches (day & time)',  ok: scheduleMatches },
    { label: 'Added equipment/s available',    ok: equipmentAvailable }
  ];

  const req = {
    id: newTx(), sid: u.sid, name: u.name, room: roomId, acc,
    returned: false, kioskState: '', date: ymd(0),
    time: new Date().toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' })
  };

  if (hasUnreturned) {
    req.status = 'rejected';
    req.note = 'YOU STILL HAVE UNRETURNED ITEMS';
  } else if (!keyAvailable) {
    req.status = 'pending';
    req.note = 'Key not available – Forwarded to Authorized Personnel review';
  } else if (!scheduleMatches) {
    req.status = 'pending';
    req.note = hasSectionRoomSched
      ? 'Outside scheduled day/time window – Forwarded to Authorized Personnel review'
      : 'Schedule does not match – Forwarded to Authorized Personnel review';
  } else if (!equipmentAvailable) {
    req.status = 'pending';
    req.note = 'Added equipment unavailable (0 left) – Forwarded to Authorized Personnel review';
  } else {
    req.status = 'approved';
    req.code = newCode();
    req.qrWindow = getQrWindow(roomId, u.section);
  }

  DB.reqs.push(req);
  S.last = req;
  S.lastChecks = checks;
  go('s-status');
}

function sStatus() {
  const r = S.last;
  if (!r) return '<p>No request yet.</p><button class="btn" data-act="start-borrowing">Make a request</button>';

  const checkList = S.lastChecks.map((c) =>
    `<li><span class="${c.ok ? 'y' : 'n'}">${c.ok ? '✓' : '✗'}</span> ${c.label}</li>`
  ).join('');

  const message = {
    approved: 'Request approved! You can now open and generate your Transaction QR.',
    pending:  'Forwarded to Authorized Personnel review. Please wait for approval.',
    rejected: esc(r.note || 'Request rejected.')
  }[r.status];

  return `
    <div class="panel auth-box">
      <h1 style="font-size:28px">Request status</h1>
      <p style="margin:10px 0">${badge(r.status)} &nbsp; ${r.id} · ${rname(r.room)}</p>
      <ul class="checks">${checkList}</ul>
      <p class="hint"><strong>${message}</strong></p>
      <div class="row" style="margin-top:16px">
        ${r.status === 'approved' ? '<button class="btn" data-go="s-qr">Open Transaction QR</button>' : ''}
        <button class="btn ghost" data-go="s-dashboard">Back to dashboard</button>
      </div>
    </div>`;
}

function sQr() {
  const r = S.last;
  if (!r || r.status !== 'approved') {
    return '<p>No approved request yet.</p><button class="btn" data-act="start-borrowing">Make a request</button>';
  }
  const u = S.student;
  const windowText = r.qrWindow || getQrWindow(r.room, u.section);

  return `
    <div style="max-width:440px;margin:10px auto">
      <div class="tag">
        <div class="room">${rname(r.room)}</div>
        <div>${badge('approved', 'Transaction QR Generated')}</div>
        <div class="qr" id="qr"></div>
        <div class="code">${r.code}</div>

        <div style="margin-top:12px">
          <button class="btn gold sm" data-act="download-qr">Download QR</button>
        </div>

        <div class="qr-window">
          <strong>Valid Window:</strong><br>
          ${esc(windowText)}
        </div>

        <dl class="info">
          <dt>Transaction ID</dt><dd>${r.id}</dd>
          <dt>Student</dt><dd>${esc(u.name)}<br>${u.sid}</dd>
          <dt>Room / key</dt><dd>${rname(r.room)}</dd>
          <dt>Accessories</dt><dd>${r.acc.join(', ') || 'None'}</dd>
          <dt>Request date</dt><dd>${r.date} ${r.time}</dd>
          <dt>Status</dt><dd>${LABEL[txStatus(r)]}</dd>
        </dl>

        <ol class="steps-list">
          <li>Present this Transaction QR at the ${APP_NAME} kiosk (30 mins before class until 30 mins after class).</li>
          <li>Wait for the SG90 servo to unlock the designated compartment.</li>
          <li>Take your key/equipment and close the compartment door to set status to <b>ACTIVE BORROWING</b>.</li>
          <li>Scan the same QR at the kiosk upon return (key checked via microswitch; equipment via ML camera).</li>
        </ol>
      </div>
      <div class="row" style="margin-top:16px;justify-content:center">
        <button class="btn ghost" data-go="s-history">View history</button>
        <button class="btn ghost" data-go="s-dashboard">Dashboard</button>
      </div>
    </div>`;
}

function sHistory() {
  const rows = DB.reqs.filter((r) => r.sid === S.student.sid).slice().reverse().map((r) =>
    tr([
      r.id,
      rname(r.room),
      r.acc.join(', ') || '–',
      `${r.date} ${r.time}`,
      badge(r.status),
      r.status === 'approved' ? badge(txStatus(r)) : '–',
      r.status === 'approved' ? `<button class="btn ghost sm" data-act="view-qr" data-id="${r.id}">View QR</button>` : '–'
    ])
  ).join('');

  return `
    <h1>Borrowing history</h1>
    <p class="lead">Your previous requests, items borrowed, and kiosk transaction status.</p>
    ${table(['Transaction', 'Room / key', 'Accessories', 'Date', 'Approval', 'Kiosk Status', ''], rows)}`;
}

function personnelLogin() {
  return `
    <div class="panel auth-box" style="max-width:420px">
      <h1 style="font-size:28px">Authorized Personnel</h1>
      <label for="au">Username</label>
      <input id="au" type="text" autocomplete="username">
      <label for="ap">Password</label>
      <input id="ap" type="password" autocomplete="current-password">
      <div class="row" style="margin-top:18px">
        <button class="btn" data-act="login-personnel">Continue</button>
        <button class="btn ghost" data-go="home">Back</button>
      </div>
    </div>`;
}

function personnelShell(route, html) {
  const unreadCount = DB.reports.filter((rp) => !rp.read).length;
  const notifPill = unreadCount > 0 ? `<span class="notif-badge">${unreadCount}</span>` : '';

  const items = [
    ['p-dashboard', 'Overview'],
    ['p-requests', 'Requests'],
    ['p-reports-problem', `Problem Reports ${notifPill}`],
    ['p-transactions', 'Transactions'],
    ['p-students', 'Students'],
    ['p-rooms', 'Rooms & Equipment'],
    ['p-schedules', 'Schedules'],
    ['p-reports', 'System Reports']
  ];
  return `
    <div class="shell">
      <nav class="menu" aria-label="Authorized Personnel pages">
        ${items.map(([k, l]) => `<button data-go="${k}" ${route === k ? 'aria-current="true"' : ''}>${l}</button>`).join('')}
      </nav>
      <section>${html}</section>
    </div>`;
}

function pDashboard() {
  const count = (s) => DB.reqs.filter((r) => r.status === s).length;
  const active = DB.reqs.filter((r) => txStatus(r) === 'borrowed');
  const exceptions = DB.reqs.filter((r) => txStatus(r) === 'exception');
  const openReports = DB.reports.filter((rp) => !rp.resolved);

  const recent = DB.reqs.slice().reverse().slice(0, 6).map((r) =>
    tr([r.id, esc(r.name), rname(r.room), `${r.date} ${r.time}`, badge(txStatus(r))])
  ).join('');

  return `
    <h1>Authorized Personnel Overview</h1>
    ${openReports.length > 0 ? `
      <div class="alert-banner">
        <span><strong>Kiosk Alert:</strong> You have ${openReports.length} open kiosk/door problem report(s) waiting for reply or action.</span>
        <button class="btn sm" data-go="p-reports-problem">Reply to Reports</button>
      </div>` : ''}

    ${cards([
      [DB.students.filter((s) => s.registered).length, 'Registered students'],
      [DB.rooms.filter(isFree).length, 'Available keys'],
      [active.length, 'Active borrowings'],
      [count('pending'), 'For personnel review'],
      [exceptions.length, 'Return exceptions'],
      [openReports.length, 'Open problem reports']
    ])}
    <h2>Recent activity</h2>
    ${table(['Transaction', 'Student', 'Room', 'Date', 'Status'], recent)}`;
}

function pProblemReports() {
  DB.reports.forEach((rp) => { rp.read = true; });

  const cardsHtml = DB.reports.slice().reverse().map((rp) => {
    const repliesHtml = rp.replies.map((rep) => `
      <div class="reply-box">
        <div class="reply-meta"><strong>Authorized Personnel</strong> · ${rep.date} ${rep.time}</div>
        <div>${esc(rep.text)}</div>
      </div>
    `).join('');

    return `
      <div class="panel" style="margin-bottom:18px">
        <div class="row" style="justify-content:space-between">
          <div>
            <strong>${rp.id}</strong> · <span class="badge b-rejected">${esc(rp.category)}</span>
            ${rp.room ? `<span class="chip" style="margin-left:6px">${esc(rp.room)}</span>` : ''}
          </div>
          <div>${rp.resolved ? badge('approved', 'Resolved') : badge('pending', 'Open')}</div>
        </div>

        <div class="hint" style="margin-top:8px">
          From: <strong>${esc(rp.name)}</strong> (${rp.sid}) · ${rp.date} ${rp.time}
        </div>

        <p style="margin:12px 0">${esc(rp.message)}</p>

        ${repliesHtml}

        <div style="margin-top:14px;padding-top:14px;border-top:1px dashed var(--line)">
          <label for="reply-${rp.id}" style="margin-top:0">Reply to Student</label>
          <textarea id="reply-${rp.id}" rows="2" placeholder="Write a message (e.g., Compartment unlocked manually, please check the kiosk)..."></textarea>
          <div class="row" style="margin-top:10px">
            <button class="btn sm" data-act="reply-report" data-id="${rp.id}">Send Reply</button>
            ${!rp.resolved ? `<button class="btn ok sm" data-act="resolve-report" data-id="${rp.id}">Reply & Mark Resolved</button>` : ''}
          </div>
        </div>
      </div>`;
  }).join('');

  return `
    <h1>Student Problem Reports</h1>
    <p class="lead">Respond to kiosk compartment door issues and other concerns reported by students.</p>
    ${cardsHtml || '<div class="panel">No problem reports submitted yet.</div>'}`;
}

const studentRows = () =>
  DB.students
    .filter((s) => (s.sid + s.name + s.section).toLowerCase().includes(S.q.toLowerCase()))
    .map((s) => tr([
      s.sid, esc(s.name), esc(s.section),
      s.registered ? badge('approved', 'Registered') : badge('rejected', 'Not registered'),
      `<button class="btn ghost sm" data-act="edit-student" data-id="${s.sid}">Edit</button>`
    ])).join('');

function pStudents() {
  const e = DB.students.find((s) => s.sid === S.edit) || {};
  return `
    <h1>Students</h1>
    <div class="panel">
      <h2>${S.edit ? 'Update student' : 'Add student'}</h2>
      <div class="form-grid">
        <div><label for="f-sid">Student ID</label>
          <input id="f-sid" type="text" value="${e.sid || ''}" ${S.edit ? 'readonly' : ''}></div>
        <div><label for="f-name">Name</label>
          <input id="f-name" type="text" value="${esc(e.name || '')}"></div>
        <div><label for="f-sec">Section</label>
          <input id="f-sec" type="text" value="${esc(e.section || '')}" placeholder="BSIT 4-1"></div>
        <div><label for="f-reg">Registered</label>
          <select id="f-reg">
            <option value="yes" ${e.registered === false ? '' : 'selected'}>Yes</option>
            <option value="no" ${e.registered === false ? 'selected' : ''}>No</option>
          </select></div>
      </div>
      <div class="row" style="margin-top:16px">
        <button class="btn" data-act="save-student">${S.edit ? 'Save changes' : 'Add student'}</button>
        ${S.edit ? '<button class="btn ghost" data-act="cancel-edit">Cancel</button>' : ''}
      </div>
    </div>

    <div class="toolbar">
      <input id="q" type="text" placeholder="Search name, ID, or section" value="${esc(S.q)}">
    </div>
    ${table(['Student ID', 'Name', 'Section', 'Status', ''], studentRows(), 'rows')}`;
}

function pRooms() {
  const roomRows = DB.rooms.map((r) => tr([
    r.name, r.type,
    r.available ? badge('approved', 'Available') : badge('rejected', 'Unavailable'),
    keyOut(r.id) ? badge('borrowed', 'Key is out') : '–',
    `<button class="btn ghost sm" data-act="toggle-room" data-id="${r.id}">
       ${r.available ? 'Mark unavailable' : 'Mark available'}</button>`
  ])).join('');

  const accRows = DB.accessories.map((a) => {
    const avail = accAvailableCount(a);
    return tr([
      a.name,
      `${avail} / ${a.total} available`,
      a.available ? badge('approved', 'Available') : badge('rejected', 'Unavailable'),
      `<div class="qty-edit">
         <input type="number" id="add-${a.id}" min="1" placeholder="+ qty" aria-label="Add stock for ${esc(a.name)}">
         <button class="btn sm" data-act="add-stock" data-id="${a.id}">Add</button>
       </div>`,
      `<div class="qty-edit">
         <input type="number" id="set-${a.id}" min="0" value="${a.total}" aria-label="Set total for ${esc(a.name)}">
         <button class="btn ghost sm" data-act="set-stock" data-id="${a.id}">Set total</button>
       </div>`,
      `<button class="btn ghost sm" data-act="toggle-acc" data-id="${a.id}">
         ${a.available ? 'Mark unavailable' : 'Mark available'}</button>`
    ]);
  }).join('');

  return `
    <h1>Rooms and equipment</h1>

    <h2>Rooms and room keys</h2>
    ${table(['Room', 'Type', 'Availability', 'Key', ''], roomRows)}
    <div class="panel">
      <div class="form-grid">
        <div><label for="r-name">Room name</label><input id="r-name" type="text" placeholder="Room 301"></div>
        <div><label for="r-type">Type</label>
          <select id="r-type"><option>Classroom</option><option>Laboratory</option></select></div>
        <div><button class="btn" data-act="add-room">Add room</button></div>
      </div>
    </div>

    <h2 class="sec">Accessories</h2>
    ${table(['Accessory', 'Stock', 'Availability', 'Add stock', 'Set total', ''], accRows)}
    <div class="panel">
      <div class="form-grid">
        <div><label for="a-name">Accessory name</label><input id="a-name" type="text" placeholder="VGA cable"></div>
        <div><label for="a-qty">Total quantity</label><input id="a-qty" type="number" min="1" value="1" placeholder="1"></div>
        <div><button class="btn" data-act="add-acc">Add accessory</button></div>
      </div>
    </div>`;
}

function pSchedules() {
  const rows = DB.schedules.map((s) => tr([
    rname(s.room), esc(s.section), s.day, `${fmtTimeAmPm(s.start)} – ${fmtTimeAmPm(s.end)}`,
    `<button class="btn ghost sm" data-act="del-sched" data-id="${s.id}">Delete</button>`
  ])).join('');

  return `
    <h1>Schedules</h1>
    ${table(['Room', 'Section', 'Day', 'Time', ''], rows)}
    <div class="panel">
      <h2>Add schedule</h2>
      <div class="form-grid">
        <div><label for="s-room">Room</label>
          <select id="s-room">${DB.rooms.map((r) => `<option value="${r.id}">${r.name}</option>`).join('')}</select></div>
        <div><label for="s-sec">Section</label><input id="s-sec" type="text" placeholder="BSIT 4-1"></div>
        <div><label for="s-day">Day</label>
          <select id="s-day">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<option>${d}</option>`).join('')}</select></div>
        <div><label for="s-start">Start</label><input id="s-start" type="text" placeholder="8:00 AM"></div>
        <div><label for="s-end">End</label><input id="s-end" type="text" placeholder="10:00 AM"></div>
      </div>
      <div class="row" style="margin-top:16px"><button class="btn" data-act="add-sched">Add schedule</button></div>
    </div>`;
}

function pRequests() {
  const list = DB.reqs.filter((r) => S.filter === 'all' || r.status === S.filter).slice().reverse();

  const rows = list.map((r) => tr([
    r.id, esc(r.name), rname(r.room), `${r.date} ${r.time}`, badge(r.status),
    `<div class="row">
       <button class="btn ghost sm" data-act="detail" data-id="${r.id}">Details</button>
       ${r.status === 'pending'
         ? `<button class="btn ok sm" data-act="approve" data-id="${r.id}">Approve</button>
            <button class="btn bad sm" data-act="reject" data-id="${r.id}">Reject</button>`
         : ''}
     </div>`
  ])).join('');

  const d = DB.reqs.find((r) => r.id === S.detail);
  const detail = d ? `
    <div class="panel" style="margin-bottom:20px">
      <div class="row" style="justify-content:space-between">
        <h2>${d.id}</h2><button class="btn ghost sm" data-act="close-detail">Close</button>
      </div>
      <dl class="info">
        <dt>Student</dt><dd>${esc(d.name)} (${d.sid})</dd>
        <dt>Room / key</dt><dd>${rname(d.room)}</dd>
        <dt>Accessories</dt><dd>${d.acc.join(', ') || 'None'}</dd>
        <dt>Submitted</dt><dd>${d.date} ${d.time}</dd>
        <dt>Status</dt><dd>${LABEL[d.status]}</dd>
        <dt>Notes</dt><dd>${esc(d.note || '–')}</dd>
        <dt>QR code</dt><dd>${d.code || '–'}</dd>
      </dl>
    </div>` : '';

  return `
    <h1>Borrowing requests</h1>
    <p class="lead">Requests that fail schedule, key, or equipment availability are forwarded here for Authorized Personnel review.</p>
    <div class="toolbar">
      <select id="flt" aria-label="Filter by status">
        ${['all', 'pending', 'approved', 'rejected'].map((f) =>
          `<option value="${f}" ${S.filter === f ? 'selected' : ''}>${f === 'all' ? 'All requests' : LABEL[f]}</option>`).join('')}
      </select>
    </div>
    ${detail}
    ${table(['Transaction', 'Student', 'Room', 'Date', 'Status', ''], rows)}`;
}

function pTransactions() {
  const all = DB.reqs.filter((r) => r.status === 'approved').slice().reverse();
  const out = all.filter((r) => !r.returned);
  const back = all.filter((r) => r.returned);

  const outRows = out.map((r) => tr([
    r.id, esc(r.name), rname(r.room), r.acc.join(', ') || '–', `${r.date} ${r.time}`, badge(txStatus(r)),
    `<div class="row">
       <button class="btn ghost sm" data-act="return" data-id="${r.id}">Mark Returned</button>
       <button class="btn bad sm" data-act="exception" data-id="${r.id}">Flag Exception</button>
     </div>`
  ])).join('');

  const histRows = (list) => list.map((r) => tr([
    r.id, esc(r.name), rname(r.room), r.acc.join(', ') || '–', `${r.date} ${r.time}`, badge(txStatus(r))
  ])).join('');

  return `
    <h1>Transactions</h1>
    <h2>Active borrowings & exceptions</h2>
    ${table(['Transaction', 'Borrower', 'Room / key', 'Accessories', 'Date', 'Status', ''], outRows)}
    <h2 class="sec">Returned items</h2>
    ${table(['Transaction', 'Borrower', 'Room / key', 'Accessories', 'Date', 'Status'], histRows(back))}
    <h2 class="sec">Transaction history</h2>
    ${table(['Transaction', 'Borrower', 'Room / key', 'Accessories', 'Date', 'Status'], histRows(all))}`;
}

function pReports() {
  const cutoff = { daily: ymd(0), weekly: ymd(6), monthly: ymd(29) }[S.period];
  const inPeriod = DB.reqs.filter((r) => r.date >= cutoff).slice().reverse();
  const n = (s) => inPeriod.filter((r) => r.status === s).length;

  const rows = inPeriod.map((r) =>
    tr([r.id, esc(r.name), rname(r.room), `${r.date} ${r.time}`, badge(txStatus(r))])
  ).join('');

  const resources = [
    ...DB.rooms.map((r) => tr([r.name + ' (key)', isFree(r) ? badge('approved', 'Available') : badge('rejected', 'Unavailable')])),
    ...DB.accessories.map((a) => {
      const avail = accAvailableCount(a);
      return tr([`${a.name} (${avail}/${a.total} left)`, isAccFree(a) ? badge('approved', 'Available') : badge('rejected', 'Unavailable')]);
    })
  ].join('');

  const unret = DB.reqs.filter((r) => txStatus(r) === 'borrowed' || txStatus(r) === 'exception').map((r) =>
    tr([r.id, esc(r.name), rname(r.room), r.acc.join(', ') || '–', r.date, badge(txStatus(r))])
  ).join('');

  return `
    <h1>System Reports</h1>
    <div class="toolbar">
      <select id="per" aria-label="Report period">
        <option value="daily"   ${S.period === 'daily' ? 'selected' : ''}>Daily (today)</option>
        <option value="weekly"  ${S.period === 'weekly' ? 'selected' : ''}>Weekly (last 7 days)</option>
        <option value="monthly" ${S.period === 'monthly' ? 'selected' : ''}>Monthly (last 30 days)</option>
      </select>
      <button class="btn ghost" onclick="window.print()">Print</button>
    </div>
    ${cards([[inPeriod.length, 'Total requests'], [n('approved'), 'Approved'], [n('rejected'), 'Rejected'], [n('pending'), 'For Review']])}
    <h2>Borrowing records</h2>
    ${table(['Transaction', 'Student', 'Room', 'Date', 'Status'], rows)}
    <h2 class="sec">Available and unavailable resources</h2>
    ${table(['Resource', 'Status'], resources)}
    <h2 class="sec">Unreturned items & return exceptions</h2>
    ${table(['Transaction', 'Borrower', 'Room / key', 'Accessories', 'Borrowed on', 'Status'], unret)}`;
}

const PAGES = {
  'home': home, 'student-info': studentInfo, 'personnel-login': personnelLogin,
  's-dashboard': sDashboard, 's-request': sRequest, 's-status': sStatus,
  's-qr': sQr, 's-history': sHistory,
  'p-dashboard': pDashboard, 'p-students': pStudents, 'p-rooms': pRooms,
  'p-schedules': pSchedules, 'p-requests': pRequests, 'p-reports-problem': pProblemReports,
  'p-transactions': pTransactions, 'p-reports': pReports
};

function go(route) {
  if (location.hash.slice(1) === route) render();
  else location.hash = route;
}

function renderNav(route) {
  let items;
  if (route.startsWith('p-')) {
    const unread = DB.reports.filter((rp) => !rp.read).length;
    items = [
      ['home', 'Home'],
      ['p-reports-problem', `Notifications${unread ? ` (${unread})` : ''}`],
      ['logout', 'Log out']
    ];
  } else if (route.startsWith('s-')) {
    items = [['s-dashboard', 'Dashboard'], ['s-request', 'Request'], ['s-history', 'History'], ['logout', 'Log out']];
  } else {
    items = [['home', 'Home'], ['about', 'About']];
  }
  nav.innerHTML = items.map(([k, l]) =>
    `<button data-go="${k}" ${route === k ? 'aria-current="true"' : ''}>${l}</button>`
  ).join('');
}

function renderQrCode() {
  const qr = document.getElementById('qr');
  if (qr && S.last) {
    const payload = `${S.last.id}|${S.last.code}|${S.last.sid}`;
    qr.innerHTML = '';
    if (window.QRCode) {
      new QRCode(qr, { text: payload, width: 150, height: 150 });
    } else {
      qr.appendChild(QRGen.toCanvas(payload, 160));
    }
  }
}

function downloadQrImage() {
  if (!S.last) return;
  const filename = `${APP_NAME}-${S.last.id}-${S.last.code}.png`;
  const canvas = document.querySelector('#qr canvas');

  if (canvas) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
    return toast('QR Code downloaded!');
  }
  toast('Unable to download QR image.');
}

function labelTables() {
  document.querySelectorAll('.wrap table').forEach((tb) => {
    const heads = [...tb.querySelectorAll('thead th')].map((th) => th.textContent.trim());
    tb.querySelectorAll('tbody tr').forEach((row) => {
      [...row.children].forEach((td, i) => {
        if (heads[i]) td.setAttribute('data-label', heads[i]);
      });
    });
  });
}

function render() {
  let route = location.hash.slice(1) || 'home';
  if (!PAGES[route]) route = 'home';
  if (route.startsWith('s-') && !S.student) route = 'student-info';
  if (route.startsWith('p-') && !S.personnel) route = 'personnel-login';
  S.route = route;

  document.title = APP_NAME;
  const brandEl = document.querySelector('.brand');
  if (brandEl && brandEl.firstChild) brandEl.firstChild.textContent = APP_NAME;

  renderNav(route);
  const html = PAGES[route]();
  app.innerHTML = (route.startsWith('p-') ? personnelShell(route, html) : html) + studentReportWidget();
  if (!S.reportOpen) window.scrollTo(0, 0);
  renderQrCode();
  labelTables();
}

const timeNow = () => new Date().toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' });

document.addEventListener('click', (e) => {
  if (e.target.dataset && e.target.dataset.act === 'close-report-bg') {
    S.reportOpen = false;
    return render();
  }

  const t = e.target.closest('[data-go],[data-act]');
  if (!t) return;

  if (t.dataset.go) {
    const dest = t.dataset.go;
    S.reportOpen = false;
    if (dest === 'logout') {
      S.student = null; S.personnel = false; S.last = null;
      return go('home');
    }
    if (dest === 'about') {
      if (S.route !== 'home') { location.hash = 'home'; render(); }
      return document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    }
    if (dest === 's-request' && S.student && unreturned(S.student.sid).length > 0) {
      return toast('REJECTED: YOU STILL HAVE UNRETURNED ITEMS');
    }
    return go(dest);
  }

  const id = t.dataset.id;
  switch (t.dataset.act) {

    case 'login-student': {
      const found = DB.students.find((s) => s.sid === v('sid'));
      if (!found || found.name.toLowerCase() !== v('nm').toLowerCase() || !found.registered) {
        return toast('INVALID: Student ID number is not registered.');
      }
      S.student = found;
      return go('s-dashboard');
    }

    case 'login-personnel':
      if (v('au') === PERSONNEL.user && v('ap') === PERSONNEL.pass) {
        S.personnel = true;
        const unread = DB.reports.filter((rp) => !rp.read).length;
        if (unread > 0) toast(`You have ${unread} new kiosk problem report notification(s).`);
        return go('p-dashboard');
      }
      return toast('Wrong username or password.');

    case 'start-borrowing': {
      if (unreturned(S.student.sid).length > 0) {
        return toast('YOU STILL HAVE UNRETURNED ITEMS');
      }
      return go('s-request');
    }

    case 'submit-request': return submitRequest();

    case 'download-qr': return downloadQrImage();

    case 'open-report': {
      S.reportOpen = true;
      DB.reports.forEach((rp) => {
        if (S.student && rp.sid === S.student.sid) rp.studentUnread = false;
      });
      return render();
    }

    case 'close-report': {
      S.reportOpen = false;
      return render();
    }

    case 'submit-report': {
      const msg = v('rp-msg');
      if (!msg) return toast('Please type the details of the problem.');
      DB.reports.push({
        id: newRp(),
        sid: S.student.sid,
        name: S.student.name,
        category: v('rp-cat'),
        room: v('rp-room'),
        message: msg,
        date: ymd(0),
        time: timeNow(),
        read: false,
        studentUnread: false,
        resolved: false,
        replies: []
      });
      toast('Problem report sent! Authorized Personnel has been notified.');
      return render();
    }

    case 'reply-report': {
      const rp = DB.reports.find((x) => x.id === id);
      const replyText = v('reply-' + id);
      if (!replyText) return toast('Please enter a reply message first.');
      if (rp) {
        rp.replies.push({ text: replyText, date: ymd(0), time: timeNow() });
        rp.read = true;
        rp.studentUnread = true;
      }
      toast('Reply sent to student!');
      return render();
    }

    case 'resolve-report': {
      const rp = DB.reports.find((x) => x.id === id);
      const replyText = v('reply-' + id);
      if (rp) {
        if (replyText) {
          rp.replies.push({ text: replyText, date: ymd(0), time: timeNow() });
        } else if (rp.replies.length === 0) {
          rp.replies.push({
            text: 'Issue acknowledged and resolved by Authorized Personnel.',
            date: ymd(0),
            time: timeNow()
          });
        }
        rp.resolved = true;
        rp.read = true;
        rp.studentUnread = true;
      }
      toast('Reply sent & report marked as resolved.');
      return render();
    }

    case 'view-qr': {
      const r = DB.reqs.find((x) => x.id === id);
      if (r) {
        S.last = r;
        return go('s-qr');
      }
      return;
    }

    case 'save-student': {
      const data = { sid: v('f-sid'), name: v('f-name'), section: v('f-sec'), registered: v('f-reg') === 'yes' };
      if (!data.sid || !data.name || !data.section) return toast('Fill in all fields.');
      const existing = DB.students.find((s) => s.sid === data.sid);
      if (existing) Object.assign(existing, data); else DB.students.push(data);
      toast(existing ? 'Student updated' : 'Student added');
      S.edit = null;
      return render();
    }

    case 'edit-student':   S.edit = id; return render();
    case 'cancel-edit':    S.edit = null; return render();
    case 'toggle-room': { const r = roomOf(id); r.available = !r.available; return render(); }
    case 'toggle-acc':  { const a = DB.accessories.find((x) => x.id === id); a.available = !a.available; return render(); }

    case 'add-stock': {
      const a = DB.accessories.find((x) => x.id === id);
      const qty = parseInt(v('add-' + id), 10);
      if (!a) return;
      if (!qty || qty < 1) return toast('Enter a quantity of 1 or more.');
      a.total += qty;
      toast(`Added ${qty}. New total: ${a.total} ${a.name}`);
      return render();
    }

    case 'set-stock': {
      const a = DB.accessories.find((x) => x.id === id);
      const qty = parseInt(v('set-' + id), 10);
      if (!a) return;
      if (isNaN(qty) || qty < 0) return toast('Enter a valid quantity.');
      const out = accBorrowedCount(a.name);
      if (qty < out) return toast(`Not allowed. ${out} currently borrowed.`);
      a.total = qty;
      toast(`Updated: ${a.total} total ${a.name}`);
      return render();
    }

    case 'add-room': {
      if (!v('r-name')) return toast('Enter a room name.');
      DB.rooms.push({ id: 'R' + Date.now(), name: v('r-name'), type: v('r-type'), available: true });
      toast('Room added'); return render();
    }

    case 'add-acc': {
      if (!v('a-name')) return toast('Enter an accessory name.');
      const qty = Math.max(1, parseInt(v('a-qty'), 10) || 1);
      DB.accessories.push({ id: 'A' + Date.now(), name: v('a-name'), total: qty, available: true });
      toast('Accessory added'); return render();
    }

    case 'add-sched': {
      const startRaw = v('s-start');
      const endRaw = v('s-end');
      if (!v('s-sec') || !startRaw || !endRaw) return toast('Fill in all fields.');
      const startMins = parseClockToMinutes(startRaw);
      const endMins = parseClockToMinutes(endRaw);
      if (startMins === null || endMins === null) {
        return toast('Use valid AM/PM time format (e.g. 8:00 AM or 5:00 PM).');
      }
      if (startMins < 480 || endMins > 1200) {
        return toast('Schedule must be between 8:00 AM and 8:00 PM.');
      }
      if (endMins <= startMins) {
        return toast('End time must be later than start time.');
      }
      DB.schedules.push({
        id: Date.now(),
        room: v('s-room'),
        section: v('s-sec'),
        day: v('s-day'),
        start: formatMinutes12(startMins),
        end: formatMinutes12(endMins)
      });
      toast('Schedule added'); return render();
    }

    case 'del-sched':
      DB.schedules = DB.schedules.filter((s) => String(s.id) !== id);
      return render();

    case 'detail':       S.detail = id; return render();
    case 'close-detail': S.detail = null; return render();

    case 'approve': {
      const r = DB.reqs.find((x) => x.id === id);
      r.status = 'approved';
      r.code = newCode();
      const st = DB.students.find((s) => s.sid === r.sid);
      r.qrWindow = getQrWindow(r.room, st ? st.section : '');
      toast('Request approved & Transaction QR generated'); return render();
    }

    case 'reject': {
      const r = DB.reqs.find((x) => x.id === id);
      r.status = 'rejected'; r.note = 'Rejected by Authorized Personnel';
      toast('Request rejected'); return render();
    }

    case 'return': {
      const r = DB.reqs.find((x) => x.id === id);
      r.returned = true;
      r.kioskState = 'RETURNED';
      toast('Transaction status = RETURNED'); return render();
    }

    case 'exception': {
      const r = DB.reqs.find((x) => x.id === id);
      r.kioskState = 'RETURN EXCEPTION';
      toast('Transaction status = RETURN EXCEPTION'); return render();
    }

  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'room')  document.getElementById('info').innerHTML = roomInfo(e.target.value);
  if (e.target.id === 'flt')   { S.filter = e.target.value; render(); }
  if (e.target.id === 'per')   { S.period = e.target.value; render(); }
});

document.addEventListener('input', (e) => {
  if (e.target.id !== 'q') return;
  S.q = e.target.value;
  document.getElementById('rows').innerHTML =
    studentRows() || '<tr><td colspan="5">No matching students.</td></tr>';
  labelTables();
});

window.addEventListener('hashchange', () => {
  if ((location.hash.slice(1) || 'home') !== S.route) render();
});

render();

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const el = e.target;
  if (!el || !['INPUT', 'SELECT', 'TEXTAREA'].includes(el.tagName)) return;
  if (el.tagName === 'TEXTAREA' && e.shiftKey) return;
  if (el.id === 'q') return;

  e.preventDefault();

  const container = el.closest('.modal-box, .panel, .center-box');
  if (!container) return;

  const primaryBtn =
    container.querySelector('[data-act="login-student"]') ||
    container.querySelector('[data-act="login-personnel"]') ||
    container.querySelector('[data-act="submit-request"]') ||
    container.querySelector('[data-act="submit-report"]') ||
    container.querySelector('[data-act="reply-report"]') ||
    container.querySelector('[data-act="save-student"]') ||
    container.querySelector('[data-act="add-room"]') ||
    container.querySelector('[data-act="add-acc"]') ||
    container.querySelector('[data-act="add-sched"]') ||
    container.querySelector('.btn:not(.ghost):not(:disabled)');

  if (primaryBtn && !primaryBtn.disabled) {
    primaryBtn.click();
  }
});

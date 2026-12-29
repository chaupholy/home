'use strict';

const SUBJECTS = {
  'thiet-ke-web': {
    name: 'Thiết kế Web',
    hours: 75,
    keywords: 'HTML, CSS, JavaScript, Responsive',
    topics: [
      'Cấu trúc trang HTML5 & ngữ nghĩa thẻ',
      'Định kiểu giao diện chuẩn Responsive với CSS3',
      'Lập trình tương tác cơ bản với JavaScript',
      'Thực hành xây dựng website hoàn chỉnh & xuất bản'
    ]
  },
  'lap-rap-pc': {
    name: 'Lắp ráp, cài đặt máy tính',
    hours: 75,
    keywords: 'Phần cứng PC, Windows, Linux, Driver',
    topics: [
      'Nhận diện & kiểm tra linh kiện phần cứng PC',
      'Quy trình lắp ráp máy tính an toàn kỹ thuật',
      'Cài đặt hệ điều hành Windows/Linux & Driver',
      'Sao lưu, phục hồi hệ thống & xử lý sự cố'
    ]
  },
  'bang-tinh': {
    name: 'Bảng tính điện tử',
    hours: 45,
    keywords: 'Excel, VLOOKUP, INDEX/MATCH, PivotTable',
    topics: [
      'Định dạng bảng tính & chuẩn hóa dữ liệu',
      'Các nhóm hàm tính toán, thống kê, dò tìm (VLOOKUP, INDEX/MATCH)',
      'Xây dựng biểu đồ trực quan & PivotTable',
      'Tự động hóa báo cáo và in ấn chuyên nghiệp'
    ]
  },
  'tieng-anh-cn': {
    name: 'Tiếng Anh chuyên ngành',
    hours: 60,
    keywords: 'Từ vựng CNTT, tài liệu kỹ thuật',
    topics: [
      'Từ vựng tiếng Anh về phần cứng, phần mềm & mạng',
      'Đọc hiểu tài liệu kỹ thuật và thông báo hệ thống',
      'Giao tiếp cơ bản trong môi trường CNTT',
      'Dịch thuật hướng dẫn sử dụng & thuật ngữ lập trình'
    ]
  },
  'thiet-bi-mang': {
    name: 'Cài đặt, vận hành một số thiết bị mạng',
    hours: 45,
    keywords: 'Switch, Router, Access Point, LAN, WLAN',
    topics: [
      'Bấm cáp mạng UTP & kiểm tra thông mạch',
      'Cấu hình thiết bị Switch, Router, Access Point',
      'Thiết lập mạng LAN/WLAN bảo mật cho văn phòng',
      'Giám sát & khắc phục sự cố kết nối thiết bị'
    ]
  },
  'mang-may-tinh': {
    name: 'Mạng máy tính',
    hours: 45,
    keywords: 'OSI, TCP/IP, IPv4, Subnetting, DHCP, DNS',
    url: 'https://chaupholy.github.io/mangmaytinh/',
    topics: [
      'Tổng quan kiến trúc mạng & mô hình OSI / TCP-IP',
      'Chia địa chỉ IPv4, Subnetting & định tuyến cơ bản',
      'Các dịch vụ mạng phổ biến (DHCP, DNS, Web, FTP)',
      'An toàn bảo mật mạng nội bộ'
    ]
  }
};

const RESOURCES = {
  'bai-giang': {
    title: 'Bài giảng',
    desc: 'Kho bài giảng điện tử trực quan theo từng chương/mô đun học.',
    items: [
      'Slide trình chiếu PowerPoint chuẩn sư phạm',
      'Video bài giảng minh họa thao tác thực hành',
      'Bài giảng tương tác tích hợp câu hỏi nhanh'
    ]
  },
  'hoc-lieu': {
    title: 'Học liệu',
    desc: 'Hệ thống giáo trình điện tử và tài liệu tham khảo chọn lọc.',
    items: [
      'Giáo trình chuẩn cho 6 môn/mô đun CNTT',
      'Tài liệu hướng dẫn thực hành từng bước (Step-by-step)',
      'Sổ tay thuật ngữ Tin học & Tiếng Anh chuyên ngành'
    ]
  },
  'bai-tap': {
    title: 'Bài tập',
    desc: 'Hệ thống phiếu bài tập thực hành và trắc nghiệm ôn luyện.',
    items: [
      'Bài tập thực hành lab Thiết kế Web & Bảng tính',
      'Ngân hàng câu hỏi trắc nghiệm ôn tập theo chương',
      'Bài tập tình huống xử lý sự cố phần cứng & mạng'
    ]
  },
  'de-kiem-tra': {
    title: 'Đề kiểm tra',
    desc: 'Bộ công cụ đánh giá kết quả học tập chuẩn hóa.',
    items: [
      'Đề kiểm tra định kỳ & kết thúc mô đun',
      'Ma trận đặc tả đề thi chi tiết theo mức độ nhận thức',
      'Đáp án, thang điểm và biểu điểm chấm thực hành'
    ]
  },
  'cong-cu-cntt': {
    title: 'Công cụ CNTT',
    desc: 'Phần mềm chuyên dụng và tiện ích hỗ trợ giảng dạy - học tập.',
    items: [
      'Bộ công cụ lập trình Web: VS Code, Live Server, Git',
      'Phần mềm mô phỏng mạng Cisco Packet Tracer',
      'Tiện ích tạo câu hỏi trắc nghiệm & quản lý lớp học'
    ]
  },
  'du-an-mo-hinh': {
    title: 'Dự án – Mô hình',
    desc: 'Các mô hình thực hành và dự án ứng dụng công nghệ của sinh viên/học sinh.',
    items: [
      'Mô hình hệ thống mạng LAN doanh nghiệp nhỏ',
      'Dự án IoT nhà thông minh với Arduino & ESP32',
      'Sản phẩm Website giới thiệu trường học & thương mại'
    ]
  },
  'e-learning': {
    title: 'E-learning (LMS)',
    desc: 'Không gian học tập trực tuyến tương tác đa phương tiện.',
    items: [
      'Khóa học trực tuyến trên nền tảng LMS',
      'Bài giảng chuẩn SCORM / xAPI theo dõi tiến độ',
      'Học liệu tương tác H5P (Video tương tác, kéo thả, quiz)'
    ]
  },
  'tai-nguyen-so': {
    title: 'Tài nguyên số',
    desc: 'Kho lưu trữ đám mây đồng bộ giúp học sinh truy cập mọi lúc mọi nơi.',
    url: 'https://pholy-portal.web.app',
    items: [
      'Kho lưu trữ Google Drive phân loại theo lớp/môn',
      'Thư mục chia sẻ OneDrive & SharePoint nhà trường',
      'Kho mã nguồn mẫu trên GitHub Pages'
    ]
  }
};

// Danh sách Slide PowerPoint (link Google đã được mã hóa ẩn theo mật khẩu)
const LECTURES_BY_SUBJECT = [
  {
    subject: '1. Thiết kế Web',
    hours: '75 giờ',
    slideToken: ''
  },
  {
    subject: '2. Lắp ráp, cài đặt máy tính',
    hours: '75 giờ',
    slideToken: ''
  },
  {
    subject: '3. Bảng tính điện tử',
    hours: '45 giờ',
    slideToken: ''
  },
  {
    subject: '4. Tiếng Anh chuyên ngành',
    hours: '60 giờ',
    slideToken: ''
  },
  {
    subject: '5. Cài đặt, vận hành một số thiết bị mạng',
    hours: '45 giờ',
    slideToken: ''
  },
  {
    subject: '6. Mạng máy tính',
    hours: '45 giờ',
    slideToken:
      'cpl-mmt-2026.tTwWOt8E/CJSilpeWqDp2NF7wcCURIDBlktln+9URHmw2eXA0XbIp12DdXXZmczGo26Ovk6fuspSF8q+WfBfV3DCIxRKBWM4tllj4nRXzF/b3zOYMCNzhz3wL60kMz3EY9nnUsDKMxQpO4jFFqLmLlEINHeOy/KpQdsg8lhcv50vrF6q3L1WcOb/I9azGCdJJqjLM+ThlvU='
  }
];

const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
];

function utf8ToBytes(str) {
  return new TextEncoder().encode(str);
}

function bytesToUtf8(bytes) {
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

function sha256Bytes(str) {
  const input = utf8ToBytes(str);
  const bitLen = input.length * 8;
  const paddedLen = Math.ceil((input.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(input);
  padded[input.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
      const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i += 1) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  [h0, h1, h2, h3, h4, h5, h6, h7].forEach((val, idx) => outView.setUint32(idx * 4, val, false));
  return out;
}

function sha256Hex(str) {
  return Array.from(sha256Bytes(str), (b) => b.toString(16).padStart(2, '0')).join('');
}

function xorWithKeystream(bytes, salt, password) {
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i += 32) {
    const key = sha256Bytes(`${salt}|${password}|${i / 32}`);
    for (let j = 0; j < 32 && i + j < bytes.length; j += 1) {
      out[i + j] = bytes[i + j] ^ key[j];
    }
  }
  return out;
}

function encryptSlideToken(url, password, salt = 'cpl-slide-2026') {
  const tag = sha256Hex(`${salt}|${password}|${url}`).slice(0, 16);
  const plainBytes = utf8ToBytes(`${tag}|${url}`);
  const cipher = xorWithKeystream(plainBytes, salt, password);
  let binary = '';
  cipher.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return `${salt}.${btoa(binary)}`;
}

function decryptSlideToken(token, password) {
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const salt = token.slice(0, dotIdx);
  const b64 = token.slice(dotIdx + 1);

  try {
    const binary = atob(b64);
    const cipher = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      cipher[i] = binary.charCodeAt(i);
    }

    const plain = bytesToUtf8(xorWithKeystream(cipher, salt, password));
    if (plain.length <= 17 || plain[16] !== '|') return null;

    const tag = plain.slice(0, 16);
    const url = plain.slice(17);
    const expectedTag = sha256Hex(`${salt}|${password}|${url}`).slice(0, 16);

    if (tag !== expectedTag || !/^https?:\/\//i.test(url)) return null;
    return url;
  } catch {
    return null;
  }
}

window.encryptSlideLink = encryptSlideToken;

const SOCIAL_RESOURCES = {
  youtube: {
    title: 'Kênh YouTube Bài giảng',
    desc: 'Tổng hợp video hướng dẫn thực hành Tin học, Thiết kế Web và Lắp ráp máy tính.',
    items: [
      'Danh sách phát: Thiết kế Web từ cơ bản đến nâng cao',
      'Danh sách phát: Thực hành Lắp ráp & Cài đặt PC'
    ]
  },
  facebook: {
    title: 'Kết nối Facebook',
    desc: 'Kênh trao đổi thông tin học tập và hỗ trợ giải đáp thắc mắc cho học sinh.',
    items: [
      'Cập nhật lịch học & thông báo môn học',
      'Hỗ trợ giải đáp bài tập trực tuyến'
    ]
  },
  cloud: {
    title: 'Kho lưu trữ Đám mây',
    desc: 'Truy cập nhanh hệ thống học liệu số trên Google Drive và OneDrive.',
    items: [
      'Thư mục Giáo trình & Bài giảng số',
      'Thư mục Bài tập thực hành & Phần mềm'
    ]
  }
};

const AVATAR_STORAGE_KEY = 'chaupholy_teacher_avatar';
const MAX_AVATAR_BYTES = 5 * 1024 * 1024;

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('infoModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const searchBtn = document.getElementById('searchBtn');
  const brandLink = document.getElementById('brandLink');
  const avatarTrigger = document.getElementById('avatarTrigger');
  const avatarInput = document.getElementById('avatarInput');
  const teacherAvatarImg = document.getElementById('teacherAvatarImg');
  const navButtons = document.querySelectorAll('.nav-link');

  let lastFocusedElement = null;

  function normalizeText(str) {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function showModal(title, contentNodes) {
    lastFocusedElement = document.activeElement;
    modalTitle.textContent = title;
    modalBody.replaceChildren(...contentNodes);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    closeModalBtn.focus();
  }

  function closeModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function createList(items) {
    const ul = document.createElement('ul');
    ul.className = 'modal-list';
    items.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      ul.appendChild(li);
    });
    return ul;
  }

  function openSubjectModal(subjectId) {
    const subject = SUBJECTS[subjectId];
    if (!subject) return;

    const heading = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = 'Nội dung trọng tâm của mô đun:';
    heading.appendChild(strong);

    const list = createList(subject.topics);

    const note = document.createElement('p');
    note.className = 'modal-note';
    note.textContent =
      'Chọn các thẻ Bài giảng, Học liệu hoặc Bài tập bên phải để xem tài liệu chi tiết của môn học này.';

    showModal(`Môn học: ${subject.name} (${subject.hours} giờ)`, [heading, list, note]);
  }

  function openResourceModal(title, desc, items) {
    const descEl = document.createElement('p');
    descEl.textContent = desc;
    const list = createList(items);
    showModal(title, [descEl, list]);
  }

  function openPasswordPrompt(entry) {
    const desc = document.createElement('p');
    desc.textContent = `Vui lòng nhập mật khẩu để mở Slide PowerPoint môn ${entry.subject}:`;

    const form = document.createElement('form');
    form.className = 'pass-form';

    const inputWrap = document.createElement('div');
    inputWrap.className = 'pass-input-wrap';

    const input = document.createElement('input');
    input.type = 'password';
    input.className = 'pass-input';
    input.placeholder = 'Nhập mật khẩu...';
    input.autocomplete = 'off';
    input.setAttribute('aria-label', 'Mật khẩu mở Slide bài giảng');

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'pass-toggle-btn';
    toggleBtn.title = 'Hiện/Ẩn mật khẩu';
    toggleBtn.setAttribute('aria-label', 'Hiện hoặc ẩn mật khẩu');
    toggleBtn.textContent = '👁';
    toggleBtn.addEventListener('click', () => {
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      input.focus();
    });

    inputWrap.append(input, toggleBtn);

    const errorEl = document.createElement('p');
    errorEl.className = 'pass-error';
    errorEl.setAttribute('role', 'alert');

    const actions = document.createElement('div');
    actions.className = 'pass-actions';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'btn-secondary';
    backBtn.textContent = '← Quay lại';
    backBtn.addEventListener('click', openLecturesModal);

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn-primary';
    submitBtn.textContent = 'Mở Slide';

    actions.append(backBtn, submitBtn);
    form.append(inputWrap, errorEl, actions);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = input.value.trim();
      const decryptedUrl = decryptSlideToken(entry.slideToken, entered);

      if (!decryptedUrl) {
        errorEl.textContent = 'Mật khẩu không đúng. Vui lòng thử lại!';
        errorEl.classList.add('visible');
        input.select();
        input.focus();
        return;
      }

      const opened = window.open(decryptedUrl, '_blank', 'noopener,noreferrer');
      if (opened) {
        closeModal();
      } else {
        const directLink = document.createElement('a');
        directLink.href = decryptedUrl;
        directLink.target = '_blank';
        directLink.rel = 'noopener noreferrer';
        directLink.className = 'lecture-btn lecture-btn-slide';
        directLink.textContent = 'Bấm vào đây để mở Slide PowerPoint';

        const okMsg = document.createElement('p');
        okMsg.textContent = 'Xác thực mật khẩu thành công!';
        showModal(`Slide: ${entry.subject}`, [okMsg, directLink]);
      }
    });

    showModal('Xác thực mật khẩu bài giảng', [desc, form]);
    input.focus();
  }

  function openLecturesModal() {
    const intro = document.createElement('p');
    intro.textContent =
      'Chọn môn học/mô đun bên dưới để mở Slide PowerPoint bài giảng (có yêu cầu mật khẩu):';

    const list = document.createElement('ul');
    list.className = 'lecture-list';

    LECTURES_BY_SUBJECT.forEach((entry) => {
      const li = document.createElement('li');
      li.className = 'lecture-item';

      const info = document.createElement('div');
      info.className = 'lecture-item-info';

      const nameEl = document.createElement('span');
      nameEl.className = 'lecture-subject-name';
      nameEl.textContent = entry.subject;

      const hoursEl = document.createElement('span');
      hoursEl.className = 'lecture-hours';
      hoursEl.textContent = entry.hours;

      info.append(nameEl, hoursEl);

      const actions = document.createElement('div');
      actions.className = 'lecture-actions';

      if (entry.slideToken) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lecture-btn lecture-btn-slide';
        btn.textContent = '🔒 Mở Slide PowerPoint';
        btn.addEventListener('click', () => openPasswordPrompt(entry));
        actions.appendChild(btn);
      } else {
        const status = document.createElement('span');
        status.className = 'lecture-status';
        status.textContent = 'Slide: Đang cập nhật';
        actions.appendChild(status);
      }

      li.append(info, actions);
      list.appendChild(li);
    });

    showModal('Bài giảng – Slide PowerPoint', [intro, list]);
  }

  function openSearchModal() {
    const input = document.createElement('input');
    input.type = 'search';
    input.className = 'search-input';
    input.placeholder = 'Nhập tên môn học, bài giảng, phần mềm...';
    input.setAttribute('aria-label', 'Từ khóa tra cứu nhanh');

    const list = document.createElement('ul');
    list.className = 'modal-list';
    list.id = 'quickSearchList';

    const emptyMsg = document.createElement('p');
    emptyMsg.className = 'search-empty';
    emptyMsg.textContent = 'Không tìm thấy môn học hoặc học liệu phù hợp.';

    const searchableItems = [
      {
        label: 'Sổ tay giáo viên – Công cụ lập và in sổ tay giáo viên (A4)',
        searchText: normalizeText('so tay giao vien bia ke hoach giang day in an a4'),
        onSelect: () => {
          window.location.href = 'so-tay/';
        }
      },
      ...Object.entries(SUBJECTS).map(([id, s]) => ({
        label: `${s.name} (${s.hours} giờ) – ${s.keywords}`,
        searchText: normalizeText(`${s.name} ${s.keywords} ${s.topics.join(' ')}`),
        onSelect: () => {
          if (s.url) {
            window.open(s.url, '_blank', 'noopener,noreferrer');
            closeModal();
          } else {
            openSubjectModal(id);
          }
        }
      })),
      ...Object.entries(RESOURCES).map(([id, r]) => ({
        label: `Học liệu: ${r.title} – ${r.desc}`,
        searchText: normalizeText(`${r.title} ${r.desc} ${r.items.join(' ')}`),
        onSelect: () => {
          if (r.url) {
            window.open(r.url, '_blank', 'noopener,noreferrer');
            closeModal();
          } else if (id === 'bai-giang') {
            openLecturesModal();
          } else {
            openResourceModal(r.title, r.desc, r.items);
          }
        }
      }))
    ];

    const listElements = searchableItems.map((entry) => {
      const li = document.createElement('li');
      li.className = 'search-item';
      li.dataset.search = entry.searchText;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-btn';
      btn.textContent = entry.label;
      btn.addEventListener('click', entry.onSelect);

      li.appendChild(btn);
      list.appendChild(li);
      return li;
    });

    input.addEventListener('input', () => {
      const query = normalizeText(input.value.trim());
      let visibleCount = 0;

      listElements.forEach((li) => {
        const matched = !query || li.dataset.search.includes(query);
        li.style.display = matched ? 'block' : 'none';
        if (matched) visibleCount += 1;
      });

      emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    });

    showModal('Tra cứu nhanh môn học & học liệu', [input, list, emptyMsg]);
    input.focus();
  }

  function setActiveNav(activeBtn) {
    navButtons.forEach((btn) => {
      const isCurrent = btn === activeBtn;
      btn.classList.toggle('active', isCurrent);
      if (isCurrent) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  function openContactModal() {
    const email = 'chaupholy@gmail.com';

    const intro = document.createElement('p');
    intro.textContent = 'Thông tin liên hệ thầy Chau Pho Ly – Giáo viên Khoa CNTT:';

    const card = document.createElement('div');
    card.className = 'contact-card';

    const emailWrap = document.createElement('div');
    emailWrap.className = 'contact-email-wrap';

    const label = document.createElement('strong');
    label.textContent = 'Email:';

    const emailLink = document.createElement('a');
    emailLink.href = `mailto:${email}`;
    emailLink.className = 'contact-email-link';
    emailLink.textContent = email;

    emailWrap.append(label, emailLink);
    card.appendChild(emailWrap);

    const actions = document.createElement('div');
    actions.className = 'contact-actions';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn-secondary';
    copyBtn.textContent = 'Sao chép Email';
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Đã sao chép!';
        setTimeout(() => {
          copyBtn.textContent = 'Sao chép Email';
        }, 2000);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(emailLink);
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
        copyBtn.textContent = 'Đã chọn Email';
        setTimeout(() => {
          copyBtn.textContent = 'Sao chép Email';
        }, 2000);
      }
    });

    const sendBtn = document.createElement('a');
    sendBtn.href = `mailto:${email}`;
    sendBtn.className = 'btn-primary';
    sendBtn.textContent = 'Gửi Email';

    actions.append(copyBtn, sendBtn);

    showModal('Liên hệ', [intro, card, actions]);
  }

  // Navigation menu events
  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveNav(btn);
      const label = btn.dataset.nav;
      if (label === 'Bài giảng số') {
        openLecturesModal();
      } else if (label === 'Liên hệ') {
        openContactModal();
      } else if (label && label !== 'Trang chủ') {
        openResourceModal(
          `Chuyên mục: ${label}`,
          `Bạn đang truy cập phân hệ ${label} trên cổng thông tin giảng dạy số của thầy Chau Pho Ly.`,
          [
            'Đồng bộ dữ liệu 6 môn học/mô đun Khoa CNTT',
            'Hỗ trợ xem trực tuyến và tải về học liệu nhanh chóng',
            'Liên hệ trực tiếp giáo viên qua mục Liên hệ hoặc Email: chaupholy@gmail.com'
          ]
        );
      }
    });
  });

  if (brandLink) {
    brandLink.addEventListener('click', () => {
      const homeBtn = document.querySelector('.nav-link[data-nav="Trang chủ"]');
      if (homeBtn) setActiveNav(homeBtn);
    });
  }

  // Subject table row events (modal rows + direct link rows)
  document.querySelectorAll('.subjects-table tbody tr[data-subject]').forEach((row) => {
    row.addEventListener('click', () => openSubjectModal(row.dataset.subject));
  });

  document.querySelectorAll('.subjects-table tbody tr[data-href]').forEach((row) => {
    row.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const link = row.querySelector('a');
      if (link) link.click();
    });
  });

  // Resource cards events
  document.querySelectorAll('.resource-card[data-resource]').forEach((card) => {
    if (card.tagName === 'A') return;
    card.addEventListener('click', () => {
      const resourceId = card.dataset.resource;
      if (resourceId === 'bai-giang') {
        openLecturesModal();
        return;
      }
      const resource = RESOURCES[resourceId];
      if (resource) {
        openResourceModal(resource.title, resource.desc, resource.items);
      }
    });
  });

  // Footer social modal buttons
  document.querySelectorAll('[data-social]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = SOCIAL_RESOURCES[btn.dataset.social];
      if (info) {
        openResourceModal(info.title, info.desc, info.items);
      }
    });
  });

  // Quick search button
  if (searchBtn) {
    searchBtn.addEventListener('click', openSearchModal);
  }

  // Modal close handlers
  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Restore saved avatar from localStorage if available
  try {
    const savedAvatar = localStorage.getItem(AVATAR_STORAGE_KEY);
    if (savedAvatar && savedAvatar.startsWith('data:image/')) {
      teacherAvatarImg.src = savedAvatar;
    }
  } catch {
    // Ignore storage access restrictions
  }

  // Avatar upload handler
  if (avatarTrigger && avatarInput) {
    avatarTrigger.addEventListener('click', () => avatarInput.click());

    avatarInput.addEventListener('change', (event) => {
      const file = event.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        openResourceModal(
          'Tệp không hợp lệ',
          'Vui lòng chọn một tệp hình ảnh (JPG, PNG, WebP hoặc SVG).',
          ['Định dạng hỗ trợ: .jpg, .jpeg, .png, .webp, .svg']
        );
        avatarInput.value = '';
        return;
      }

      if (file.size > MAX_AVATAR_BYTES) {
        openResourceModal(
          'Ảnh quá dung lượng',
          'Ảnh đại diện nên có dung lượng nhỏ hơn 5 MB để đảm bảo tải trang nhanh.',
          ['Hãy nén hoặc chọn ảnh có kích thước nhỏ hơn 5 MB']
        );
        avatarInput.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        if (typeof dataUrl === 'string') {
          teacherAvatarImg.src = dataUrl;
          try {
            localStorage.setItem(AVATAR_STORAGE_KEY, dataUrl);
          } catch {
            // Skip persistence if image exceeds localStorage quota
          }
        }
      };
      reader.readAsDataURL(file);
    });
  }
});

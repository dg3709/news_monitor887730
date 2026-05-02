<!-- script.js (save as script.js, not html) -->
<script>
/* =====================
   MEDIA LIST
===================== */
const MEDIA_LIST = [
  "KBS","MBC","SBS","YTN","TV조선","채널A","연합뉴스TV","연합뉴스","뉴시스","뉴스1",
  "조선일보","주간조선","월간조선","중앙일보","한겨레","경향신문","더팩트","ABC뉴스",
  "AI타임스","AP신문","IT비즈뉴스","JIBS","SBS Biz","bnt뉴스","kbc광주방송",
  "강원도민일보","고발뉴스","국제신문","굿모닝경제","굿모닝충청","남도일보",
  "노동과세계","노컷뉴스","뉴데일리","뉴스웨이","뉴스프리존","뉴스핌","뉴시안",
  "대구MBC","대전일보","더퍼블릭","데일리벳","데일리안","동아사이언스",
  "동행미디어 시대","디지털타임스","라디오코리아","매일경제","매일신문","매일일보",
  "머니투데이방송","문화일보","미디어오늘","미주중앙일보","브레이크뉴스","서울경제",
  "세계일보","스트레이트뉴스","시사저널","아이뉴스24","아주경제","여성경제신문",
  "연합인포맥스","오마이뉴스","월요신문","위키트리","이데일리","이투데이","인사이트",
  "일요시사","전국매일신문","전남일보","전북의소리","조선비즈","조세일보","중부일보",
  "지디넷코리아","천지일보","청년일보","충청타임즈","쿠키뉴스","파이낸셜뉴스",
  "파이낸스투데이","펜앤드마이크","프레시안","한겨레21","한경비즈니스"
];

/* =====================
   PUBLISH SLOTS: 08:00 / 14:00 / 20:00 (KST = UTC+9)
===================== */
function getSlotInfo(now) {
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const h = kst.getUTCHours();
  const slots = [8, 14, 20];
  const fmt = (d) => {
    const y = d.getUTCFullYear();
    const mo = String(d.getUTCMonth()+1).padStart(2,'0');
    const dy = String(d.getUTCDate()).padStart(2,'0');
    const hr = String(d.getUTCHours()).padStart(2,'0');
    const mi = String(d.getUTCMinutes()).padStart(2,'0');
    return `${y}-${mo}-${dy} ${hr}:${mi} KST`;
  };
  let currentSlotH = null;
  let prevSlotH = null;
  if (h >= 20) { currentSlotH = 20; prevSlotH = 14; }
  else if (h >= 14) { currentSlotH = 14; prevSlotH = 8; }
  else if (h >= 8) { currentSlotH = 8; prevSlotH = 20; }
  else { currentSlotH = 20; prevSlotH = 14; }

  const makeSlotDate = (base, slotH, prevDay) => {
    const d = new Date(base);
    d.setUTCHours(slotH - 9, 0, 0, 0);
    if (prevDay) d.setUTCDate(d.getUTCDate() - 1);
    return d;
  };

  let currentDate, prevDate;
  if (h < 8) {
    currentDate = makeSlotDate(kst, 20, true);
    prevDate = makeSlotDate(kst, 14, true);
  } else {
    currentDate = makeSlotDate(kst, currentSlotH, false);
    prevDate = currentSlotH === 8
      ? makeSlotDate(kst, 20, true)
      : makeSlotDate(kst, prevSlotH, false);
  }

  const slotNames = { 8: "오전 (08:00)", 14: "오후 (14:00)", 20: "저녁 (20:00)" };
  const slotNum   = { 8: "1", 14: "2", 20: "3" };

  return {
    from: fmt(prevDate),
    to: fmt(currentDate),
    label: `일간 ${slotNum[currentSlotH] || '?'}호`,
    slotH: currentSlotH
  };
}

/* =====================
   MOCK DATA GENERATOR
===================== */
const SAMPLE_TOPICS = [
  { title: "정부, 내년 예산안 최종 확정 발표", tags: ["정치","예산","정부"] },
  { title: "코스피 2,700선 회복…외국인 순매수 지속", tags: ["경제","주식","증시"] },
  { title: "기후변화 대응 국제회의 서울 개최", tags: ["환경","국제","기후"] },
  { title: "AI 반도체 수출 규제 완화 논의 본격화", tags: ["기술","AI","반도체"] },
  { title: "여야, 선거법 개정안 처리 두고 충돌", tags: ["정치","국회","선거"] },
  { title: "원·달러 환율 1,380원대 안착 전망", tags: ["경제","환율","금융"] },
  { title: "의료계 총파업 예고…정부 대화 촉구", tags: ["의료","사회","파업"] },
  { title: "부동산 PF 리스크 관리 방안 시행", tags: ["부동산","금융","경제"] },
  { title: "탄소중립 이행 점검…산업계 부담 호소", tags: ["환경","산업","정책"] },
  { title: "미국 연준 금리 동결 결정 발표", tags: ["경제","국제","금리"] },
  { title: "IT 기업 대규모 채용 확대 선언", tags: ["기술","채용","IT"] },
  { title: "대형마트 의무휴업 폐지 법안 논란", tags: ["유통","사회","소비"] },
  { title: "한미 연합훈련 일정 공개…북한 반발", tags: ["안보","국방","한미"] },
  { title: "전기차 보조금 축소 정책 내년 시행", tags: ["자동차","정책","친환경"] },
  { title: "국내 OTT 플랫폼, 가입자 1000만 돌파", tags: ["미디어","IT","콘텐츠"] },
];

function generateMockArticles(slotInfo) {
  const articles = [];
  const count = Math.floor(Math.random() * 30) + 40;
  for (let i = 0; i < count; i++) {
    const topic = SAMPLE_TOPICS[Math.floor(Math.random() * SAMPLE_TOPICS.length)];
    const media = MEDIA_LIST[Math.floor(Math.random() * MEDIA_LIST.length)];
    const minutesAgo = Math.floor(Math.random() * 330);
    const pub = new Date(Date.now() - minutesAgo * 60000);
    articles.push({
      id: `art-${i}-${Date.now()}`,
      title: topic.title + (Math.random() > 0.7 ? ` [${media} 단독]` : ''),
      summary: `${media} 취재팀이 입수한 단독 보도에 따르면, 해당 사안은 ${topic.tags[0]} 분야에 큰 파장을 일으킬 것으로 전망된다. 관계 당국은 공식 입장을 조율 중이며 추가 브리핑이 예정되어 있다.`,
      media,
      tags: [...topic.tags],
      publishedAt: pub.toISOString()
    });
  }
  return articles.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

/* =====================
   STATE
===================== */
let state = {
  articles: [],
  filteredArticles: [],
  selectedMedia: new Set(),
  activeTags: new Set(),
  manualTags: [],
  searchQuery: '',
  slotInfo: null,
  archive: []
};

/* =====================
   DOM REFS
===================== */
const $ = (id) => document.getElementById(id);

/* =====================
   CLOCK
===================== */
function updateClock() {
  const now = new Date();
  const kst = new Date(now.getTime() + 9 * 3600000);
  const t = kst.toISOString().slice(11,19) + ' KST';
  $('currentTime').textContent = t;
}
setInterval(updateClock, 1000);
updateClock();

/* =====================
   PERIOD DISPLAY
===================== */
function updatePeriodDisplay() {
  const info = getSlotInfo(new Date());
  state.slotInfo = info;
  $('periodFrom').textContent = info.from;
  $('periodTo').textContent = info.to;
  $('slotLabel').textContent = info.label;
}

/* =====================
   RENDER MEDIA LIST
===================== */
function renderMediaList(filter = '') {
  const list = $('mediaList');
  list.innerHTML = '';
  const filtered = MEDIA_LIST.filter(m => m.toLowerCase().includes(filter.toLowerCase()));
  filtered.forEach(media => {
    const item = document.createElement('label');
    item.className = 'media-item' + (state.selectedMedia.has(media) ? ' active' : '');
    item.innerHTML = `<input type="checkbox" ${state.selectedMedia.has(media) ? 'checked' : ''} />${media}`;
    item.querySelector('input').addEventListener('change', (e) => {
      if (e.target.checked) state.selectedMedia.add(media);
      else state.selectedMedia.delete(media);
      item.classList.toggle('active', state.selectedMedia.has(media));
      applyFilters();
    });
    list.appendChild(item);
  });
}

/* =====================
   COLLECT ALL TAGS
===================== */
function getAllTags() {
  const auto = new Set();
  state.articles.forEach(a => a.tags.forEach(t => auto.add(t)));
  return { auto: [...auto], manual: state.manualTags };
}

/* =====================
   RENDER TAG CLOUD
===================== */
function renderTagCloud() {
  const cloud = $('tagCloud');
  cloud.innerHTML = '';
  const { auto, manual } = getAllTags();
  const allTags = [
    ...auto.map(t => ({ label: t, isManual: false })),
    ...manual.map(t => ({ label: t, isManual: true }))
  ];
  if (allTags.length === 0) {
    cloud.innerHTML = '<span style="font-size:0.75rem;color:var(--text-dim)">태그가 없습니다</span>';
    return;
  }
  allTags.forEach(({ label, isManual }) => {
    const chip = document.createElement('span');
    chip.className = 'tag-chip'
      + (isManual ? ' manual' : '')
      + (state.activeTags.has(label) ? ' active' : '');
    chip.innerHTML = label;
    if (isManual) {
      const rm = document.createElement('button');
      rm.className = 'tag-remove';
      rm.innerHTML = '&#10005;';
      rm.title = '태그 삭제';
      rm.addEventListener('click', (e) => {
        e.stopPropagation();
        state.manualTags = state.manualTags.filter(t => t !== label);
        state.activeTags.delete(label);
        renderTagCloud();
        applyFilters();
        showToast(`'${label}' 태그 삭제됨`, 'warn');
      });
      chip.appendChild(rm);
    }
    chip.addEventListener('click', () => {
      if (state.activeTags.has(label)) state.activeTags.delete(label);
      else state.activeTags.add(label);
      chip.classList.toggle('active', state.activeTags.has(label));
      applyFilters();
    });
    cloud.appendChild(chip);
  });
}

/* =====================
   APPLY FILTERS
===================== */
function applyFilters() {
  let result = [...state.articles];
  if (state.selectedMedia.size > 0) {
    result = result.filter(a => state.selectedMedia.has(a.media));
  }
  if (state.activeTags.size > 0) {
    result = result.filter(a =>
      [...state.activeTags].some(tag =>
        a.tags.includes(tag) || a.title.includes(tag) || a.summary.includes(tag)
      )
    );
  }
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    result = result.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.media.toLowerCase().includes(q)
    );
  }
  state.filteredArticles = result;
  renderArticles();
  renderStats();
  renderBarChart();
}

/* =====================
   RENDER ARTICLES
===================== */
function renderArticles() {
  const list = $('articleList');
  const empty = $('emptyState');
  if (state.filteredArticles.length === 0) {
    list.innerHTML = '';
    list.appendChild(empty);
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';
  list.innerHTML = '';
  state.filteredArticles.forEach((art, i) => {
    const card = document.createElement('div');
    card.className = 'article-card';
    card.style.animationDelay = `${i * 0.03}s`;
    const kstTime = new Date(new Date(art.publishedAt).getTime() + 9*3600000);
    const timeStr = kstTime.toISOString().slice(11,16) + ' KST';
    card.innerHTML = `
      <div class="article-header">
        <div class="article-title">${escHtml(art.title)}</div>
        <div class="article-media">${escHtml(art.media)}</div>
      </div>
      <div class="article-summary">${escHtml(art.summary)}</div>
      <div class="article-footer">
        <div class="article-tags">${art.tags.map(t => `<span class="article-tag">${escHtml(t)}</span>`).join('')}</div>
        <div class="article-time">${timeStr}</div>
      </div>
    `;
    list.appendChild(card);
  });
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* =====================
   RENDER STATS
===================== */
function renderStats() {
  $('statTotal').textContent = state.articles.length;
  const mediaSet = new Set(state.articles.map(a => a.media));
  $('statMedia').textContent = mediaSet.size;
  $('statTags').textContent = state.activeTags.size;
  $('statFiltered').textContent = state.filteredArticles.length;
}

/* =====================
   RENDER BAR CHART
===================== */
function renderBarChart() {
  const chart = $('barChart');
  const counts = {};
  state.filteredArticles.forEach(a => { counts[a.media] = (counts[a.media] || 0) + 1; });
  const sorted = Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0,10);
  const max = sorted[0]?.[1] || 1;
  chart.innerHTML = '';
  if (sorted.length === 0) {
    chart.innerHTML = '<span style="font-size:0.75rem;color:var(--text-dim)">데이터 없음</span>';
    return;
  }
  sorted.forEach(([name, cnt]) => {
    const row = document.createElement('div');
    row.className = 'bar-row';
    row.innerHTML = `
      <div class="bar-label-row">
        <span class="bar-name">${escHtml(name)}</span>
        <span class="bar-count">${cnt}</span>
      </div>
      <div class="bar-track"><div class="bar-fill" style="width:${(cnt/max*100).toFixed(1)}%"></div></div>
    `;
    chart.appendChild(row);
  });
}

/* =====================
   RENDER ARCHIVE
===================== */
function renderArchive() {
  const list = $('archiveList');
  list.innerHTML = '';
  if (state.archive.length === 0) {
    list.innerHTML = '<span style="font-size:0.75rem;color:var(--text-dim)">아카이브 없음</span>';
    return;
  }
  state.archive.forEach((entry, i) => {
    const item = document.createElement('div');
    item.className = 'archive-item' + (i === 0 ? ' current' : '');
    item.innerHTML = `
      <span class="archive-slot">${escHtml(entry.label)}</span>
      <span class="archive-count">${entry.count}건</span>
    `;
    item.addEventListener('click', () => showToast('과거 데이터 로드 기능은 백엔드 연동 후 지원됩니다.', 'warn'));
    list.appendChild(item);
  });
}

/* =====================
   LOAD DATA
===================== */
function loadData() {
  updatePeriodDisplay();
  const articles = generateMockArticles(state.slotInfo);
  state.articles = articles;
  state.filteredArticles = [...articles];

  // archive (mock)
  state.archive = [
    { label: state.slotInfo.label + ' (현재)', count: articles.length },
    { label: '이전 호', count: Math.floor(Math.random()*30)+30 },
    { label: '2호 전', count: Math.floor(Math.random()*30)+20 },
  ];

  renderMediaList($('mediaSearch').value);
  renderTagCloud();
  applyFilters();
  renderArchive();
  showToast(`${articles.length}건의 기사를 불러왔습니다.`, 'success');
}

/* =====================
   TOAST
===================== */
let toastTimer = null;
function showToast(msg, type = '') {
  const toast = $('toast');
  toast.textContent = msg;
  toast.className = 'toast show' + (type ? ' ' + type : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.className = 'toast'; }, 2800);
}

/* =====================
   EXPORT
===================== */
function exportCSV() {
  if (state.filteredArticles.length === 0) { showToast('내보낼 기사가 없습니다.', 'error'); return; }
  const rows = [['제목','언론사','태그','발행시각']];
  state.filteredArticles.forEach(a => {
    rows.push([`"${a.title}"`, a.media, a.tags.join('|'), a.publishedAt]);
  });
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url;
  a.download = `news_report_${Date.now()}.csv`; a.click();
  URL.revokeObjectURL(url);
  showToast('CSV 파일이 다운로드되었습니다.', 'success');
}

function exportJSON() {
  if (state.filteredArticles.length === 0) { showToast('내보낼 기사가 없습니다.', 'error'); return; }
  const blob = new Blob([JSON.stringify({ period: state.slotInfo, articles: state.filteredArticles }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url;
  a.download = `news_report_${Date.now()}.json`; a.click();
  URL.revokeObjectURL(url);
  showToast('JSON 파일이 다운로드되었습니다.', 'success');
}

/* =====================
   EVENT LISTENERS
===================== */
$('refreshBtn').addEventListener('click', loadData);
$('clearMediaBtn').addEventListener('click', () => {
  state.selectedMedia.clear();
  renderMediaList();
  applyFilters();
  showToast('언론사 필터가 초기화되었습니다.', '');
});
$('clearTagBtn').addEventListener('click', () => {
  state.activeTags.clear();
  renderTagCloud();
  applyFilters();
});
$('mediaSearch').addEventListener('input', (e) => renderMediaList(e.target.value));
$('articleSearch').addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  applyFilters();
});
$('exportCSV').addEventListener('click', exportCSV);
$('exportJSON').addEventListener('click', exportJSON);

// Manual tag add
function addManualTag() {
  const input = $('tagInput');
  const val = input.value.trim();
  if (!val) { showToast('태그를 입력해주세요.', 'warn'); return; }
  if (state.manualTags.includes(val)) { showToast(`'${val}' 태그가 이미 존재합니다.`, 'warn'); return; }
  const { auto } = getAllTags();
  if (auto.includes(val)) { showToast(`'${val}' 태그는 이미 자동 태그로 존재합니다.`, 'warn'); return; }
  state.manualTags.push(val);
  input.value = '';
  renderTagCloud();
  showToast(`'${val}' 태그가 추가되었습니다.`, 'success');
}
$('addTagBtn').addEventListener('click', addManualTag);
$('tagInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') addManualTag(); });

/* =====================
   INIT
===================== */
loadData();
</script>
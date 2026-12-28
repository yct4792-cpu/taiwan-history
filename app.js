{
const NOW = new Date().getFullYear();
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc = encodeURIComponent;
const store = {get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }};

// ===== 语言：zh / both / en =====
let LANG = ['zh','both','en'].includes(store.get('tw-lang')) ? store.get('tw-lang') : 'zh';
const isEN = () => LANG === 'en';
const L = (zh, en) => isEN() && en ? en : zh;                                   // plain text
const H = (zh, en) => LANG === 'both' && en && en !== zh ? `${esc(zh)}<span class="en-sub">${esc(en)}</span>` : esc(L(zh, en)); // html
const P = (zh, en) => LANG === 'both' ? `<p>${esc(zh)}</p><p class="enp" lang="en">${esc(en)}</p>` : `<p>${esc(L(zh, en))}</p>`;
const sepC = () => isEN() ? ': ' : '：';

const U = {
  title:['台湾历代全史','History of Taiwan'], sub:['从史前到今天 · 时期、主政者、大事、地图一览','From prehistory to today: eras, leaders, events, maps'],
  dark:['深色','Dark'], light:['浅色','Light'],
  overview_h:['从冰河时代的洞穴到晶圆厂','From ice-age caves to chip fabs'],
  overview_lead:['点任意一块即可打开该时期的介绍、主政者、相关大事和同时期的中国。颜色代表历史阶段，色块大小大致反映时期长短（史前按比例压缩）。','Tap any block for the period, who governed, what happened and what China was like then. Colours mark the eras; block size roughly reflects length (prehistory is compressed).'],
  eras:['八大历史阶段','Eight eras'],
  timeline_h:['时期与政权并立时间轴','Timeline of eras and regimes'],
  timeline_lead:['纵向从上到下为时间。左侧是历史时期，中间斜纹是同时并存的政权或联盟，右列是历任主政者。点色条看详情。','Time runs downward. Periods on the left, coexisting regimes hatched in the middle, rulers on the right. Tap a bar.'],
  tl_note:['比例分段压缩：越早的年代压得越紧，1895年以后每百年约600像素。清代巡抚之前没有单一的台湾主政者，故右列留空。','The scale is compressed for early times; after 1895 a century is about 600 px. Before the Qing governors there was no single ruler for Qing Taiwan, so that stretch is blank.'],
  periods_h:['历史时期','Periods'], periods_lead:['按八个阶段排列，点卡片阅读详情。斜纹标记的是同时并存的政权或联盟。','Grouped by era. Hatched cards are coexisting regimes or alliances.'],
  leaders_h:['历代主政者','Leaders'], leaders_lead:['总统与副总统、日本总督、行政院长、省主席、荷兰长官、明郑三代和清代要员。可切换类别或搜索。','Presidents and vice presidents, Japanese governors-general, premiers, provincial governors, Dutch governors, the Zhengs and key Qing officials.'],
  events_h:['台湾大事年表','Timeline of major events'], events_lead:['按年代排列。可按阶段、类别筛选或搜索；“两岸与中国”可单独筛选。','In date order. Filter by era or category, or search; "China" collects events tied to China.'],
  stories_h:['故事','Stories'], stories_lead:['点开阅读。传说和说法会注明。','Tap to read. Legends are marked as such.'],
  map_h:['台湾地图','Maps of Taiwan'], map_lead:['换一种方式看地图。点县市看由来，点圆点看说明。','Switch the view. Tap a county for its story, or a dot for a note.'],
  map_note:['县市界线来自 taiwan-atlas（内政部公开界线数据）；金门、马祖为放大插图；圆点位置为示意。“纳入行政”指名义上首次划归某个行政单位，山区实际控制晚得多。','County outlines from taiwan-atlas (official open data); Kinmen and Matsu are enlarged insets; dots are approximate. "Administered since" means first nominally assigned to a unit; control of the mountains came much later.'],
  graph_h:['人物关系图','Who is connected to whom'], graph_lead:['父子、任用、对手、师承、继任。选择一位人物，或点图上任何名字放到中心；点中心人物打开介绍。','Family, appointments, rivals, mentors and successors. Pick a person or tap any name to centre it; tap the centre for details.'],
  people_h:['历史人物','People'], people_lead:['原住民领袖、开拓者、传教士、社会运动者、政治人物、企业家与艺术家。','Indigenous leaders, pioneers, missionaries, activists, politicians, business people and artists.'],
  laws_h:['宪法、法律、条约与判决','Constitution, laws, treaties and rulings'], laws_lead:['改变台湾的法律文件。点条目看说明。','The legal texts that shaped Taiwan.'],
  strait_h:['两岸与现况','The strait and today'], strait_lead:['台湾地位存在根本分歧。以下并列各方说法，本页不作评判。数据核查日期：2026年12月27日。','Taiwan’s status is fundamentally disputed. Positions are listed side by side and this page takes no side. Figures checked 27 December 2026.'],
  parallel_h:['同一时期的中国与世界','China and the world at the same time'], parallel_lead:['台湾的每个时期，中国处在哪个朝代？世界上又发生了什么？','For each period: which China, and what else was happening.'],
  media_h:['视频与延伸学习','Videos'], media_lead:['视频来自 YouTube，观点属于制作者；在 claude.ai 预览中无法播放，GitHub Pages 网站版可以。','Videos are on YouTube and views are their makers’. They play on the GitHub Pages site, not in the claude.ai preview.'],
  charts_h:['图表与总表','Charts and tables'], charts_lead:['点条形可打开详情。','Tap a bar for details.'],
  sources_h:['资料来源与说明','Sources and notes'],
  foot:['本页内容由 Claude 整理，供学习参考。政治内容力求客观，只记录事实与各方主要说法；重要细节请以原始资料为准。','Compiled by Claude for study. Political topics record facts and each side’s main position; check original sources for anything important.'],
  tabs:{overview:['总览','Overview'],timeline:['时间轴','Timeline'],periods:['时期','Periods'],leaders:['主政者','Leaders'],events:['大事','Events'],stories:['故事','Stories'],map:['地图','Maps'],graph:['关系图','Network'],people:['人物','People'],laws:['法律','Laws'],strait:['两岸','Strait'],parallel:['同期','World'],media:['视频','Videos'],charts:['图表','Charts'],sources:['资料','Sources']}
};
const T = k => L(U[k][0], U[k][1]);

const GROUPS = [['early','史前与原住民','Early peoples','#8a5a2b'],['colonial','荷兰与西班牙','Dutch and Spanish','#c2410c'],['zheng','明郑','Zheng rule','#b22234'],['qing','清朝','Qing','#a16207'],['japan','日本统治','Japanese rule','#6b4c9a'],['roc','战后与戒严','Postwar and martial law','#1d6fa5'],['demo','民主化','Democratisation','#0f766e'],['now','当代','Today','#be123c']].map(([id, zh, en, c]) => ({id, zh, en, c}));
const G = Object.fromEntries(GROUPS.map(g => [g.id, g]));
const PER = D.periods, MAIN = PER.filter(p => !p.k);
const PM = Object.fromEntries(PER.map(p => [p.id, p]));
const col = p => G[p.g].c;
const o = (t, id) => `data-o="${t}:${esc(id)}"`;

const fy = (y, ap) => { if (y == null) return isEN() ? 'present' : '今'; if (y < 0) return isEN() ? (ap ? 'c. ' : '') + (-y).toLocaleString('en') + ' BC' : (ap ? '约' : '') + '前' + (-y); return isEN() ? (ap ? 'c. ' : '') + y : (ap ? '约' : '') + y; };
const span = (s, e, ap) => s === e ? fy(s, ap) : fy(s, ap) + '–' + fy(e);
const yrN = p => { const n = (p.e ?? NOW) - p.s; return isEN() ? `${p.ap ? 'c. ' : ''}${n.toLocaleString('en')} yrs` : `${p.ap ? '约' : ''}${n}年`; };
const perOf = y => MAIN.filter(p => y >= p.s && y < (p.e ?? NOW + 1)).pop() || (y < MAIN[0].s ? MAIN[0] : MAIN[MAIN.length - 1]);

// ===== 同时期的中国 =====
const CHN = [[-30000,-2070,'史前时代','prehistory'],[-2070,-1046,'夏商时期','Xia and Shang'],[-1046,-221,'周朝','Zhou'],[-221,220,'秦汉','Qin and Han'],[220,589,'三国两晋南北朝','the age of division'],[589,618,'隋朝','Sui'],[618,907,'唐朝','Tang'],[907,1279,'五代与宋','Five Dynasties and Song'],[1279,1368,'元朝','Yuan'],[1368,1644,'明朝','Ming'],[1644,1912,'清朝','Qing'],[1912,1949,'中华民国','Republic of China'],[1949,9999,'中华人民共和国','People’s Republic of China']];
const CHE = [[1522,1566,'嘉靖','Jiajing'],[1567,1572,'隆庆','Longqing'],[1573,1620,'万历','Wanli'],[1621,1627,'天启','Tianqi'],[1628,1643,'崇祯','Chongzhen'],[1644,1661,'顺治','Shunzhi'],[1662,1722,'康熙','Kangxi'],[1723,1735,'雍正','Yongzheng'],[1736,1795,'乾隆','Qianlong'],[1796,1820,'嘉庆','Jiaqing'],[1821,1850,'道光','Daoguang'],[1851,1861,'咸丰','Xianfeng'],[1862,1874,'同治','Tongzhi'],[1875,1908,'光绪','Guangxu'],[1909,1911,'宣统','Xuantong']];
const cnAt = y => { const d = CHN.find(r => y >= r[0] && y < r[1]) || CHN[CHN.length - 1], e = CHE.find(r => y >= r[0] && y <= r[1]); return L(d[2], d[3]) + (e && y < 1912 ? (isEN() ? `, ${e[3]} ${y - e[0] + 1}` : `${e[2]}${y - e[0] + 1}年`) : ''); };
const cnRange = (s, e) => { const a = cnAt(s), b = cnAt(Math.min(e ?? NOW, NOW)); return a === b ? a : a + (isEN() ? ' to ' : ' 至 ') + b; };

// ===== 数据 =====
const EV = D.events.map((e, i) => ({...e, i, cn: e.f === 'c'}));
const CATS = {pol:['政治','Politics','#1d6fa5'],war:['战争与冲突','War and conflict','#b22234'],soc:['社会','Society','#6b4c9a'],eco:['经济建设','Economy','#a16207'],cul:['文化教育','Culture','#2f6f6a'],dip:['外交与两岸','Diplomacy','#c2410c'],dis:['灾害','Disasters','#57534e']};
const REG = {pres:['总统','Presidents'],jp:['日本总督','Japanese governors'],pm:['行政院长','Premiers'],pv:['台湾省主政','Provincial heads'],qf:['清代要员','Qing officials'],zh:['明郑','Zheng rulers'],nl:['荷兰长官','Dutch governors'],es:['西班牙','Spanish']};
const REGC = {jp:'#6b4c9a',pm:'#1d6fa5',pv:'#0f766e',qf:'#a16207',zh:'#b22234',nl:'#c2410c',es:'#8a5a2b'};
const RU = D.rulers.map((r, i) => ({...r, i}));
const PR = D.pres.map((r, i) => ({...r, i, sy: +r.s.slice(0, 4) + (+r.s.slice(5, 7) - 1) / 12, ey: r.e ? +r.e.slice(0, 4) + (+r.e.slice(5, 7) - 1) / 12 : NOW + .9}));
const PARTY = {'中国国民党':['#1d4e9e','Kuomintang'],'民主进步党':['#1a8a4b','Democratic Progressive Party']};
const pc = p => (PARTY[p.party] || ['#64748b'])[0];
const partyN = p => L(p.party, (PARTY[p.party] || [])[1]);
const nm = p => L(p.zh, p.en);
const dTxt = s => { if (!s) return fy(null); const [y, m, d] = s.split('-').map(Number); return isEN() ? `${d} ${'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m - 1]} ${y}` : `${y}年${m}月${d}日`; };
const termY = p => `${p.s.slice(0, 4)}–${p.e ? p.e.slice(0, 4) : fy(null)}`;
const ruY = r => r.r === 'nl' || r.s !== r.e ? span(r.s, r.e) : fy(r.s);
const years = p => (p.e ? new Date(p.e) : new Date()) - new Date(p.s);
const PCATS = {ind:['原住民','Indigenous'],early:['海上时代','Age of sail'],col:['荷西时期','Dutch era'],zheng:['明郑','Zheng'],qing:['清代','Qing'],jp:['日治','Japanese era'],post:['接收时期','1945–49'],cold:['戒严时期','Martial law'],miracle:['起飞与党外','1971–87'],demo:['民主化','Democratisation'],now:['当代政治','Today'],biz:['企业','Business'],sci:['学术宗教','Science and faith'],cul:['文化艺术','Arts'],sport:['体育','Sport']};
const PCOL = ['#8a5a2b','#57534e','#c2410c','#b22234','#a16207','#6b4c9a','#be123c','#1d6fa5','#0f766e','#2f6f6a','#3c3b6e','#b4521c','#1a7f7a','#9d4edd','#0369a1'];
const pcol = c => PCOL[Object.keys(PCATS).indexOf(c)];
const PE = D.people.map((r, i) => ({...r, i}));
const life = p => p.b || p.d ? `${p.b ?? '?'}–${p.d ?? ''}` : '';
const LW = D.laws.map((r, i) => ({...r, i, cn: r.f === 'c'}));
const LT = {c:['宪法与增修','Constitution','#0f5e5a'],l:['法律与政策','Laws and policy','#b4521c'],t:['条约与外交文件','Treaties','#1d6fa5'],j:['宪法解释与判决','Court rulings','#6b4c9a']};
const WO = D.world.map((w, i) => ({...w, i}));
const PLC = D.places.map((p, i) => ({...p, i}));
const STO = D.stories.map((s, i) => ({...s, i}));
const CO = Object.fromEntries(D.counties.map(c => [c.code, c]));
const RC = {'北部':'#1d6fa5','中部':'#0f766e','南部':'#b4521c','东部':'#6b4c9a','离岛':'#a16207'};
const evIn = (a, b) => EV.filter(e => e.y >= a && e.y < b);

// ===== 链接 =====
const wiki = (lang, q) => `https://${lang}.wikipedia.org/wiki/Special:Search?search=${enc(q)}&go=Go`;
const yts = q => 'https://www.youtube.com/results?search_query=' + enc(q);
const links = (q, qe) => { q = q.replace(/（.*?）|\(.*?\)/g, ''); qe = qe && qe.replace(/（.*?）|\(.*?\)/g, '');
  return `<div class="links"><button type="button" class="chip" data-wk="zh|${esc(q)}">${esc(L('页内阅读中文维基','Read Chinese Wikipedia here'))}</button>${qe ? `<button type="button" class="chip" data-wk="en|${esc(qe)}">${esc(L('页内阅读英文维基','Read English Wikipedia here'))}</button>` : ''}</div>
<div class="links"><a class="alt" href="${wiki('zh', q)}" target="_blank" rel="noopener">${esc(L('中文维基百科','Chinese Wikipedia'))}</a>${qe ? `<a class="alt" href="${wiki('en', qe)}" target="_blank" rel="noopener">Wikipedia</a>` : ''}<a class="alt" href="${yts(isEN() ? (qe || q) + ' Taiwan history' : q + ' 台湾历史')}" target="_blank" rel="noopener">YouTube</a></div>`; };

const T2 = k => ({reader:L('维基百科阅读器','Wikipedia reader'), loading:L('正在载入…','Loading…'), readFail:L('这里不能直接载入维基百科（claude.ai 预览会拦截外部请求，或网络不通）。请打开 GitHub Pages 网站版，或点下面按钮到维基百科阅读。','Wikipedia can’t load here (the claude.ai preview blocks outside requests, or you are offline). Use the GitHub Pages site or the button below.'), notFound:L('没有找到对应的条目。','No article found.'), openWiki:L('到维基百科打开','Open on Wikipedia'), photoCredit:L('图文来源：维基百科（CC BY-SA）','From Wikipedia (CC BY-SA)')})[k];
// ===== 维基百科 =====
const WCACHE = new Map();
const wget = (lang, path) => { const k = lang + path; if (WCACHE.has(k)) return WCACHE.get(k);
  const pr = fetch(`https://${lang}.wikipedia.org${path}`, {headers: lang === 'zh' ? {'Accept-Language': 'zh-cn'} : {}}).then(r => { if (!r.ok) throw Object.assign(new Error('http'), {status: r.status}); return path.includes('/html/') ? r.text() : r.json(); });
  WCACHE.set(k, pr); pr.catch(() => WCACHE.delete(k)); return pr; };
const wtitle = t => enc(t.replace(/ /g, '_'));
const wsearch = async (lang, q) => { const j = await wget(lang, `/w/api.php?action=query&list=search&srsearch=${enc(q)}&srlimit=1&format=json&origin=*`); return (j && j.query && j.query.search && j.query.search[0] && j.query.search[0].title) || null; };
const wsummary = async (lang, q) => {
  try { const s = await wget(lang, `/api/rest_v1/page/summary/${wtitle(q)}?redirect=true`); if (s && s.type !== 'disambiguation') return s; } catch (e) { if (e.status !== 404) throw e; }
  const t = await wsearch(lang, q); if (!t) return null; return wget(lang, `/api/rest_v1/page/summary/${wtitle(t)}?redirect=true`);
};
const DROP = 'script,style,link,meta,iframe,object,embed,form,input,button,noscript,.mw-editsection,.navbox,.navbox-styles,.ambox,.metadata,.noprint,.mw-empty-elt,.reflist,.mw-references-wrap,sup.mw-ref,sup.reference,.hatnote,.sistersitebox,.side-box,table.sidebar,.mw-cite-backlink';
const SKIP = /^(参考|參考|注释|註釋|脚注|腳註|外部链接|外部連結|参见|參見|延伸阅读|延伸閱讀|参考文献|參考文獻|References|Notes|External links|See also|Further reading|Bibliography|Sources|Citations|Footnotes)/i;
const cleanWiki = (html, lang) => {
  const doc = new DOMParser().parseFromString(html, 'text/html'), b = doc.body;
  b.querySelectorAll(DROP).forEach(x => x.remove());
  b.querySelectorAll('section').forEach(sc => { const h = sc.querySelector('h2'); if (h && h.parentElement === sc && SKIP.test(h.textContent.trim())) sc.remove(); });
  b.querySelectorAll('*').forEach(x => { for (const a of [...x.attributes]) { const n = a.name.toLowerCase(); if (n.startsWith('on') || ['style', 'id', 'data-mw', 'data-parsoid', 'about', 'typeof', 'srcset', 'resource', 'usemap', 'class'].includes(n) && !(n === 'class' && /infobox|wikitable/.test(a.value))) x.removeAttribute(a.name); } });
  b.querySelectorAll('img').forEach(im => { let s = im.getAttribute('src') || ''; if (s.startsWith('//')) s = 'https:' + s; if (!/^https:\/\/upload\.wikimedia\.org\//.test(s)) { im.remove(); return; } im.setAttribute('src', s); im.setAttribute('loading', 'lazy'); im.removeAttribute('width'); im.removeAttribute('height'); });
  b.querySelectorAll('a').forEach(a => { const h = a.getAttribute('href') || '';
    if (h.startsWith('./')) { const t = decodeURIComponent(h.slice(2).split('#')[0]).replace(/_/g, ' '); if (!t || /^(File|文件|Special|Help|Template|Category|Wikipedia|Portal|Talk|User|Draft|Module):/i.test(t)) { a.replaceWith(...a.childNodes); return; } a.setAttribute('href', '#'); a.setAttribute('data-wk', lang + '|' + t); }
    else if (/^(https?:)?\/\//.test(h)) { a.setAttribute('href', h.startsWith('//') ? 'https:' + h : h); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
    else a.removeAttribute('href'); });
  b.querySelectorAll('a[href]').forEach(a => { if (!/^(#|https:\/\/|http:\/\/)/.test(a.getAttribute('href'))) a.removeAttribute('href'); });
  return b.innerHTML;
};
const photoBox = s => s && s.thumbnail && /^https:\/\/upload\.wikimedia\.org\//.test(s.thumbnail.source) ? `<figure class="photo"><img src="${esc(s.thumbnail.source)}" alt="${esc(s.title)}" loading="lazy"><span>${esc(T2('photoCredit'))}</span></figure>` : '';

// ===== 主题 =====
const setTheme = dark => { document.documentElement.classList.toggle('dark', dark); $('themeBtn').textContent = dark ? T('light') : T('dark'); $('themeBtn').setAttribute('aria-pressed', dark); store.set('tw-mode', dark ? 'dark' : 'light'); };
$('themeBtn').onclick = () => setTheme(!document.documentElement.classList.contains('dark'));

// ===== 标签 =====
const VIEWS = Object.keys(U.tabs);
let curView = 'overview';
const show = v => {
  if (!VIEWS.includes(v)) v = 'overview';
  curView = v;
  for (const x of VIEWS) $('v-' + x).classList.toggle('on', x === v);
  for (const b of $('tabs').children) { const on = b.dataset.v === v; b.setAttribute('aria-selected', on); if (on) $('tabs').scrollTo({left: b.offsetLeft - $('tabs').clientWidth / 2 + b.offsetWidth / 2}); }
  if (v === 'timeline') { gw = 0; drawGantt(); }
  if (v === 'graph') { grW = 0; drawGraph(); }
  if (v === 'charts') drawCharts();
};
$('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (location.hash === '#' + b.dataset.v) show(b.dataset.v); else location.hash = b.dataset.v; window.scrollTo({top: 0}); };
addEventListener('hashchange', () => show(location.hash.slice(1)));

const paintStatic = () => {
  document.documentElement.lang = isEN() ? 'en' : 'zh-CN';
  document.title = T('title');
  document.querySelectorAll('[data-t]').forEach(x => { x.textContent = T(x.dataset.t); });
  $('tabs').innerHTML = VIEWS.map(v => `<button type="button" role="tab" data-v="${v}" aria-selected="${v === curView}">${esc(L(...U.tabs[v]))}</button>`).join('');
  document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === LANG));
  setTheme(document.documentElement.classList.contains('dark'));
  $('rq').placeholder = L('搜索姓名、事迹','Search names and notes'); $('eq').placeholder = L('搜索事件，例如“铁路”“二二八”','Search events, e.g. "railway"'); $('mq').placeholder = L('搜索人物','Search people'); $('lq').placeholder = L('搜索，例如“戒严”','Search laws');
  $('mBack').textContent = L('‹ 返回','‹ Back');
};

const chips = (list, cur, attr) => list.map(([k, n, c]) => `<button type="button" class="chip${k === cur ? ' sel' : ''}" ${attr}="${k}" aria-pressed="${k === cur}">${esc(n)}</button>`).join('');
const row = (c, attr, title, sub, r1, r2) => `<button type="button" class="row" style="--c:${c}" ${attr}><span><span class="t">${title}</span><span class="s">${sub}</span></span><span class="y"><b>${r1}</b>${r2 || ''}</span></button>`;

// ===== 总览 =====
const SHORT = {paleo:['旧石器','Stone Age'],dapen:['大坌坑','Farming'],neo:['圆山卑南','Neolithic'],iron:['铁器村社','Iron Age'],pirate:['海商海盗','Traders'],dutch:['荷治','Dutch'],zheng:['明郑','Zheng'],qing1:['清初','Early Qing'],qing2:['拓垦民变','Settlers'],qing3:['开港','Ports'],qing4:['建省','Reform'],jp1:['日治前期','Japan I'],jp2:['日治中期','Japan II'],jp3:['皇民化','War'],post:['二二八','228'],cold:['戒严','Martial law'],miracle:['起飞','Take-off'],lee:['民主化','Democracy'],chen:['扁时代','Chen'],ma:['马时代','Ma'],tsai:['蔡时代','Tsai'],lai:['赖时代','Lai']};
const drawOverview = () => {
  $('ribbon').innerHTML = MAIN.map(p => { const n = (p.e ?? NOW) - p.s, w = p.s < 1600 ? Math.log10(n) * 1.1 : Math.sqrt(n);
    return `<button type="button" ${o('p', p.id)} style="background:${col(p)};flex:${w.toFixed(2)} 1 0"><b>${esc(L(...SHORT[p.id]))}</b><i>${esc(fy(p.s, p.ap))}</i></button>`; }).join('');
  $('legend').innerHTML = GROUPS.map(g => `<span style="--c:${g.c}">${esc(L(g.zh, g.en))}</span>`).join('');
  $('stats').innerHTML = [[NOW - 1624, L('年（荷兰人进驻至今）','years since the Dutch landed')], [EV.length, L('件历史大事','events')], [PE.length, L('位人物','people')], [D.counties.length, L('个县市','counties and cities')]].map(([a, b]) => `<div class="stat"><b>${a}</b><span>${esc(b)}</span></div>`).join('');
  $('groups').innerHTML = GROUPS.map(g => { const ps = PER.filter(p => p.g === g.id), s = Math.min(...ps.map(p => p.s)), m = ps.filter(p => !p.k), e = m.some(p => p.e == null) ? null : Math.max(...m.map(p => p.e)), ne = EV.filter(x => perOf(x.y).g === g.id).length;
    return `<div class="gcard" style="--c:${g.c}"><h4>${H(g.zh, g.en)}</h4><div class="small">${esc(span(s, e, s < 1000))} · ${esc(L(`${ps.length}个时期 · ${ne}件大事`, `${ps.length} periods · ${ne} events`))}</div><div class="chips">${ps.map(p => `<button type="button" class="chip" ${o('p', p.id)}>${esc(nm(p))}</button>`).join('')}</div></div>`; }).join('');
};

// ===== 时间轴 =====
const SEG = [[-30000,-4000,.0022],[-4000,200,.022],[200,1550,.07],[1550,1624,1.3],[1624,1895,2.2],[1895,NOW + 1,6]];
const Y = y => { let p = 0; for (const [a, b, k] of SEG) { if (y <= b) return p + (Math.max(y, a) - a) * k; p += (b - a) * k; } return p; };
const TICKS = [-30000,-4000,200,1000,1550,1624,1662,1683,1720,1760,1800,1840,1875,1895,1915,1930,1945,1960,1975,1990,2000,2010,2020];
const BARS = () => [
  ...RU.filter(r => r.r === 'nl' || r.r === 'zh' || r.r === 'jp' || (r.r === 'qf' && r.zh.includes('巡抚') && r.s >= 1885)).map(r => ({s: r.s, e: r.e, c: REGC[r.r], n: nm(r), a: o('u', r.i)})),
  ...PR.map(p => ({s: p.sy, e: p.ey, c: pc(p), n: nm(p), a: o('r', p.i)}))].sort((a, b) => a.s - b.s);
let gw = 0;
const drawGantt = () => {
  const g = $('gantt'), W = g.clientWidth; if (!W || W === gw) return; gw = W;
  const ax = 48, rw = Math.max(92, W * .28), mw = (W - ax - rw - 8), main = mw * .68, side = mw - main, H0 = Y(NOW + 1) + 10;
  g.style.height = H0 + 'px'; g.style.marginTop = '36px';
  let h = TICKS.map(t => `<div class="tick" style="top:${Y(t).toFixed(1)}px"><span>${esc(t < 0 ? L('前' + -t, -t / 1000 + 'k BC') : t)}</span></div>`).join('');
  h += `<div class="lanehd" style="left:${ax}px">${esc(L('历史时期','Periods'))}</div><div class="lanehd" style="left:${(ax + main).toFixed(0)}px">${esc(L('并存','Alongside'))}</div><div class="lanehd" style="left:${(W - rw).toFixed(0)}px">${esc(L('主政者','Rulers'))}</div>`;
  let sideEnd = -1e9, sideCol = 0;
  for (const p of PER) {
    const top = Y(p.s), ht = Math.max(p.k ? 24 : 16, Y(p.e ?? NOW + 1) - top);
    let x = ax, w = main - 3;
    if (p.k) { if (p.id === 'spain') { x = ax + main + side / 2; w = side / 2 - 3; } else { x = ax + main; w = p.id === 'middag' ? side / 2 - 3 : side - 3; } }
    h += `<button type="button" class="bar${p.k ? ' period' : ''}${ht < 34 || w < 60 ? ' tiny' : ''}" ${o('p', p.id)} style="top:${top.toFixed(1)}px;height:${ht.toFixed(1)}px;left:${x.toFixed(1)}px;width:${w.toFixed(1)}px;background-color:${col(p)}" title="${esc(nm(p))}"><b>${esc(nm(p))}</b>${ht < 34 || p.k ? '' : esc(span(p.s, p.e, p.ap))}</button>`;
  }
  for (const r of BARS()) { const top = Y(r.s), ht = Math.max(3, Y(r.e ?? NOW + 1) - top - 1);
    h += `<button type="button" class="bar pres" ${r.a} style="top:${top.toFixed(1)}px;height:${ht.toFixed(1)}px;left:${(W - rw).toFixed(1)}px;width:${rw.toFixed(1)}px;background-color:${r.c}" title="${esc(r.n)}">${ht >= 12 ? esc(r.n) : ''}</button>`; }
  g.innerHTML = h;
};
new ResizeObserver(() => { if ($('v-timeline').classList.contains('on')) drawGantt(); }).observe($('gantt'));

// ===== 时期 =====
const drawPeriods = () => {
  $('perList').innerHTML = GROUPS.map(g => `<div class="ghead" style="--c:${g.c}">${esc(L(g.zh, g.en))}</div><div class="dgrid">${PER.filter(p => p.g === g.id).map(p =>
    `<button type="button" class="dcard" style="--c:${col(p)}${p.k ? ';background-image:repeating-linear-gradient(45deg,transparent 0 10px,rgba(127,127,127,.08) 10px 20px)' : ''}" ${o('p', p.id)}><h4>${H(p.zh, p.en)}</h4><div class="yr">${esc(span(p.s, p.e, p.ap))} · ${esc(yrN(p))}</div><div class="meta">${esc(L('中心','Centre'))}${sepC()}${esc(L(p.cz, p.ce))}<br>${esc(L('人物','Figures'))}${sepC()}${esc(L(p.fz, p.fe))}</div></button>`).join('')}</div>`).join('');
};

// ===== 主政者 =====
let rmode = 'pres';
const presRow = p => row(pc(p), o('r', p.i), H(p.zh, p.en), `${esc(partyN(p))}${p.vz !== '—' ? ` · ${esc(L('副总统','VP'))}${sepC()}${esc(L(p.vz, p.ve))}` : ''}`, esc(termY(p)));
const ruRow = r => row(REGC[r.r], o('u', r.i), H(r.zh, r.en), esc(L(r.nz, r.ne)), esc(ruY(r)));
const drawRulers = () => {
  const q = $('rq').value.trim().toLowerCase();
  $('rmodes').innerHTML = chips(['pres','jp','pm','pv','qf','zh','nl'].map(k => [k, L(...REG[k])]), rmode, 'data-rm');
  const m = o2 => !q || Object.values(o2).join(' ').toLowerCase().includes(q);
  let list, html;
  if (rmode === 'pres') { list = PR.filter(m); html = list.slice().reverse().map(presRow).join(''); }
  else { list = RU.filter(r => (r.r === rmode || (rmode === 'nl' && r.r === 'es')) && m(r)); html = (rmode === 'pm' ? list.slice().reverse() : list).map(ruRow).join(''); }
  $('rcount').textContent = L(`共 ${list.length} 条`, `${list.length} entries`);
  $('rulList').innerHTML = `<div class="rlist">${html}</div>`;
};
$('rmodes').onclick = e => { const b = e.target.closest('[data-rm]'); if (!b) return; rmode = b.dataset.rm; drawRulers(); };
$('rq').addEventListener('input', drawRulers);

// ===== 大事 =====
let ecat = '';
const evCard = e => { const p = perOf(e.y);
  return `<button type="button" class="ev" style="--c:${col(p)}" ${o('e', e.i)}><div class="yr">${esc(fy(e.y, e.y < 1000))}<span class="tag">${esc(L(...CATS[e.c]))}</span>${e.cn ? `<span class="tag cn">${esc(L('两岸与中国','China'))}</span>` : ''}</div><div class="tt">${H(e.zh, e.en)}</div><div class="ds">${esc(L(e.dz, e.de))}</div></button>`; };
const drawEvents = () => {
  $('ecats').innerHTML = chips([['', L('全部','All')], ...Object.entries(CATS).map(([k, v]) => [k, L(v[0], v[1])]), ['cn', L('两岸与中国','China')]], ecat, 'data-c');
  const q = $('eq').value.trim().toLowerCase(), g = $('eg').value;
  const list = EV.filter(e => (!ecat || (ecat === 'cn' ? e.cn : e.c === ecat)) && (!g || perOf(e.y).g === g) && (!q || (e.y + e.zh + e.dz + e.en + e.de).toLowerCase().includes(q)));
  $('ecount').textContent = L(`共 ${list.length} 件`, `${list.length} events`);
  $('evList').innerHTML = list.map(evCard).join('') || `<p class="small">${esc(L('没有匹配的事件。','No event matches.'))}</p>`;
};
$('ecats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; ecat = b.dataset.c; drawEvents(); };
$('eq').addEventListener('input', drawEvents); $('eg').addEventListener('input', drawEvents);
const prepEvents = () => { const v = $('eg').value; $('eg').innerHTML = `<option value="">${esc(L('全部阶段','All eras'))}</option>` + GROUPS.map(g => `<option value="${g.id}">${esc(L(g.zh, g.en))}</option>`).join(''); $('eg').value = v; drawEvents(); };

// ===== 故事 =====
const drawStories = () => { $('stoList').innerHTML = STO.map(s => `<button type="button" class="scard" ${o('st', s.i)}><span class="tag">${esc(fy(s.y, s.y < 1000))}</span><h4>${H(s.zh, s.en)}</h4><p>${esc(L(s.bz, s.be))}</p></button>`).join(''); };

// ===== 地图 =====
let mmode = 'county', myear = NOW, hsel = 0, timer = 0;
const proj = (f, lon, lat) => { const [w, , , n, x0, y0, k] = TWFR[f]; return [x0 + (lon - w) * k * TWK, y0 + (n - lat) * k]; };
const SINCE = [[1300,'#0f5e5a','元明','Yuan–Ming'],[1684,'#b4521c','清初1684','1684'],[1723,'#d98a3d','1723','1723'],[1812,'#a16207','1812','1812'],[1875,'#6b4c9a','1875','1875'],[1915,'#1d6fa5','1915以后','1915 on']];
const sinceC = y => SINCE.filter(s => y >= s[0]).pop()?.[1] || SINCE[0][1];
const paths = fill => Object.entries(TWMAP).map(([code, [d]]) => `<path class="st" d="${d}" fill="${fill(CO[code])}" ${o('s', code)} tabindex="0" role="button" aria-label="${esc(nm(CO[code]))}"></path>`).join('');
const frames = () => ['kinmen','matsu'].map(f => { const [w, s, e, n, x0, y0, k] = TWFR[f], W = (e - w) * k * TWK, Hh = (n - s) * k; return `<rect class="frame" x="${x0 - 3}" y="${y0 - 3}" width="${(W + 6).toFixed(0)}" height="${(Hh + 6).toFixed(0)}" rx="6"/>`; }).join('');
const labels = () => Object.entries(TWMAP).filter(([c]) => !['10018','10020','63000','10017','09007','09020'].includes(c)).map(([c, [, x, y]]) => `<text x="${x}" y="${y + 4}" text-anchor="middle">${esc(isEN() ? CO[c].en.replace(/ (County|City)/, '') : CO[c].zh.slice(0, 2))}</text>`).join('')
  + `<text class="dk" x="62" y="88" text-anchor="middle">${esc(L('金门','Kinmen'))}</text><text class="dk" x="62" y="208" text-anchor="middle">${esc(L('马祖','Matsu'))}</text><text class="dk" x="337" y="18" text-anchor="middle">${esc(L('基隆','Keelung'))}</text><text class="dk" x="305" y="32" text-anchor="middle">${esc(L('台北','Taipei'))}</text>`;
const dot = (x, y, label, attr, color) => `<g class="pin" ${attr} tabindex="0" role="button" aria-label="${esc(label)}" style="cursor:pointer"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${color}" stroke="#fff" stroke-width="2"/><text class="dk" x="${(x + (x > 300 ? -9 : 9)).toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${x > 300 ? 'end' : 'start'}">${esc(label)}</text></g>`;
const countyTable = () => `<h3>${esc(L('县市总表','All counties and cities'))}</h3><div class="scroll"><table><thead><tr>${[L('县市','County'), L('治所','Seat'), L('纳入行政','Since'), L('旧名','Old name')].map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${D.counties.map(c => `<tr><td class="name"><button type="button" ${o('s', c.code)}>${esc(nm(c))}</button></td><td>${esc(L(c.sz, c.se))}</td><td>${c.since}</td><td>${esc(L(c.oz, c.oe))}</td></tr>`).join('')}</tbody></table></div>`;
const legend = list => `<div class="legend">${list.map(([c, n]) => `<span style="--c:${c}">${esc(n)}</span>`).join('')}</div>`;
const drawMap = () => {
  const svg = $('map'), ctrl = $('mctrl'), below = $('mbelow');
  $('mmodes').innerHTML = chips([['county', L('今日县市','Counties today')], ['since', L('开发年代','Growth of rule')], ['places', L('古今地名','Old place names')], ['sites', L('时代地点','Sites by era')]], mmode, 'data-mm');
  if (mmode === 'county') {
    ctrl.innerHTML = legend(Object.entries(RC).map(([k, c]) => [c, L(k, {'北部':'North','中部':'Centre','南部':'South','东部':'East','离岛':'Outlying islands'}[k])]));
    svg.innerHTML = frames() + paths(c => RC[c.rz]) + labels();
    below.innerHTML = countyTable();
  } else if (mmode === 'since') {
    if (!$('yr')) ctrl.innerHTML = `<div class="slider"><b id="yb"></b><input id="yr" type="range" min="1281" max="${NOW}" value="${myear}" aria-label="year"><button type="button" id="play"></button></div><div id="sleg"></div><p class="count" id="scount"></p>`;
    $('yb').textContent = myear; $('yr').value = myear; $('play').textContent = timer ? L('暂停','Pause') : L('播放','Play');
    $('sleg').innerHTML = legend([...SINCE.map(s => [s[1], L(s[2], s[3])]), ['#d9dde5', L('尚未设治','Not yet administered')]]);
    const on = D.counties.filter(c => c.since <= myear);
    $('scount').textContent = L(`到 ${myear} 年，今天的 22 个县市中有 ${on.length} 个所在地区已纳入某一行政区`, `By ${myear}, ${on.length} of today’s 22 counties lay within some administrative unit`);
    svg.innerHTML = frames() + paths(c => c.since <= myear ? sinceC(c.since) : '#d9dde5') + labels();
    $('yr').oninput = e => { stop(); myear = +e.target.value; drawMap(); };
    $('play').onclick = () => { if (timer) { stop(); drawMap(); return; } const steps = [1281, 1684, 1723, 1812, 1875, 1915, 1953, NOW]; let k = 0; myear = steps[0]; timer = setInterval(() => { myear = steps[++k]; if (k >= steps.length - 1) stop(); drawMap(); }, 1100); drawMap(); };
    below.innerHTML = '';
  } else if (mmode === 'places') {
    ctrl.innerHTML = `<p class="small">${esc(L('红点为旧地名所在位置，点开看改名经过。','Red dots mark old names; tap for the story.'))}</p>`;
    svg.innerHTML = frames() + paths(() => '#cfe3e0') + PLC.map(p => { const [x, y] = proj('main', p.lon, p.lat); return `<g class="pin" ${o('g', p.i)} tabindex="0" role="button" aria-label="${esc(L(p.oz, p.oe))}" style="cursor:pointer"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="#b22234" stroke="#fff" stroke-width="1.5"/></g>`; }).join('');
    below.innerHTML = `<h3>${esc(L('古今地名对照','Old and new names'))}</h3><div class="scroll"><table><thead><tr><th>${esc(L('旧名','Old'))}</th><th>${esc(L('今名','Today'))}</th><th>${esc(L('说明','Note'))}</th></tr></thead><tbody>${PLC.map(p => `<tr><td class="name"><button type="button" ${o('g', p.i)}>${esc(L(p.oz, p.oe))}</button></td><td>${esc(L(p.nz, p.ne))}</td><td>${esc(L(p.mz, p.me))}</td></tr>`).join('')}</tbody></table></div>`;
  } else {
    const m = X.maps[hsel];
    ctrl.innerHTML = `<div class="chips">${chips(X.maps.map((x, i) => [i, L(x[0], x[1])]), hsel, 'data-hs')}</div>`;
    svg.innerHTML = frames() + paths(() => '#cfe3e0') + m[2].map((p, i) => { const [x, y] = proj('main', p[2], p[3]); return dot(x, y, L(p[0], p[1]), `data-site="${i}"`, '#b4521c'); }).join('');
    below.innerHTML = `<div class="rlist">${m[2].map(p => `<div class="pos"><h4>${H(p[0], p[1])}</h4>${P(p[4], p[5])}</div>`).join('')}</div>`;
  }
};
const stop = () => { clearInterval(timer); timer = 0; };
$('mmodes').onclick = e => { const b = e.target.closest('[data-mm]'); if (!b) return; stop(); mmode = b.dataset.mm; myear = NOW; $('mctrl').innerHTML = ''; drawMap(); };
$('mctrl').addEventListener('click', e => { const b = e.target.closest('[data-hs]'); if (!b) return; hsel = +b.dataset.hs; drawMap(); });
$('map').addEventListener('click', e => { const s = e.target.closest('[data-site]'); if (!s) return; const card = $('mbelow').querySelectorAll('.pos')[s.dataset.site]; if (card) { card.scrollIntoView({block: 'center', behavior: 'smooth'}); card.style.borderColor = '#b4521c'; setTimeout(() => card.style.borderColor = '', 1800); } });

// ===== 关系图 =====
const RELT = {f:['亲属','Family','#b22234'],w:['任用与同道','Work','#1d6fa5'],r:['对手','Rivals','#c2410c'],m:['提携','Mentor','#0f766e'],s:['继任','Successor','#6b4c9a']};
const NODE = n => { const p = PR.slice().reverse().find(x => x.zh === n); if (p) return {t:'r', id:p.i, en:p.en, c:pc(p)};
  const m = PE.find(x => x.zh === n || x.zh.startsWith(n)); if (m) return {t:'m', id:m.i, en:m.en, c:pcol(m.c)};
  const u = RU.find(x => x.zh.startsWith(n)); if (u) return {t:'u', id:u.i, en:u.en, c:REGC[u.r]};
  return {t:'', id:null, en:{'高玉树':'Henry Kao','张俊雄':'Chang Chun-hsiung'}[n] || n, c:'#78716c'}; };
const nName = n => L(n, NODE(n).en);
const deg = {}; for (const r of D.rel) { deg[r.a] = (deg[r.a] || 0) + 1; deg[r.b] = (deg[r.b] || 0) + 1; }
const GNODES = Object.keys(deg).sort((a, b) => deg[b] - deg[a]);
let gCenter = '蒋介石', grW = 0;
const prepGraph = () => {
  $('gsel').innerHTML = GNODES.map(n => `<option value="${esc(n)}">${esc(nName(n))} (${deg[n]})</option>`).join(''); $('gsel').value = gCenter;
  $('glegend').innerHTML = Object.values(RELT).map(r => `<span style="--c:${r[2]}">${esc(L(r[0], r[1]))}</span>`).join('');
  grW = 0;
};
$('gsel').addEventListener('input', () => { gCenter = $('gsel').value; grW = 0; drawGraph(); });
const drawGraph = () => {
  const svg = $('graph'), W = svg.clientWidth; if (!W || W === grW) return; grW = W;
  const rel = D.rel.filter(r => r.a === gCenter || r.b === gCenter).map(r => ({n: r.a === gCenter ? r.b : r.a, t: r.t, zh: r.zh, en: r.en}));
  const n = rel.length, two = n > 10, Hh = Math.round(W < 520 ? W * 1.1 : Math.min(620, W * .7)), cx = W / 2, cy = Hh / 2, R = Math.min(W, Hh) / 2 - 42;
  svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`); svg.setAttribute('height', Hh);
  const pts = rel.map((r, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, n) + (n === 2 ? Math.PI / 2 : 0), rr = two && i % 2 ? R * .6 : R; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
  let h = rel.map((r, i) => `<line x1="${cx}" y1="${cy}" x2="${pts[i][0].toFixed(1)}" y2="${pts[i][1].toFixed(1)}" stroke="${RELT[r.t][2]}" stroke-width="2.5" opacity=".75"/>`).join('');
  h += rel.map((r, i) => `<g class="nd" data-g="${esc(r.n)}" tabindex="0" role="button" aria-label="${esc(nName(r.n))}"><circle cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="9" fill="${NODE(r.n).c}"/><text x="${pts[i][0].toFixed(1)}" y="${(pts[i][1] + 23).toFixed(1)}" text-anchor="middle">${esc(nName(r.n))}</text></g>`).join('');
  const C = NODE(gCenter);
  h += `<g class="nd" ${C.t ? o(C.t, C.id) : `data-wk="zh|${esc(gCenter)}"`} tabindex="0" role="button" aria-label="${esc(nName(gCenter))}"><circle cx="${cx}" cy="${cy}" r="16" fill="${C.c}"/><text x="${cx}" y="${cy + 34}" text-anchor="middle" font-weight="700">${esc(nName(gCenter))}</text></g>`;
  svg.innerHTML = h;
  $('gcount').textContent = L(`共 ${n} 条关系`, `${n} links`);
  $('glist').innerHTML = rel.map(r => row(RELT[r.t][2], `data-g="${esc(r.n)}"`, H(r.n, NODE(r.n).en), esc(L(r.zh, r.en)), esc(L(RELT[r.t][0], RELT[r.t][1])))).join('');
};
new ResizeObserver(() => { if ($('v-graph').classList.contains('on')) drawGraph(); }).observe($('graph'));
document.addEventListener('click', e => { const g = e.target.closest('[data-g]'); if (!g) return; gCenter = g.getAttribute('data-g'); $('gsel').value = gCenter; grW = 0; drawGraph(); $('graph').scrollIntoView({block: 'nearest'}); });
document.addEventListener('keydown', e => { const t = e.target.closest && e.target.closest('#graph .nd, #map [role=button]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', {bubbles: true})); } });

// ===== 人物 =====
let mcat = '';
const drawPeople = () => {
  $('mcats').innerHTML = chips([['', L('全部','All')], ...Object.entries(PCATS).map(([k, v]) => [k, L(v[0], v[1])])], mcat, 'data-mc');
  const q = $('mq').value.trim().toLowerCase();
  const list = PE.filter(p => (!mcat || p.c === mcat) && (!q || (p.zh + p.en + p.dz + p.de).toLowerCase().includes(q)));
  $('mcount').textContent = L(`共 ${list.length} 位`, `${list.length} people`);
  $('peoList').innerHTML = list.map(p => `<button type="button" class="dcard" style="--c:${pcol(p.c)}" ${o('m', p.i)}><h4>${esc(nm(p))}</h4><div class="yr">${esc(isEN() ? p.zh : p.en)}${life(p) ? ' · ' + life(p) : ''}</div><div class="meta">${esc(L(p.dz, p.de))}</div></button>`).join('');
};
$('mcats').onclick = e => { const b = e.target.closest('[data-mc]'); if (!b) return; mcat = b.dataset.mc; drawPeople(); };
$('mq').addEventListener('input', drawPeople);

// ===== 法律 =====
let lmode = 'c';
const drawLaws = () => {
  const q = $('lq').value.trim().toLowerCase();
  $('lmodes').innerHTML = chips(Object.entries(LT).map(([k, v]) => [k, `${L(v[0], v[1])}${isEN() ? ' (' : '（'}${LW.filter(l => l.t === k).length}${isEN() ? ')' : '）'}`]), q ? '' : lmode, 'data-lm');
  const list = LW.filter(l => q ? (l.y + l.zh + l.en + l.dz + l.de).toLowerCase().includes(q) : l.t === lmode).sort((a, b) => a.y - b.y);
  $('lcount').textContent = L(`共 ${list.length} 条`, `${list.length} entries`);
  $('lawList').innerHTML = `<div class="rlist">${list.map(l => row(LT[l.t][2], o('l', l.i), H(l.zh, l.en), esc(L(l.dz, l.de)), l.y, esc(L(...LT[l.t])))).join('')}</div>`;
};
$('lmodes').onclick = e => { const b = e.target.closest('[data-lm]'); if (!b) return; lmode = b.dataset.lm; $('lq').value = ''; drawLaws(); };
$('lq').addEventListener('input', drawLaws);

// ===== 两岸与现况 =====
let smode = 'pos';
const pos = (a, b, c, d) => `<div class="pos"><h4>${H(a, b)}</h4>${P(c, d)}</div>`;
const drawStrait = () => {
  $('smodes').innerHTML = chips([['pos', L('各方立场','Positions')], ['map', L('台海地图','Strait map')], ['dip', L('法理与外交','Law and diplomacy')], ['eco', L('经济与芯片','Economy and chips')], ['soc', L('人口与社会','Society')]], smode, 'data-sm');
  let h = '';
  if (smode === 'pos') h = X.pos.map(p => pos(...p)).join('');
  if (smode === 'map') {
    const RX = l => (l - 116.5) * 50 * .92, RY = a => (27.5 - a) * 50;
    h = `<div class="mapbox"><svg class="rmap" viewBox="-10 0 390 405" role="img" aria-label="Taiwan Strait"><path d="${REGION}" fill="var(--bg2)" stroke="var(--ink2)" stroke-width=".6"/><path d="M${RX(122)} ${RY(27)}L${RX(118)} ${RY(23)}" stroke="#b4521c" stroke-width="2" stroke-dasharray="6 5" fill="none"/>${X.region.map((p, i) => { const x = RX(p[2]), y = RY(p[3]), below = x < 70, left = !below && x < 180, of = p[6] || (below ? [0, 22, 'middle'] : left ? [-11, 4, 'end'] : [11, 4, 'start']); return `<g class="pin" data-rg="${i}" tabindex="0" role="button"><circle cx="${x}" cy="${y}" r="6" fill="#0f5e5a" stroke="#fff" stroke-width="2"/><text x="${x + of[0]}" y="${y + of[1]}" text-anchor="${of[2]}">${esc(L(p[0], p[1]))}</text></g>`; }).join('')}</svg></div><div class="pos" id="rginfo"></div><p class="small">${esc(L('虚线：所谓“海峡中线”，并非条约界线，北京不承认。','Dashed: the “median line”, not a treaty boundary and not recognised by Beijing.'))}</p>`;
  }
  if (smode === 'dip') h = `<h3>${esc(L('法律与历史争议','Legal disputes'))}</h3>` + X.legal.map(p => pos(...p)).join('') + `<h3>${esc(L('正式邦交国：12个（2026年5月名单）','12 formal allies (list as of May 2026)'))}</h3><div class="pos"><p>${esc(X.allies)}</p></div>` + pos('军事与军售','Military and arms','近年解放军军机、军舰活动频繁，多次环台演习。美国军售持续引起北京抗议；140亿美元一案到2026年12月仍待决定。','PLA aircraft, ships and drills around Taiwan are frequent. US arms sales draw Beijing’s protests; a US$14bn package was still undecided in December 2026.');
  if (smode === 'eco') h = pos('2026年经济','2026 economy','预测实质增长13.28%（1978年以来最高），2027年6.51%；商品出口预测约9386亿美元。AI需求是主因。','Forecast real growth 13.28%, the highest since 1978, and 6.51% in 2027; goods exports about US$939bn, driven by AI demand.')
    + pos('台积电','TSMC','2026年第三季占前十大晶圆代工营收74%（TrendForce）。美国亚利桑那投资计划累计2650亿美元（2026年7月宣布），另在日本熊本、德国德累斯顿设厂。','74% of top-ten foundry revenue in Q3 2026 (TrendForce). Arizona plans total US$265bn (July 2026), with fabs also in Kumamoto and Dresden.')
    + pos('“硅盾”之争','The “silicon shield” debate','有人认为芯片地位让各方不敢轻启战端；也有人认为它反而增加争夺风险，且产能外移会削弱这层保护。','Some argue chips deter conflict; others say they raise the stakes, or that moving fabs abroad weakens the shield.')
    + pos('能源','Energy','最后一座运转中的核电机组2025年5月停机。2026年11月公投通过废除“非核家园”政策。','The last operating reactor shut in May 2025. A November 2026 referendum dropped the “nuclear-free homeland” policy.')
    + `<h3>${esc(L('产业演变','How the economy changed'))}</h3>` + X.stages.map(s => pos(...s)).join('');
  if (smode === 'soc') h = pos('2026年11月底人口：2319.8万','23,197,511 people in November 2026','连续35个月减少。2026年1–11月出生85,404人、死亡182,879人；65岁以上占20.88%，已属超高龄社会。','Down for 35 months running. January to November: 85,404 births and 182,879 deaths. 20.88% are 65 or older.')
    + pos('族群与语言（比例为约数）','Peoples and languages (approximate)','闽南（约七成）、客家（约一成半）、战后外省族群、原住民族（约2.5%，官方认定16族，另有平埔族群依新法认定）、新住民及其子女。通行国语，另有台语、客语和多种原住民语言。','Hoklo (about 70%), Hakka (about 15%), post-war mainlanders, Indigenous peoples (about 2.5%; 16 recognised peoples plus Plains groups under a new law) and newer immigrants. Mandarin, Taiwanese, Hakka and many Indigenous languages are spoken.')
    + pos('信仰','Religion','佛教、道教与民间信仰交融，妈祖绕境是年度盛事；另有基督宗教等。','Buddhism, Daoism and folk religion blend; the Mazu pilgrimage is a yearly highlight.')
    + pos('社会制度','Institutions','全民健保（1995）、九年义务教育（1968，2014年起推十二年国教）、定期直选与活跃的公民社会；同婚2019年合法化。','National health insurance, universal schooling, regular direct elections, an active civil society and same-sex marriage since 2019.');
  $('strBody').innerHTML = h;
  if (smode === 'map') rgInfo(1);
};
const rgInfo = i => { const p = X.region[i]; $('rginfo').innerHTML = `<h4>${H(p[0], p[1])}</h4>${P(p[4], p[5])}`; };
$('smodes').onclick = e => { const b = e.target.closest('[data-sm]'); if (!b) return; smode = b.dataset.sm; drawStrait(); };
$('strBody').addEventListener('click', e => { const g = e.target.closest('[data-rg]'); if (g) rgInfo(+g.dataset.rg); });

// ===== 同期 =====
const wIn = (a, b) => WO.filter(w => w.y >= a && w.y < b);
const wChip = w => `<button type="button" class="chip" ${o('w', w.i)}>${esc(fy(w.y, w.y < 0))} ${esc(L(w.zh, w.en))}<span class="small"> ${esc(L(w.rz, w.re))}</span></button>`;
const drawParallel = () => {
  $('parList').innerHTML = MAIN.map(p => { const ws = wIn(p.s, p.e ?? NOW + 1);
    return `<div class="pcard" style="border-top:5px solid ${col(p)}"><h4><button type="button" style="border:0;background:none;padding:0;font:inherit;color:inherit;text-align:left" ${o('p', p.id)}>${H(p.zh, p.en)}</button></h4><div class="small">${esc(span(p.s, p.e, p.ap))}</div><div class="lab">${esc(L('同时期的中国','China then'))}</div><div>${esc(cnRange(p.s, p.e))}</div>${ws.length ? `<div class="lab">${esc(L('中国与世界大事','Events elsewhere'))}</div><div class="chips">${ws.map(wChip).join('')}</div>` : ''}</div>`; }).join('');
};

// ===== 视频 =====
const VID = [['3e7NoAsbLzo','The ENTIRE History of TAIWAN','en'],['iOl1ML3EJKY','Taiwan - The Making of a Nation','en'],['wqIIjNOxrgM','台湾演义：台湾前史','zh'],['Riqs7VpWgKs','台湾吧：大航海时代的台湾','zh'],['HMFqGUMFG48','郑成功传奇（英文配音）','zh'],['Pi0uxWd8l0c','公视：被遗忘的大员市镇与热兰遮城','zh'],['EyLbahlTcFM','纪录片：光复初期与二二八事件','zh'],['TuxQWWX47uE','台湾演义：二二八事件始末','zh'],['JSd8lFVagP4','台湾演义：关系台湾的战争','zh'],['bAQK-PmXocc','A Chip Odyssey: Taiwan’s semiconductor journey','en']];
const drawMedia = () => {
  if ($('mediaBody').dataset.l === LANG) return; $('mediaBody').dataset.l = LANG;
  const list = isEN() ? VID.filter(v => v[2] === 'en').concat(VID.filter(v => v[2] !== 'en')) : VID.filter(v => v[2] === 'zh').concat(VID.filter(v => v[2] !== 'zh'));
  $('mediaBody').innerHTML = `<div class="dgrid">${list.map(([id, t]) => `<div><div class="media"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(t)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${esc(t)}</a></div>`).join('')}</div>
<h3>${esc(L('按时期找视频（YouTube 搜索）','Search YouTube by period'))}</h3><div class="rlist">${MAIN.map(p => `<a class="row" style="--c:${col(p)};text-decoration:none;color:inherit" href="${yts(isEN() ? p.we + ' Taiwan history' : p.wz + ' 台湾历史')}" target="_blank" rel="noopener"><span><span class="t">${H(p.zh, p.en)}</span><span class="s">${esc(span(p.s, p.e, p.ap))}</span></span><span class="y">YouTube ›</span></a>`).join('')}</div>`;
};

// ===== 图表 =====
const bars = (rows, max) => { max = max || Math.max(...rows.map(r => r.v)); return `<div class="bars">${rows.map(r => `<button type="button" class="brow" style="--c:${r.c}" ${r.a || ''}><span class="lb">${esc(r.l)}</span><span class="tr"><span class="fl" style="display:block;width:${Math.max(1.5, r.v / max * 100).toFixed(1)}%"></span></span><span class="v">${esc(r.t ?? r.v)}</span></button>`).join('')}</div>`; };
const box = (h, s, body) => `<div class="chart"><h3>${esc(h)}</h3>${s ? `<p class="small">${esc(s)}</p>` : ''}${body}</div>`;
const popSvg = W => { const Hh = 250, m = {l:32, r:14, t:18, b:26}, x = v => m.l + (v - 1905) / 121 * (W - m.l - m.r), y = v => Hh - m.b - v / 26 * (Hh - m.b - m.t), pts = D.population.map(([a, b]) => [x(a), y(b)]), line = pts.map(p => p.map(n => n.toFixed(1)).join(',')).join('L');
  let h = [0, 5, 10, 15, 20, 25].map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" style="stroke:var(--line)"/><text x="${m.l - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" style="fill:var(--ink2)">${v}</text>`).join('');
  h += [1905, 1930, 1950, 1970, 1990, 2010, 2026].map(v => `<text x="${x(v)}" y="${Hh - 6}" text-anchor="middle" font-size="12" style="fill:var(--ink2)">${v}</text>`).join('');
  h += `<path d="M${line}L${x(2026)},${y(0)}L${x(1905)},${y(0)}Z" style="fill:var(--red)" opacity=".12"/><path d="M${line}" fill="none" style="stroke:var(--red)" stroke-width="2.5"/>`;
  h += D.population.map(([a, b], k) => `<circle cx="${pts[k][0].toFixed(1)}" cy="${pts[k][1].toFixed(1)}" r="3" style="fill:var(--red)"><title>${a}: ${b}M</title></circle>`).join('');
  h += [1905, 1950, 1990, 2019].map(a => { const k = D.population.findIndex(p => p[0] === a); return `<text x="${pts[k][0]}" y="${pts[k][1] - 8}" text-anchor="${a === 2019 ? 'end' : 'middle'}" font-size="12" font-weight="700" style="fill:var(--ink)">${L(Math.round(D.population[k][1] * 100) + '万', D.population[k][1] + 'M')}</text>`; }).join('');
  return `<svg width="${W}" height="${Hh}" style="display:block;max-width:100%">${h}</svg>`; };
const drawCharts = () => {
  const W = Math.max(280, $('v-charts').clientWidth - 30);
  const dur = list => list.map(r => ({l: nm(r).replace(/（.*?）/, ''), v: (years(r) / 31557600000), t: (years(r) / 31557600000).toFixed(1), c: pc(r), a: o('r', r.i)}));
  const ruBars = k => RU.filter(r => r.r === k).map(r => ({l: nm(r).replace(/（.*?）/, ''), v: Math.max(.5, (r.e ?? NOW) - r.s), t: (r.e ?? NOW) - r.s || '<1', c: REGC[k], a: o('u', r.i)}));
  const el = D.elections.map(e => `<p style="margin:14px 0 4px;font-weight:700">${e.y}</p>` + bars(e.c.map(c => ({l: L(c.zh, c.en), v: c.v, t: c.v + '%', c: {K:'#1d4e9e', D:'#1a8a4b', P:'#e2751d', T:'#1aa3a3', I:'#78716c'}[c.p]})), 100)).join('');
  $('chartBody').innerHTML = box(L('人口（1905—2026）','Population, 1905–2026'), L('单位：百万人。普查与户籍数字，约数。','Millions; census and registry figures, rounded.'), popSvg(W))
    + `<div class="cols2">`
    + box(L('总统直选得票率','Presidential election results'), L('蓝：国民党；绿：民进党；橘：亲民党；青：民众党；灰：无党籍等。2000年宋楚瑜以无党籍参选。','Blue KMT, green DPP, orange PFP, teal TPP, grey independents and others.'), el)
    + box(L('人均GDP（美元）','GDP per person (US$)'), L('2025年起为主计总处数据与预测（2026年11月）；更早为约数。','2025 onward from the statistics office (Nov 2026); earlier values are approximate.'), bars(X.gdp.map(g => ({l: g[0], v: g[1], t: (g[1] / 1000).toFixed(g[1] < 1000 ? 2 : 1) + 'k', c: g[0] >= '2026' ? '#b4521c' : '#0f766e'}))))
    + box(L('总统在任时长（年）','Presidents: years in office'), '', bars(dur(PR)))
    + box(L('日本总督任期（按年份约算）','Japanese governors: years (approx.)'), '', bars(ruBars('jp')))
    + box(L('各阶段大事数量','Events by era'), '', bars(GROUPS.map(g => ({l: L(g.zh, g.en), v: EV.filter(e => perOf(e.y).g === g.id).length, c: g.c}))))
    + box(L('各类别大事数量','Events by category'), '', bars(Object.entries(CATS).map(([k, v]) => ({l: L(v[0], v[1]), v: EV.filter(e => e.c === k).length, c: v[2]}))))
    + `</div>`;
};
let lastW = 0;
addEventListener('resize', () => { if ($('v-charts').classList.contains('on') && innerWidth !== lastW) { lastW = innerWidth; drawCharts(); } });

// ===== 资料 =====
const drawSources = () => {
  const rows = [[L('历史时期与政权','Periods and regimes'), PER.length], [L('大事','Events'), EV.length], [L('主政者（含总统任次）','Leaders (with presidential terms)'), RU.length + PR.length], [L('人物','People'), PE.length], [L('法律与文件','Laws and documents'), LW.length], [L('人物关系','Relationship links'), D.rel.length], [L('故事','Stories'), STO.length], [L('古今地名','Old place names'), PLC.length]];
  const note = (h, a, b) => `<div class="pos"><h4>${H(h[0], h[1])}</h4>${P(a, b)}</div>`;
  $('srcBody').innerHTML = `<div class="scroll"><table><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>`
    + note(['已上网核查（2026年12月27日）','Checked on the web, 27 December 2026'], '2026年选举与公投、经济预测、人口、代工市占、台积电投资、军购、郑习会、特习会、G20说法、邦交名单、平埔身分法。多为媒体报道或其摘要，并非全部原始公告。', '2026 elections, forecasts, population, foundry share, TSMC investment, arms budget, leader meetings, allies and the Plains identity law, mostly from news reports.')
    + note(['未逐条核实','Not checked line by line'], '2025年以前的历史年份、人物生卒、故事、关系、任期、选举得票率、早年GDP、族群比例、县市纳入行政年份、地图圆点位置等，凭一般知识整理。重要引用请再查原始资料。', 'History before 2025, life dates, stories, links, terms of office, vote shares, older GDP, ethnic shares, county dates and dot positions rest on background knowledge. Check an original source before relying on them.')
    + note(['有争议处','Disputed'], '台湾法律地位、“九二共识”、二二八死亡人数、1945年用词、日治评价、雾社等历史记忆、史前人群迁徙模型、G20对话内容。', 'Legal status, the 1992 Consensus, the 228 death toll, wording for 1945, views of Japanese rule, historical memory, prehistoric migration models and what was said at the G20.')
    + `<h3>${esc(L('资料链接','Source links'))}</h3><ul class="srcs">${X.sources.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul>`;
};

// ===== 弹窗 =====
const hist = [];
const modal = $('modal'), body = $('mbody');
let renderSeq = 0;
const setHead = (title, c) => { $('mttl').textContent = title; $('shead').style.borderTopColor = c; $('mBack').style.visibility = hist.length < 2 ? 'hidden' : 'visible'; };
const eChip = e => `<button type="button" class="chip" ${o('e', e.i)}>${esc(fy(e.y, e.y < 1000))} ${esc(L(e.zh, e.en))}</button>`;
const pChip = p => `<button type="button" class="chip" ${o('p', p.id)}>${esc(nm(p))}</button>`;
const uChip = r => `<button type="button" class="chip" ${o('u', r.i)}>${esc(nm(r))}<span class="small"> ${esc(ruY(r))}</span></button>`;
const rChip = p => `<button type="button" class="chip" ${o('r', p.i)}>${esc(nm(p))}<span class="small"> ${esc(termY(p))}</span></button>`;
const mChip = m => `<button type="button" class="chip" ${o('m', m.i)}>${esc(nm(m))}</button>`;
const lChip = l => `<button type="button" class="chip" ${o('l', l.i)}>${l.y} ${esc(L(l.zh, l.en))}</button>`;
const sec = (t, arr, f, max = 30) => arr.length ? `<h3>${esc(t)}${isEN() ? ` (${arr.length})` : `（${arr.length}）`}</h3><div class="chips">${arr.slice(0, max).map(f).join('')}${arr.length > max ? '<span class="small">…</span>' : ''}</div>` : '';
const cnBox = (a, b) => `<div class="cnbox"><b>${esc(L('同时期的中国','China then'))}${sepC()}</b>${esc(b === undefined || a === b ? cnAt(a) : cnRange(a, b))}</div>`;
const nav = (t, pv, nx) => `<div class="nav2"><button type="button" ${pv ? o(t, pv[0]) : 'disabled'}>‹ ${esc(pv ? pv[1] : L('上一项','Previous'))}</button><button type="button" ${nx ? o(t, nx[0]) : 'disabled'}>${esc(nx ? nx[1] : L('下一项','Next'))} ›</button></div>`;
const near = (arr, k, key, label) => [arr[k - 1] ? [arr[k - 1][key], label(arr[k - 1])] : null, arr[k + 1] ? [arr[k + 1][key], label(arr[k + 1])] : null];
const fact = (lab, val, w) => `<div${w ? ' class="w"' : ''}><span>${esc(lab)}</span>${esc(val)}</div>`;
const relBtn = names => { const n = names.find(x => deg[x]); return n ? `<div class="chips"><button type="button" class="chip" data-g2="${esc(n)}">${esc(L(`关系图 · ${deg[n]} 条`, `Network · ${deg[n]} links`))}</button></div>` : ''; };
const head = (zh, en, sub) => `<div id="mphoto"></div><h2>${H(zh, en)}</h2><div class="sub">${sub}</div>`;
const holders = (a, b) => ({pr: PR.filter(p => p.sy < b && p.ey > a), ru: RU.filter(r => ['nl','zh','qf','jp'].includes(r.r) && r.s < b && (r.e ?? NOW) >= a)});

const render = ([t, id]) => {
  let h = '', ph = null; const seq = ++renderSeq;
  if (t === 'p') {
    const p = PM[id], a = p.s, b = p.e ?? NOW + 1, b2 = Math.max(b, a + 1), k = PER.indexOf(p), es = EV.filter(e => p.k ? e.y >= a && e.y <= b : perOf(e.y) === p), w = holders(a, b2);
    setHead(nm(p), col(p)); ph = p.we;
    h = head(p.zh, p.en, `${esc(L(G[p.g].zh, G[p.g].en))} · ${esc(span(p.s, p.e, p.ap))} · ${esc(yrN(p))}${p.k ? ' · ' + esc(L('并存政权','coexisting')) : ''}`)
      + `<div class="facts">${fact(L('中心','Centre'), L(p.cz, p.ce), 1)}${fact(L('代表人物','Key figures'), L(p.fz, p.fe), 1)}</div>${P(p.dz, p.de)}<h3>${esc(L('要点','Highlights'))}</h3><ul>${L(p.hz, p.he).split(';').map(x => `<li>${esc(x)}</li>`).join('')}</ul>${cnBox(a, p.e)}`
      + (p.k ? '' : sec(L('总统','Presidents'), w.pr, rChip) + sec(L('主政者','Rulers'), w.ru.filter(r => r.r !== 'qf' || (r.s >= a && r.s < b)), uChip))
      + sec(L('相关大事','Events'), es, eChip, 40) + sec(L('重要法律与文件','Laws and documents'), LW.filter(l => l.y >= a && l.y < b), lChip) + sec(L('同期中国与世界','Elsewhere'), wIn(a, b2), wChip)
      + links(p.wz, p.we) + nav('p', ...near(PER, k, 'id', nm));
  } else if (t === 'r') {
    const p = PR[id], a = Math.floor(p.sy), b = p.e ? +p.e.slice(0, 4) : NOW;
    setHead(nm(p), pc(p)); ph = p.en.replace(/ \(.*/, '');
    h = head(p.zh, p.en, `${esc(partyN(p))} · ${p.b}–${p.d ?? ''}`)
      + `<div class="facts">${fact(L('任期','Term'), `${dTxt(p.s)} – ${dTxt(p.e)}`, 1)}${fact(L('副总统','Vice president'), L(p.vz, p.ve), 1)}${fact(L('产生方式','How chosen'), L(p.hz, p.he), 1)}</div>${P(p.nz, p.ne)}${cnBox(a, b)}${relBtn([p.zh.replace(/（.*/, '')])}`
      + sec(L('任内大事','Events in office'), EV.filter(e => e.y >= a && e.y <= b), eChip, 40) + sec(L('任内行政院长','Premiers'), RU.filter(r => r.r === 'pm' && r.s < p.ey && (r.e ?? NOW + 1) > p.sy), uChip) + sec(L('任内法律','Laws'), LW.filter(l => l.y >= a && l.y <= b), lChip)
      + links(p.zh.replace(/（.*/, ''), p.en.replace(/ \(.*/, '')) + nav('r', ...near(PR, p.i, 'i', nm));
  } else if (t === 'u') {
    const r = RU[id], same = RU.filter(x => x.r === r.r), k = same.indexOf(r), a = r.s, b = r.e ?? NOW;
    setHead(nm(r), REGC[r.r]); ph = r.en;
    h = head(r.zh, r.en, `${esc(L(...REG[r.r]))} · ${esc(ruY(r))}`)
      + (r.b || r.d ? `<div class="facts">${fact(L('生卒','Lived'), `${r.b ?? '?'}–${r.d ?? ''}`)}</div>` : '') + P(r.nz, r.ne) + cnBox(a, b) + relBtn([r.zh.replace(/（.*/, '')])
      + sec(L('任内大事','Events in office'), EV.filter(e => e.y >= a && e.y <= b), eChip, 30) + links(r.zh, r.en) + nav('u', ...near(same, k, 'i', nm));
  } else if (t === 'e') {
    const e = EV[id], p = perOf(e.y), w = holders(e.y, e.y + 1);
    setHead(L(e.zh, e.en), col(p)); ph = e.en;
    h = head(e.zh, e.en, `${esc(fy(e.y, e.y < 1000))} · ${esc(L(...CATS[e.c]))}${e.cn ? ' · ' + esc(L('两岸与中国','China')) : ''}`) + `<div class="chips">${pChip(p)}</div>` + P(e.dz, e.de) + cnBox(e.y)
      + sec(L('当时的总统','President then'), w.pr, rChip) + sec(L('当时的主政者','Rulers then'), w.ru.filter(r => r.r !== 'qf'), uChip) + sec(L('同一年的大事','Same year'), EV.filter(x => x.y === e.y && x !== e), eChip)
      + links(e.zh, e.en) + nav('e', ...near(EV, e.i, 'i', x => L(x.zh, x.en)));
  } else if (t === 'm') {
    const p = PE[id];
    setHead(nm(p), pcol(p.c)); ph = p.en.replace(/ \(.*/, '');
    h = head(p.zh, p.en, `${esc(L(...PCATS[p.c]))}${life(p) ? ' · ' + life(p) : ''}`) + P(p.dz, p.de) + (p.b ? cnBox(p.b, p.d ?? NOW) : '') + relBtn([p.zh, p.zh.replace(/（.*/, '')])
      + sec(L('同类人物','Same group'), PE.filter(x => x.c === p.c && x !== p), mChip) + links(p.zh, p.en) + nav('m', ...near(PE, p.i, 'i', nm));
  } else if (t === 'l') {
    const l = LW[id], p = perOf(l.y), same = LW.filter(x => x.t === l.t), k = same.indexOf(l);
    setHead(L(l.zh, l.en), LT[l.t][2]); ph = l.en;
    h = head(l.zh, l.en, `${l.y} · ${esc(L(...LT[l.t]))}`) + `<div class="chips">${pChip(p)}</div>` + P(l.dz, l.de) + cnBox(l.y) + sec(L('同一年的大事','Events that year'), EV.filter(e => e.y === l.y), eChip) + links(l.zh.replace(/[《》]/g, ''), l.en) + nav('l', ...near(same, k, 'i', x => L(x.zh, x.en)));
  } else if (t === 'w') {
    const w = WO[id];
    setHead(L(w.zh, w.en), '#57534e'); ph = w.en;
    h = head(w.zh, w.en, `${esc(fy(w.y, w.y < 0))} · ${esc(L(w.rz, w.re))}`) + P(w.dz, w.de) + cnBox(w.y) + (w.y >= MAIN[0].s ? `<div class="note">${esc(L('当时的台湾','Taiwan then'))}${sepC()}${esc(nm(perOf(w.y)))}</div><div class="chips">${pChip(perOf(w.y))}</div>` : '') + links(w.zh, w.en) + nav('w', ...near(WO, w.i, 'i', x => L(x.zh, x.en)));
  } else if (t === 's') {
    const c = CO[id], k = D.counties.indexOf(c);
    setHead(nm(c), RC[c.rz]); ph = c.en.replace(' (Matsu)', '');
    h = head(c.zh, c.en, `${esc(L(c.rz, c.re + ' region'))}`) + `<div class="facts">${fact(L('治所','Seat'), L(c.sz, c.se))}${fact(L('纳入行政','Administered since'), c.since)}${fact(L('当时的归属','At that time'), L(c.wz, c.we), 1)}${fact(L('旧名','Old names'), L(c.oz, c.oe), 1)}</div>${P(c.mz, c.me)}${cnBox(c.since)}`
      + sec(L('这里的古地名','Old place names here'), PLC.filter(p => p.nz.includes(c.zh.slice(0, 2))), p => `<button type="button" class="chip" ${o('g', p.i)}>${esc(L(p.oz, p.oe))}</button>`) + links(c.zh.replace(/（.*/, ''), c.en.replace(' (Matsu)', '')) + nav('s', ...near(D.counties, k, 'code', nm));
  } else if (t === 'g') {
    const p = PLC[id];
    setHead(L(p.oz, p.oe), '#b22234'); ph = p.ne.split(',')[0];
    h = head(p.oz, p.oe, `${esc(L('今','Now'))}${sepC()}${esc(L(p.nz, p.ne))}`) + P(p.mz, p.me) + `<p class="small">${p.lat.toFixed(2)}°N, ${p.lon.toFixed(2)}°E</p>` + links(p.nz, p.ne.split(',')[0]) + nav('g', ...near(PLC, p.i, 'i', x => L(x.oz, x.oe)));
  } else if (t === 'st') {
    const s = STO[id];
    setHead(L(s.zh, s.en), col(perOf(s.y))); ph = s.en;
    h = head(s.zh, s.en, esc(fy(s.y, s.y < 1000))) + P(s.bz, s.be) + `<div class="chips">${pChip(perOf(s.y))}</div>` + links(s.zh, s.en) + nav('st', ...near(STO, s.i, 'i', x => L(x.zh, x.en)));
  } else if (t === 'k') {
    const lang = id.slice(0, 2) === 'en' ? 'en' : 'zh', title = id.slice(3);
    setHead(T2('reader') + ' · ' + title, '#0f5e5a');
    const ext = wiki(lang, title);
    body.innerHTML = `<p class="small">${esc(T2('loading'))}</p>`; body.scrollTop = 0;
    (async () => {
      try {
        const s = await wsummary(lang, title); if (seq !== renderSeq) return;
        if (!s) { body.innerHTML = `<p>${esc(T2('notFound'))}</p><div class="links"><a href="${ext}" target="_blank" rel="noopener">${esc(T2('openWiki'))}</a></div>`; return; }
        const page = (s.titles && s.titles.canonical) || s.title.replace(/ /g, '_');
        const html = await wget(lang, `/api/rest_v1/page/html/${enc(page)}?redirect=true`); if (seq !== renderSeq) return;
        body.innerHTML = `${photoBox(s)}<h2>${esc(s.title)}</h2>${s.description ? `<div class="sub">${esc(s.description)}</div>` : ''}<div class="reader">${cleanWiki(html, lang)}</div><p class="small" style="clear:both">${esc(T2('photoCredit'))}</p><div class="links"><a href="${ext}" target="_blank" rel="noopener">${esc(T2('openWiki'))}</a></div>`;
        body.scrollTop = 0; setHead(T2('reader') + ' · ' + s.title, '#0f5e5a');
      } catch (err) { if (seq !== renderSeq) return; body.innerHTML = `<div class="note">${esc(T2('readFail'))}</div><div class="links"><a href="${ext}" target="_blank" rel="noopener">${esc(T2('openWiki'))}</a></div>`; }
    })();
    return;
  }
  body.innerHTML = h; body.scrollTop = 0;
  if (ph) wsummary('en', ph).then(s => { if (seq !== renderSeq) return; const x = photoBox(s), el = $('mphoto'); if (x && el) el.innerHTML = x; }).catch(() => {});
};
const open = (t, id) => {
  if (id === '' || id == null) return;
  hist.push([t, id]); render(hist[hist.length - 1]);
  if (!modal.classList.contains('on')) { modal.classList.add('on'); document.body.style.overflow = 'hidden'; $('mClose').focus({preventScroll: true}); }
};
const close = () => { modal.classList.remove('on'); hist.length = 0; renderSeq++; document.body.style.overflow = ''; };
$('mClose').onclick = close;
$('mBack').onclick = () => { if (hist.length > 1) { hist.pop(); render(hist[hist.length - 1]); } };
modal.addEventListener('click', e => { if (e.target === modal) close(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) close(); });
const NUMT = new Set(['r','u','e','m','l','w','g','st']);
document.addEventListener('click', e => {
  const w = e.target.closest('[data-wk]');
  if (w) { e.preventDefault(); const v = w.getAttribute('data-wk'); if (v.length > 3) open('k', v); return; }
  const g2 = e.target.closest('[data-g2]');
  if (g2) { gCenter = g2.getAttribute('data-g2'); close(); $('gsel').value = gCenter; grW = 0; if (location.hash === '#graph') drawGraph(); else location.hash = 'graph'; window.scrollTo({top: 0}); return; }
  const b = e.target.closest('[data-o]'); if (!b || b.disabled) return;
  const v = b.getAttribute('data-o'), k = v.indexOf(':'), t = v.slice(0, k), id = v.slice(k + 1);
  open(t, NUMT.has(t) ? +id : id);
});

// ===== 渲染全部 =====
const renderAll = () => {
  paintStatic(); drawOverview(); drawPeriods(); drawRulers(); prepEvents(); drawStories(); $('mctrl').innerHTML = ''; drawMap(); prepGraph(); drawPeople(); drawLaws(); drawStrait(); drawParallel(); drawMedia(); drawSources();
  gw = 0; grW = 0;
  show(curView);
  if (modal.classList.contains('on') && hist.length) render(hist[hist.length - 1]);
};
document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { LANG = b.dataset.l; store.set('tw-lang', LANG); renderAll(); });
document.documentElement.classList.toggle('dark', store.get('tw-mode') === 'dark');
curView = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
renderAll();
}

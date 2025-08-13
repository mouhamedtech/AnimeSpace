/* ========= بيانات تجريبية (استبدلها بمصدرك المرخّص) ========= */
const ANIME = [
    {
      id: "samurai-sprint",
      title: "Samurai Sprint",
      coverEmoji: "🗡️",
      genres: ["أكشن","مغامرة"],
      status: "مستمر",
      year: 2025,
      rating: 8.7,
      description: "ساموراي شاب يبحث عن سيفٍ أسطوري عبر أقاليم خطرة.",
      episodes: [
        {n:1, src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"},
        {n:2, src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"},
        {n:3, src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"},
      ],
      addedAt: Date.now()-86400*1000*3, // للأمثلة
    },
    {
      id: "neo-tokyo-blues",
      title: "Neo Tokyo Blues",
      coverEmoji: "🌆",
      genres: ["دراما","خارق للطبيعة"],
      status: "مكتمل",
      year: 2024,
      rating: 9.1,
      description: "محقق يطارد ظلالًا تتغذى على الذكريات في مدينة مستقبلية.",
      episodes: [
        {n:1, src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"},
        {n:2, src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},
      ],
      addedAt: Date.now()-86400*1000*9,
    },
    {
      id: "pirates-of-east",
      title: "Pirates of East",
      coverEmoji: "🏴‍☠️",
      genres: ["مغامرة","كوميدي"],
      status: "مستمر",
      year: 2023,
      rating: 8.3,
      description: "طاقم قراصنة طموح يطارد كنز الأسطورة في بحارٍ مجهولة.",
      episodes: [
        {n:1, src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4"},
        {n:2, src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4"},
        {n:3, src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
        {n:4, src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},
      ],
      addedAt: Date.now()-86400*1000*1,
    },
  ];
  
  /* ========= أدوات مساعدة ========= */
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const qs = key => new URLSearchParams(location.search).get(key);
  const storage = {
    get(k, fallback){ try { return JSON.parse(localStorage.getItem(k)) ?? fallback } catch { return fallback } },
    set(k, v){ localStorage.setItem(k, JSON.stringify(v)) }
  };
  const KEYS = {
    fav: "as:favorites",
    later: "as:watchlater",
    progress: "as:progress",
    theme: "as:theme"
  };
  function setThemeButton(){
    const btn = $('#themeToggle'); if(!btn) return;
    btn.addEventListener('click', ()=>{
      const isDark = document.documentElement.dataset.theme !== 'light';
      document.documentElement.dataset.theme = isDark ? 'light' : 'dark';
      storage.set(KEYS.theme, document.documentElement.dataset.theme);
    });
    const saved = storage.get(KEYS.theme, 'dark');
    document.documentElement.dataset.theme = saved;
  }
  
  /* ========= الصفحة الرئيسية & القوائم ========= */
  function renderCards(list, target="#cards"){
    const favs = new Set(storage.get(KEYS.fav, []));
    const later = new Set(storage.get(KEYS.later, []));
    const el = $(target);
    if(!el) return;
  
    if(!list.length){ $('#emptyState')?.classList.remove('hidden'); el.innerHTML=''; return; }
    $('#emptyState')?.classList.add('hidden');
  
    el.innerHTML = list.map(a=>`
      <article class="card">
        <a class="thumb" href="watch.html?id=${a.id}" aria-label="${a.title}">
          <span class="badge">${a.status}</span>
          <div class="fake-img">${a.coverEmoji}</div>
        </a>
        <div class="card-body">
          <h3 class="title">${a.title}</h3>
          <div class="meta">
            <span class="tag">${a.year}</span>
            <span class="tag">⭐ ${a.rating}</span>
            ${a.genres.map(g=>`<span class="tag">${g}</span>`).join('')}
          </div>
          <div class="actions">
            <button class="btn" data-fav="${a.id}">${favs.has(a.id) ? "★ مزال؟" : "☆ مفضلة"}</button>
            <button class="btn ghost" data-later="${a.id}">${later.has(a.id) ? "✓ محفوظ" : "🕒 لاحقًا"}</button>
            <a class="btn" href="watch.html?id=${a.id}">▶ مشاهدة</a>
          </div>
        </div>
      </article>
    `).join('');
  
    // ربط أزرار المفضلة/لاحقًا
    $$('#cards [data-fav]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.fav;
        const list = new Set(storage.get(KEYS.fav, []));
        if(list.has(id)){ list.delete(id); btn.textContent="☆ مفضلة"; }
        else { list.add(id); btn.textContent="★ مزال؟"; }
        storage.set(KEYS.fav, [...list]);
      });
    });
    $$('#cards [data-later]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.later;
        const list = new Set(storage.get(KEYS.later, []));
        if(list.has(id)){ list.delete(id); btn.textContent="🕒 لاحقًا"; }
        else { list.add(id); btn.textContent="✓ محفوظ"; }
        storage.set(KEYS.later, [...list]);
      });
    });
  }
  
  function setupHome(){
    if(!$('#cards')) return;
    setThemeButton();
  
    const search = $('#search'), genre = $('#genre'), status = $('#status'), sort = $('#sort');
  
    function apply(){
      const q = (search.value||'').trim().toLowerCase();
      let out = ANIME.filter(a =>
        (!genre.value || a.genres.includes(genre.value)) &&
        (!status.value || a.status === status.value) &&
        (!q || a.title.toLowerCase().includes(q))
      );
      switch(sort.value){
        case 'new': out = out.sort((a,b)=>b.addedAt - a.addedAt); break;
        case 'az': out = out.sort((a,b)=>a.title.localeCompare(b.title, 'ar')); break;
        default: out = out.sort((a,b)=>b.rating - a.rating); break;
      }
      renderCards(out);
    }
  
    [search, genre, status, sort].forEach(el=> el && el.addEventListener('input', apply));
    renderCards(ANIME);
    apply();
  
    // صفحات خاصة (المفضلة/لاحقًا)
    if(window.__PAGE__==='favorites'){
      const favs = new Set(storage.get(KEYS.fav, []));
      renderCards(ANIME.filter(a=>favs.has(a.id)));
    }
    if(window.__PAGE__==='later'){
      const later = new Set(storage.get(KEYS.later, []));
      renderCards(ANIME.filter(a=>later.has(a.id)));
    }
  }
  
  /* ========= صفحة المشاهدة ========= */
  function setupWatch(){
    const id = qs('id'); if(!id) return;
    setThemeButton();
    const anime = ANIME.find(a=>a.id===id);
    if(!anime){ location.href = 'index.html'; return; }
  
    document.title = `مشاهدة — ${anime.title}`;
    const player = $('#player');
    const desc = $('#description');
    const epList = $('#episodeList');
    const favBtn = $('#favBtn'), laterBtn = $('#laterBtn');
  
    // وصف
    desc.innerHTML = `
      <h2 class="title">${anime.title}</h2>
      <p>${anime.description}</p>
      <div class="meta" style="margin-top:.5rem">
        <span class="tag">${anime.year}</span>
        <span class="tag">⭐ ${anime.rating}</span>
        ${anime.genres.map(g=>`<span class="tag">${g}</span>`).join('')}
        <span class="tag">${anime.status}</span>
      </div>
    `;
  
    // لائحة الحلقات
    epList.innerHTML = anime.episodes.map((e,i)=>`
      <button class="episode" data-ep="${i}">
        <span>الحلقة ${e.n}</span>
        <small>مدة متغيرة</small>
      </button>
    `).join('');
  
    // حالة أزرار المفضلة/لاحقًا
    const favs = new Set(storage.get(KEYS.fav, []));
    favBtn.textContent = favs.has(id) ? "★ في المفضلة" : "⭐ إضافة للمفضلة";
    favBtn.onclick = ()=>{
      const set = new Set(storage.get(KEYS.fav, []));
      if(set.has(id)){ set.delete(id); favBtn.textContent="⭐ إضافة للمفضلة"; }
      else { set.add(id); favBtn.textContent="★ في المفضلة"; }
      storage.set(KEYS.fav, [...set]);
    };
    const later = new Set(storage.get(KEYS.later, []));
    laterBtn.textContent = later.has(id) ? "✓ محفوظ للاحق" : "🕒 شاهد لاحقًا";
    laterBtn.onclick = ()=>{
      const set = new Set(storage.get(KEYS.later, []));
      if(set.has(id)){ set.delete(id); laterBtn.textContent="🕒 شاهد لاحقًا"; }
      else { set.add(id); laterBtn.textContent="✓ محفوظ للاحق"; }
      storage.set(KEYS.later, [...set]);
    };
  
    // تشغيل حلقة
    let current = 0;
    function load(i){
      current = Math.max(0, Math.min(i, anime.episodes.length-1));
      const ep = anime.episodes[current];
      player.src = ep.src;
      player.dataset.currentEp = current;
      $$('.episode').forEach(b=>b.classList.toggle('active', +b.dataset.ep===current));
      // استرجاع تقدم المشاهدة
      const prog = storage.get(KEYS.progress, {});
      const saved = prog[`${id}:${current}`];
      if(saved && saved.t){ player.currentTime = saved.t }
    }
    epList.querySelectorAll('.episode').forEach(btn=>{
      btn.addEventListener('click', ()=> load(+btn.dataset.ep));
    });
    $('#prevEp').onclick = ()=> load(current-1);
    $('#nextEp').onclick = ()=> load(current+1);
  
    // حفظ التقدم كل 5 ثوان
    player.addEventListener('timeupdate', ()=>{
      if(!player.dataset.currentEp) return;
      const key = `${id}:${player.dataset.currentEp}`;
      const prog = storage.get(KEYS.progress, {});
      prog[key] = { t: Math.floor(player.currentTime) };
      storage.set(KEYS.progress, prog);
    });
  
    load(0);
  }
  
  /* ========= تهيئة عامة ========= */
  document.addEventListener('DOMContentLoaded', ()=>{
    setupHome();
    setupWatch();
  });
  
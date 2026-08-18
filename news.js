/* 简易新闻中心前端逻辑：数据示例、搜索、分类、分页、详情模态 */
(() => {
  const PAGE_SIZE = 6;
  const state = {
    data: [],
    filtered: [],
    page: 1,
    category: 'all',
    search: '',
    sort: 'newest'
  };

  // 示例数据（可替换为 /api/news 的动态加载）
  const sample = [
    {id:1,title:'公司中标大型变电项目',summary:'我司中标市级大型变电站工程，项目总投资xx万。',content:'详细项目内容与进度说明。',date:'2026-08-10',category:'项目',image:'static/images/news1.jpg',tags:['中标','变电']},
    {id:2,title:'厂房扩建启动',summary:'为满足生产需求，厂房扩建工程正式开工。',content:'扩建细节、工期与安全措施。',date:'2026-07-22',category:'公司',image:'static/images/news2.jpg',tags:['扩建']},
    {id:3,title:'安全生产月活动回顾',summary:'公司组织多场安全培训与应急演练。',content:'安全培训要点与员工反馈。',date:'2026-06-15',category:'安全',image:'static/images/news3.jpg',tags:['安全','培训']},
    {id:4,title:'技术团队参加行业研讨会',summary:'分享变电站智能维护的实践方案。',content:'演讲资料与交流要点。',date:'2026-05-08',category:'行业',image:'static/images/news4.jpg',tags:['研讨会']},
    {id:5,title:'客户验收顺利通过',summary:'某重点客户现场验收通过，项目达到预期目标。',content:'验收亮点与技术指标。',date:'2026-04-30',category:'项目',image:'static/images/news5.jpg',tags:['客户','验收']},
    {id:6,title:'员工关怀计划启动',summary:'推出健康检查与家庭关怀补贴。',content:'计划详情与参与方式。',date:'2026-03-12',category:'公司',image:'static/images/news6.jpg',tags:['员工']},
    {id:7,title:'新品监测系统上线',summary:'基于物联网的设备状态在线监测平台发布。',content:'平台功能与试运行结果。',date:'2026-02-20',category:'技术',image:'static/images/news7.jpg',tags:['物联网','监测']},
    {id:8,title:'邢质斌老师特别报道',summary:'纪念与报道邢质斌老师的从业生涯与贡献。',content:'人物事迹与回顾。',date:'2026-08-17',category:'媒体',image:'static/images/news8.jpg',tags:['人物']}
  ];

  // DOM
  const el = {
    list: document.getElementById('newsList'),
    search: document.getElementById('searchInput'),
    category: document.getElementById('categorySelect'),
    sort: document.getElementById('sortSelect'),
    tags: document.getElementById('tagsContainer'),
    pagination: document.getElementById('pagination'),
    modal: document.getElementById('newsModal'),
    modalTitle: document.getElementById('modalTitle'),
    modalBody: document.getElementById('modalBody'),
    modalDate: document.getElementById('modalDate'),
    modalCategory: document.getElementById('modalCategory'),
    modalImage: document.getElementById('modalImage'),
    modalClose: document.getElementById('modalClose')
  };

  function init(){
    // load data (sample for now)
    state.data = sample;
    state.filtered = sample.slice();
    renderCategoryOptions();
    renderTags();
    attachListeners();
    applyFilters();
  }

  function renderCategoryOptions(){
    const cats = ['all',...new Set(state.data.map(d=>d.category))];
    el.category.innerHTML = cats.map(c=>`<option value="${c}">${c==='all'? '全部分类' : c}</option>`).join('');
  }

  function renderTags(){
    const tagSet = new Set();
    state.data.forEach(d=>d.tags.forEach(t=>tagSet.add(t)));
    el.tags.innerHTML = Array.from(tagSet).slice(0,8).map(t=>`<button class="tag" data-tag="${t}">${t}</button>`).join('');
    el.tags.querySelectorAll('.tag').forEach(btn=>btn.addEventListener('click',()=>{
      const tag = btn.dataset.tag;
      el.search.value = tag;
      state.search = tag;
      state.page = 1;
      applyFilters();
    }));
  }

  function attachListeners(){
    el.search.addEventListener('input', debounce(e=>{state.search=e.target.value;state.page=1;applyFilters();},300));
    el.category.addEventListener('change', e=>{state.category=e.target.value;state.page=1;applyFilters();});
    el.sort.addEventListener('change', e=>{state.sort=e.target.value;state.page=1;applyFilters();});
    el.modalClose.addEventListener('click', closeModal);
    document.querySelectorAll('.modal-backdrop').forEach(b=>b.addEventListener('click',closeModal));
  }

  function applyFilters(){
    let arr = state.data.slice();
    if(state.category && state.category!=='all') arr = arr.filter(d=>d.category===state.category);
    if(state.search){
      const q = state.search.trim().toLowerCase();
      arr = arr.filter(d=> (d.title+d.summary+d.content+(d.tags||[]).join(' ')).toLowerCase().includes(q));
    }
    arr.sort((a,b)=> state.sort==='newest' ? new Date(b.date)-new Date(a.date) : new Date(a.date)-new Date(b.date));
    state.filtered = arr;
    renderPage();
  }

  function renderPage(){
    const total = state.filtered.length;
    const pages = Math.max(1,Math.ceil(total/PAGE_SIZE));
    if(state.page>pages) state.page = pages;
    const start = (state.page-1)*PAGE_SIZE;
    const pageData = state.filtered.slice(start,start+PAGE_SIZE);
    el.list.innerHTML = pageData.map(cardHtml).join('') || `<p class="empty">未找到匹配的新闻。</p>`;
    renderPagination(pages);
    // attach open handlers
    el.list.querySelectorAll('[data-id]').forEach(btn=>btn.addEventListener('click',()=>openModal(btn.dataset.id)));
  }

  function cardHtml(item){
    const img = item.image || 'static/images/placeholder.jpg';
    return `
      <article class="card" aria-labelledby="title-${item.id}">
        <img loading="lazy" src="${img}" alt="${item.title}">
        <div class="card-body">
          <h4 id="title-${item.id}" class="card-title">${item.title}</h4>
          <div class="card-summary">${item.summary}</div>
          <div class="card-meta"><span>${item.date}</span><span>${item.category}</span></div>
          <div class="card-actions"><button class="btn" data-id="${item.id}">阅读更多</button><button class="btn ghost" onclick="window.open('#', '_blank')">分享</button></div>
        </div>
      </article>
    `;
  }

  function renderPagination(pages){
    const out = [];
    for(let i=1;i<=pages;i++){
      out.push(`<button class="page-btn ${i===state.page? 'active':''}" data-page="${i}">${i}</button>`);
    }
    el.pagination.innerHTML = out.join('');
    el.pagination.querySelectorAll('.page-btn').forEach(b=>b.addEventListener('click',()=>{state.page=Number(b.dataset.page);renderPage();}));
  }

  function openModal(id){
    const item = state.data.find(d=>String(d.id)===String(id));
    if(!item) return;
    el.modalTitle.textContent = item.title;
    el.modalDate.textContent = item.date;
    el.modalCategory.textContent = item.category;
    el.modalImage.src = item.image || '';
    el.modalBody.innerHTML = `<p>${item.content}</p>`;
    el.modal.setAttribute('aria-hidden','false');
  }

  function closeModal(){ el.modal.setAttribute('aria-hidden','true'); }

  function debounce(fn,ms){let t;return function(...a){clearTimeout(t);t=setTimeout(()=>fn.apply(this,a),ms);};}

  // init on DOMContentLoaded
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

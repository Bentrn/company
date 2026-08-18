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

  // 添加到全局作用域，以便其他页面可以访问
  window.state = state;

  // 示例数据（可替换为 /api/news 的动态加载）
  const sample = [
    {id:1,title:'公司中标大型变电项目',summary:'我司中标市级大型变电站工程，项目总投资xx万。',content:'详细项目内容与进度说明。',date:'2026-08-10',category:'项目',image:'static/images/news1.jpg',tags:['中标','变电']},
    {id:2,title:'厂房扩建启动',summary:'为满足生产需求，厂房扩建工程正式开工。',content:'扩建细节、工期与安全措施。',date:'2026-07-22',category:'公司',image:'static/images/news2.jpg',tags:['扩建']},
    {id:3,title:'安全生产月活动回顾',summary:'公司组织多场安全培训与应急演练。',content:'安全培训要点与员工反馈。',date:'2026-06-15',category:'安全',image:'static/images/news3.jpg',tags:['安全','培训']},
    {id:4,title:'技术团队参加行业研讨会',summary:'分享变电站智能维护的实践方案。',content:'演讲资料与交流要点。',date:'2026-05-08',category:'行业',image:'static/images/news4.jpg',tags:['研讨会']},
    {id:5,title:'客户验收顺利通过',summary:'某重点客户现场验收通过，项目达到预期目标。',content:'验收亮点与技术指标。',date:'2026-04-30',category:'项目',image:'static/images/news5.jpg',tags:['客户','验收']},
    {id:6,title:'员工关怀计划启动',summary:'推出健康检查与家庭关怀补贴。',content:'计划详情与参与方式。',date:'2026-03-12',category:'公司',image:'static/images/news6.jpg',tags:['员工']},
    {id:7,title:'新品监测系统上线',summary:'基于物联网的设备状态在线监测平台发布。',content:'平台功能与试运行结果。',date:'2026-02-20',category:'技术',image:'static/images/news7.jpg',tags:['物联网','监测']},
    {id:8,title:'邢质斌老师特别报道',summary:'
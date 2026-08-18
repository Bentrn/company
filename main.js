// 简单背景粒子与入场动画
(function(){
  // Canvas 粒子背景
  const canvas = document.getElementById('bg-canvas');
  let w, h, ctx, particles = [];
  if(canvas){
    ctx = canvas.getContext('2d');
    function resize(){
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();
  }
  
  // 动态DOM粒子背景
  const particlesContainer = document.getElementById('particles-container');
  if (particlesContainer) {
    // 创建粒子函数
    function createParticle() {
      // 限制粒子总数，避免无限创建
      if (particlesContainer.children.length >= 30) {
        // 如果粒子太多，移除最早的粒子
        if (particlesContainer.firstChild) {
          particlesContainer.removeChild(particlesContainer.firstChild);
        }
      }
      
      const particle = document.createElement('div');
      particle.classList.add('particle');
      
      // 随机大小
      const size = Math.random() * 20 + 5;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // 随机颜色
      const colors = [
        'rgba(0, 120, 212, 0.1)', 
        'rgba(0, 161, 241, 0.1)', 
        'rgba(107, 114, 128, 0.1)'
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.backgroundColor = color;
      
      // 随机位置
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      
      // 随机动画时间
      const duration = Math.random() * 20 + 10;
      particle.style.animationDuration = `${duration}s`;
      
      // 随机延迟开始
      particle.style.animationDelay = `${Math.random() * 5}s`;
      
      particlesContainer.appendChild(particle);
      
      // 一段时间后移除粒子
      setTimeout(() => {
        if(particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, duration * 1000);
    }
    
    // 初始创建一些粒子
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        createParticle();
      }, i * 500);
    }
    
    // 持续创建新粒子，但控制频率
    const particleInterval = setInterval(() => {
      createParticle();
    }, 1200); // 增加间隔时间以减少数量
  }
  
  function create(){
    particles = Array.from({length: Math.round((w*h)/80000)}, ()=>({
      x: Math.random()*w,
      y: Math.random()*h,
      r: 1+Math.random()*3,
      vx: (Math.random()-0.5)*0.2,
      vy: (Math.random()-0.5)*0.2,
      alpha: 0.2+Math.random()*0.6
    }));
  }
  create();
  let t=0;
  function loop(){
    if(!ctx) return;
    t+=0.005;
    ctx.clearRect(0,0,w,h);
    for(const p of particles){
      p.x += p.vx + Math.sin(t+p.y*0.001)*0.15;
      p.y += p.vy + Math.cos(t+p.x*0.001)*0.15;
      if(p.x< -10) p.x = w+10;
      if(p.x> w+10) p.x = -10;
      if(p.y< -10) p.y = h+10;
      if(p.y> h+10) p.y = -10;
      ctx.beginPath();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = '#cfe9ff';
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
  
  // 视差滚动效果
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxBg = document.querySelector('.dynamic-bg');
    if (parallaxBg) {
      const speed = scrolled * 0.5;
      parallaxBg.style.transform = `translateY(${speed}px)`;
    }
  });
  
  // 检测元素可见性以触互动画
  const revealElements = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  
  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // 简单移动导航切换（移动端）
  document.addEventListener('click', (e)=>{
    const btn = e.target.closest('.nav-toggle');
    if(btn){
      const nav = document.querySelector('.main-nav');
      nav && nav.classList.toggle('open');
    }
  });
  // header shrink on scroll
  const header = document.querySelector('.site-header');
  let lastScroll = 0;
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    if(y>80) header.classList.add('shrunken'); else header.classList.remove('shrunken');
    lastScroll = y;
  },{passive:true});
})();

// 前端登录与注册逻辑（使用API接口）
(function(){
  // 注册表单
  const regForm = document.getElementById('registerForm');
  if(regForm){
    regForm.addEventListener('submit', async (ev)=>{
      ev.preventDefault();
      const form = ev.currentTarget;
      const name = form.name.value.trim();
      const email = form.email.value.trim().toLowerCase();
      const pass = form.password.value;
      const conf = form.confirm.value;
      const msg = document.getElementById('registerMessage');
      if(!name || !email || !pass){msg.textContent='请填写所有必填项';return}
      if(pass.length<6){msg.textContent='密码至少6位';return}
      if(pass!==conf){msg.textContent='两次密码输入不一致';return}
      
      try {
        // 调用后端API进行注册
        const userData = { name, email, password: pass };
        const response = await API.Auth.register(userData);
        if(response.success) {
          msg.textContent='注册成功，正在跳转...';
          msg.classList.add('success');
          setTimeout(()=>{location.href='login.html'},800);
        } else {
          msg.textContent = response.message || '注册失败';
        }
      } catch (error) {
        msg.textContent = '网络错误，请稍后再试';
        console.error('Registration error:', error);
      }
    });
  }

  // 登录表单
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', async (ev)=>{
      ev.preventDefault();
      const form = ev.currentTarget;
      const email = form.email.value.trim().toLowerCase();
      const pass = form.password.value;
      const msg = document.getElementById('loginMessage');
      
      try {
        // 调用后端API进行登录
        const credentials = { email, password: pass };
        const response = await API.Auth.login(credentials);
        if(response.success) {
          msg.textContent='登录成功，正在跳转...';
          msg.classList.add('success');
          setTimeout(()=>{location.href='index.html'},600);
        } else {
          msg.textContent = response.message || '邮箱或密码错误';
        }
      } catch (error) {
        msg.textContent = '网络错误，请稍后再试';
        console.error('Login error:', error);
      }
    });
  }

  // 在头部显示用户状态
  async function updateHeaderAuth(){
    const authWraps = document.querySelectorAll('.auth-links');
    try {
      // 尝试获取当前用户信息
      const userResponse = await API.Auth.getCurrentUser();
      if(userResponse && userResponse.data) {
        const user = userResponse.data;
        authWraps.forEach(w=>{
          w.innerHTML = `<span class="welcome">欢迎，${escapeHtml(user.name)}</span> <a href="#" id="logoutLink">退出</a>`;
        });
        const out = document.getElementById('logoutLink');
        out && out.addEventListener('click', async (e)=>{
          e.preventDefault();
          try {
            await API.Auth.logout();
            location.reload();
          } catch (error) {
            console.error('Logout error:', error);
            location.reload();
          }
        });
      }
    } catch (error) {
      // 用户未登录，保持原有登录/注册链接
      console.log('User not logged in');
    }
  }

  function escapeHtml(s){return String(s).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[ch]||ch))}

  document.addEventListener('DOMContentLoaded', updateHeaderAuth);
})();

// 额外交互：打字机效果与视差
(function(){
  // typing for hero heading
  const heroTitle = document.querySelector('.hero-left h1');
  if(heroTitle){
    const text = heroTitle.textContent.trim();
    heroTitle.textContent='';
    let i=0;
    function type(){
      if(i<=text.length){
        heroTitle.textContent = text.slice(0,i);
        i++;setTimeout(type, 32 + Math.random()*40);
      }
    }
    setTimeout(type,400);
  }

  // simple parallax for hero-right
  const hr = document.querySelector('.hero-right');
  if(hr) {  // 添加检查确保元素存在
    window.addEventListener('mousemove', (e)=>{
      const rect = hr.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx)/rect.width;
      const dy = (e.clientY - cy)/rect.height;
      hr.style.transform = `translate(${dx*8}px, ${dy*8}px)`;
    });
  }

  // tilt for elements
  document.querySelectorAll('[data-tilt]').forEach(el=>{
    el.addEventListener('mousemove',(e)=>{
      const r = el.getBoundingClientRect();
      const rx = (e.clientY - r.top - r.height/2)/(r.height/2);
      const ry = (e.clientX - r.left - r.width/2)/(r.width/2);
      el.style.transform = `perspective(600px) rotateX(${ -rx*6 }deg) rotateY(${ ry*6 }deg)`;
    });
    el.addEventListener('mouseleave',()=>{el.style.transform='none'});
  });
})();

// 动态鼠标跟随效果已禁用，避免影响页面显示

// 新增：动态波浪效果
(function(){
  const waveBg = document.querySelector('.wave-bg');
  if(waveBg){
    // 添加波浪动画类
    waveBg.classList.add('animated-wave');
  }
})();

// 新增：滚动进度指示器
(function(){
  const progressIndicator = document.createElement('div');
  progressIndicator.classList.add('scroll-progress');
  document.body.appendChild(progressIndicator);
  
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (scrollTop / scrollHeight) * 100;
    progressIndicator.style.width = scrolled + '%';
  });
})();

// 新增：动态数字计数器（适用于统计数字）
(function(){
  // 查找所有带有 data-counter 属性的元素
  const counters = document.querySelectorAll('[data-counter]');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetValue = parseInt(target.getAttribute('data-counter'));
        const duration = parseInt(target.getAttribute('data-duration')) || 2000;
        const increment = targetValue / (duration / 16); // 60fps
        let currentValue = 0;
        
        const updateCounter = () => {
          currentValue += increment;
          if(currentValue < targetValue) {
            target.textContent = Math.ceil(currentValue);
            requestAnimationFrame(updateCounter);
          } else {
            target.textContent = targetValue;
          }
        };
        
        updateCounter();
        counterObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
})();

// 新增：悬停时的涟漪效果
(function(){
  document.querySelectorAll('.cta-primary, .cta-secondary, .button').forEach(button => {
    button.addEventListener('click', function(e) {
      // 创建涟漪元素
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      
      // 设置涟漪位置
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      
      // 添加涟漪到按钮
      this.appendChild(ripple);
      
      // 移除涟漪
      setTimeout(() => {
        if(ripple.parentNode) {
          ripple.parentNode.removeChild(ripple);
        }
      }, 600);
    });
  });
})();

// 新增：动态渐变背景效果
(function(){
  const dynamicBg = document.querySelector('.dynamic-bg');
  if(dynamicBg){
    // 限制更新频率以提高性能
    let hue = 0;
    const bgInterval = setInterval(() => {
      hue = (hue + 0.1) % 360;
      dynamicBg.style.background = `linear-gradient(45deg, hsla(${hue}, 100%, 85%, 0.1), hsla(${(hue + 120) % 360}, 100%, 85%, 0.1), hsla(${(hue + 240) % 360}, 100%, 85%, 0.1))`;
    }, 100); // 减少更新频率
  }
})();
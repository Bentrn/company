/**
 * 图片轮播组件
 */
class Carousel {
  constructor(element) {
    this.carousel = element;
    this.currentIndex = 0;
    this.isPlaying = true;
    
    this.init();
    this.bindEvents();
    this.startAutoPlay();
  }
  
  init() {
    this.items = this.carousel.querySelectorAll('.carousel-item');
    this.indicators = this.carousel.querySelectorAll('.carousel-indicator');
    this.prevBtn = this.carousel.querySelector('.carousel-prev');
    this.nextBtn = this.carousel.querySelector('.carousel-next');
    
    if (this.items.length <= 1) {
      // 如果只有一个项目，隐藏控制按钮和指示器
      if (this.prevBtn) this.prevBtn.style.display = 'none';
      if (this.nextBtn) this.nextBtn.style.display = 'none';
      if (this.indicators.length > 0) {
        this.carousel.querySelector('.carousel-indicators').style.display = 'none';
      }
      return;
    }
    
    this.updateCarousel();
  }
  
  bindEvents() {
    // 绑定指示器点击事件
    this.indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => {
        this.goToSlide(index);
      });
    });
    
    // 绑定左右箭头点击事件
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.prevSlide();
      });
    }
    
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.nextSlide();
      });
    }
    
    // 鼠标悬停时暂停自动播放
    this.carousel.addEventListener('mouseenter', () => {
      this.stopAutoPlay();
    });
    
    this.carousel.addEventListener('mouseleave', () => {
      this.startAutoPlay();
    });
  }
  
  goToSlide(index) {
    this.currentIndex = index;
    this.updateCarousel();
  }
  
  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this.updateCarousel();
  }
  
  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.updateCarousel();
  }
  
  updateCarousel() {
    // 更新轮播位置
    const translateX = -this.currentIndex * 100;
    const carouselInner = this.carousel.querySelector('.carousel-inner');
    carouselInner.style.transform = `translateX(${translateX}%)`;
    
    // 更新指示器
    this.indicators.forEach((indicator, index) => {
      if (index === this.currentIndex) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
  }
  
  startAutoPlay() {
    if (this.items.length <= 1) return;
    
    this.stopAutoPlay();
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // 每5秒切换一次
  }
  
  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }
}

// 初始化所有轮播组件
document.addEventListener('DOMContentLoaded', function() {
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(carousel => {
    new Carousel(carousel);
  });
});
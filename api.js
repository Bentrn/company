/**
 * API 接口定义文件
 * 用于前后端连接的接口预留
 */

const API_BASE_URL = '/api'; // 后端API的基础URL，可根据实际情况调整

// 用户认证相关接口
const AuthAPI = {
  // 用户登录
  login: async (credentials) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });
      return response.json();
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // 用户注册
  register: async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      return response.json();
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  },

  // 用户登出
  logout: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include', // 包含cookies
      });
      return response.json();
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },

  // 获取当前用户信息
  getCurrentUser: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        credentials: 'include',
      });
      return response.json();
    } catch (error) {
      console.error('Get user error:', error);
      throw error;
    }
  }
};

// 内容管理相关接口
const ContentAPI = {
  // 获取首页内容
  getHomepageData: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/homepage`, {
        method: 'GET',
      });
      return response.json();
    } catch (error) {
      console.error('Get homepage data error:', error);
      throw error;
    }
  },

  // 获取关于我们页面内容
  getAboutPageData: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/about`, {
        method: 'GET',
      });
      return response.json();
    } catch (error) {
      console.error('Get about page data error:', error);
      throw error;
    }
  },

  // 获取服务列表
  getServices: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/services`, {
        method: 'GET',
      });
      return response.json();
    } catch (error) {
      console.error('Get services error:', error);
      throw error;
    }
  },

  // 获取特定服务详情
  getServiceById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/services/${id}`, {
        method: 'GET',
      });
      return response.json();
    } catch (error) {
      console.error('Get service detail error:', error);
      throw error;
    }
  },

  // 获取新闻动态
  getNews: async (page = 1, limit = 10) => {
    try {
      const response = await fetch(`${API_BASE_URL}/news?page=${page}&limit=${limit}`, {
        method: 'GET',
      });
      return response.json();
    } catch (error) {
      console.error('Get news error:', error);
      throw error;
    }
  },

  // 获取新闻详情
  getNewsById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/news/${id}`, {
        method: 'GET',
      });
      return response.json();
    } catch (error) {
      console.error('Get news detail error:', error);
      throw error;
    }
  },

  // 获取团队成员信息
  getTeamMembers: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/team`, {
        method: 'GET',
      });
      return response.json();
    } catch (error) {
      console.error('Get team members error:', error);
      throw error;
    }
  },

  // 获取客户评价
  getTestimonials: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/testimonials`, {
        method: 'GET',
      });
      return response.json();
    } catch (error) {
      console.error('Get testimonials error:', error);
      throw error;
    }
  }
};

// 联系表单相关接口
const ContactAPI = {
  // 发送联系表单
  sendContactForm: async (formData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      return response.json();
    } catch (error) {
      console.error('Send contact form error:', error);
      throw error;
    }
  }
};

// 统计数据相关接口
const StatsAPI = {
  // 获取统计数据
  getStats: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/stats`, {
        method: 'GET',
      });
      return response.json();
    } catch (error) {
      console.error('Get stats error:', error);
      throw error;
    }
  }
};

// 导出所有API接口
const API = {
  Auth: AuthAPI,
  Content: ContentAPI,
  Contact: ContactAPI,
  Stats: StatsAPI
};

window.API = API;
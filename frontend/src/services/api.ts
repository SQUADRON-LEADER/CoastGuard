export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://coastguard-backend.onrender.com').replace(/\/api\/?$/, '').replace(/\/$/, '');
export const API_URL = `${API_BASE_URL}/api`;

export const TOKEN_KEY = 'coastguard_token';
export const authHeader = (): Record<string, string> => {
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const SESSION_EXPIRED = 'coastguard:session-expired';

export class ApiService {
  static async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...authHeader(),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      // A sleeping or crashed server answers with HTML, not JSON
      const data = await response.json().catch(() => null);

      if (response.status === 401 && localStorage.getItem(TOKEN_KEY)) window.dispatchEvent(new Event(SESSION_EXPIRED));

      if (!response.ok || data === null) {
        throw new Error(data?.error || `The server could not be reached (HTTP ${response.status}). Try again in a minute.`);
      }
      
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Authentication
  static async login(email: string, password: string) {
    return this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  static async register(userData: any) {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // Reports
  static async getReports(filters: { status?: string; userId?: string } = {}) {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.userId) params.append('userId', filters.userId);
    
    const query = params.toString();
    const url = `/api/reports${query ? `?${query}` : ''}`;
    
    try {
      const result = await this.request(url);
      return result;
    } catch (error) {
      console.error('ApiService.getReports error:', error);
      throw error;
    }
  }

  static async createReport(reportData: any) {
    return this.request('/api/reports', {
      method: 'POST',
      body: JSON.stringify(reportData),
    });
  }

  static async updateReport(id: string, updates: any) {
    return this.request(`/api/reports/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // Analytics
  static async getAnalytics(timeRange: string = '7d') {
    return this.request(`/api/analytics?timeRange=${timeRange}`);
  }

  // Health check
  static async healthCheck() {
    return this.request('/health');
  }
}

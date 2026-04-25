export interface UsageStats {
  totalRequests: number;
  requestsToday: number;
  averageResponseTime: number;
  totalTimeSpent: number;
  mostUsedServer: string;
}

export interface CurrentSession {
  loginTime: string;
  ipAddress: string;
  status: string;
  sessionDuration: number;
}

export interface UserDashboard {
  usageStats: UsageStats;
  requestHistory: any[];
  currentSession: CurrentSession;
}

export const SIDEBAR_CONFIG: any = {
  developer: [
    { label: 'Standup', route: '/developer/standup', icon: '📝' },
    { label: 'My History', route: '/developer/history', icon: '📅' },
    { label: 'Team Status', route: '/developer/team', icon: '👥' }
  ],
  manager: [
    { label: 'Dashboard', route: '/manager/dashboard', icon: '📊' },
    { label: 'Blockers', route: '/manager/blockers', icon: '⚠️' },
    { label: 'Analytics', route: '/manager/analytics', icon: '📈' },
    { label: 'Sprint', route: '/manager/sprint', icon: '🚀' }
  ],
  admin: [
    { label: 'Teams', route: '/admin/teams', icon: '👨‍💻' },
    { label: 'Users', route: '/admin/users', icon: '👤' }
  ]
};
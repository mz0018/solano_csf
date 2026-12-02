export const handleGetRoleBasedNavigationPathUtils = (role: string): string => {
  switch (role) {
    case 'super_admin':
      return '/admin/overview'
    case 'hr_admin':
      return '/admin/queue/monitor'
    case 'office_admin':
      return '/admin/queue/monitor'
    case 'head_office_admin':
      return '/admin/queue/monitor'
    default:
      // Safe fallback for unknown roles
      return '/admin/queue/monitor'
  }
}

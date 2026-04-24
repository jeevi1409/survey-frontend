export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN') : '-';

export const formatDateTime = (d) =>
  d ? new Date(d).toLocaleString('en-IN') : '-';

export const formatTime = (d) =>
  d ? new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : '-';

export const statusLabel = (s) =>
  s?.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || '-';

export const priorityColor = (p) => {
  const map = { low: '#22C55E', medium: '#F59E0B', high: '#EF4444', urgent: '#7C3AED' };
  return map[p] || '#6B7280';
};

export const statusColor = (s) => {
  const map = {
    new: '#3B82F6', assigned: '#8B5CF6', in_progress: '#F59E0B',
    completed: '#22C55E', dispute: '#EF4444', out_of_scope: '#F97316',
    scheduled: '#3B82F6', work_not_completed: '#6B7280', cancelled: '#9CA3AF',
    present: '#22C55E', absent: '#EF4444', half_day: '#F59E0B', on_leave: '#8B5CF6',
  };
  return map[s] || '#6B7280';
};
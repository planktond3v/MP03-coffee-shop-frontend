export function formatCurrency(value) {
  const num = Number(value || 0)
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(num)
}

export function formatDate(value) {
  if (!value) return '-'
  return new Date(value).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function statusColor(status) {
  const map = {
    PENDING: 'bg-yellow-500/20 text-yellow-300',
    PAID: 'bg-cyber-cyan/20 text-cyber-cyan',
    PREPARING: 'bg-cyber-purple/20 text-cyber-purple',
    READY: 'bg-blue-500/20 text-blue-300',
    COMPLETED: 'bg-green-500/20 text-green-300',
    CANCELLED: 'bg-red-500/20 text-red-300',
    FAILED: 'bg-red-500/20 text-red-300',
  }
  return map[status] || 'bg-slate-500/20 text-slate-300'
}

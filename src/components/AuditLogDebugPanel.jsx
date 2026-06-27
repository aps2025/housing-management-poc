import { useState } from 'react';
import { Trash2, Download, Filter } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function AuditLogDebugPanel() {
  const { auditLogs, clearAuditLogs, user } = useAppContext();
  const [filterAction, setFilterAction] = useState('');

  // Check if user has permission to view audit logs
  if (!user?.permissions?.includes('view_audit_logs')) {
    return (
      <div className="p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-8 text-center">
            <p className="text-red-700 font-semibold">Access Denied</p>
            <p className="text-red-600 text-sm mt-2">You don't have permission to view audit logs</p>
          </div>
        </div>
      </div>
    );
  }

  const filteredLogs = filterAction
    ? auditLogs.filter(log => log.action.includes(filterAction))
    : auditLogs;

  const uniqueActions = [...new Set(auditLogs.map(log => log.action))];

  const handleExport = () => {
    const csv = [
      ['Timestamp', 'User Role', 'Action', 'Details', 'Status'],
      ...filteredLogs.map(log => [
        log.timestamp,
        log.userRole,
        log.action,
        log.details,
        log.status
      ])
    ]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString()}.csv`;
    a.click();
  };

  return (
    <div className="p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Audit Log Debug Panel</h1>
          <p className="text-gray-600">Admin-only view of all system actions and transactions</p>
        </div>

        {/* Admin Badge */}
        <div className="mb-6 p-4 bg-purple-50 border-2 border-purple-200 rounded-lg flex items-center gap-3">
          <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
          <p className="text-sm font-semibold text-purple-900">
            Admin Debug Panel - All actions are logged and tracked
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Filter size={16} className="inline mr-2" />
                Filter by Action
              </label>
              <select
                value={filterAction}
                onChange={(e) => setFilterAction(e.target.value)}
                className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
              >
                <option value="">All Actions</option>
                {uniqueActions.map(action => (
                  <option key={action} value={action}>{action}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
              >
                <Download size={18} /> Export CSV
              </button>
              <button
                onClick={clearAuditLogs}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition"
              >
                <Trash2 size={18} /> Clear Logs
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Total Logs</p>
            <p className="text-4xl font-bold text-gray-900">{auditLogs.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Filtered Results</p>
            <p className="text-4xl font-bold text-blue-600">{filteredLogs.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Unique Actions</p>
            <p className="text-4xl font-bold text-green-600">{uniqueActions.length}</p>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {filteredLogs.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500 text-lg">No audit logs found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Timestamp</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">User Role</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Action</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Details</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 text-sm text-gray-600 font-mono">{log.timestamp}</td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold capitalize">
                          {log.userRole?.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full font-semibold">
                          {log.action}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{log.details}</td>
                      <td className="px-6 py-4">
                        <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full font-semibold">
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-xs text-gray-600">
            <span className="font-semibold">Note:</span> This debug panel is only visible to users with 'view_audit_logs' permission. All user actions are automatically logged including login, logout, data creation, and permission changes.
          </p>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import type { User } from '../types/User';
import { Search } from 'lucide-react';

export interface Filters {
  name: string;
  email: string;
  company: string;
}

interface UserTableProps {
  users: User[];
  filters: Filters;
  onFilterChange: (key: keyof Filters, value: string) => void;
}

export const UserTable: React.FC<UserTableProps> = ({ users, filters, onFilterChange }) => {
  return (
    <div className="glass-panel table-container">
      <table>
        <thead>
          <tr>
            <th>
              <div className="flex flex-col gap-2">
                <span>Name</span>
                <div className="flex items-center gap-2" style={{ position: 'relative' }}>
                  <Search size={14} className="text-secondary" style={{ position: 'absolute', left: '8px', top: '18px' }} />
                  <input
                    type="text"
                    placeholder="Filter name..."
                    value={filters.name}
                    onChange={(e) => onFilterChange('name', e.target.value)}
                    style={{ paddingLeft: '28px' }}
                  />
                </div>
              </div>
            </th>
            <th>
              <div className="flex flex-col gap-2">
                <span>Email</span>
                <div className="flex items-center gap-2" style={{ position: 'relative' }}>
                  <Search size={14} className="text-secondary" style={{ position: 'absolute', left: '8px', top: '18px' }} />
                  <input
                    type="text"
                    placeholder="Filter email..."
                    value={filters.email}
                    onChange={(e) => onFilterChange('email', e.target.value)}
                    style={{ paddingLeft: '28px' }}
                  />
                </div>
              </div>
            </th>
            <th>Username</th>
            <th>Phone</th>
            <th>
              <div className="flex flex-col gap-2">
                <span>Company</span>
                <div className="flex items-center gap-2" style={{ position: 'relative' }}>
                  <Search size={14} className="text-secondary" style={{ position: 'absolute', left: '8px', top: '18px' }} />
                  <input
                    type="text"
                    placeholder="Filter company..."
                    value={filters.company}
                    onChange={(e) => onFilterChange('company', e.target.value)}
                    style={{ paddingLeft: '28px' }}
                  />
                </div>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id}>
                <td className="font-medium">{user.name}</td>
                <td className="text-secondary">{user.email}</td>
                <td className="text-secondary">@{user.username}</td>
                <td className="text-secondary">{user.phone}</td>
                <td>
                  <div className="flex flex-col">
                    <span className="font-medium">{user.company.name}</span>
                    <span className="text-secondary" style={{ fontSize: '0.75rem' }}>{user.company.catchPhrase}</span>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center p-8 text-secondary">
                No users found matching the current filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

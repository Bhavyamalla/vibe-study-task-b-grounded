import React, { useState, useEffect, useMemo } from 'react';
import type { User } from '../types/User';
import { UserTable } from './UserTable';
import type { Filters } from './UserTable';
import { Users, AlertCircle } from 'lucide-react';

export const DashboardContainer: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<Filters>({
    name: '',
    email: '',
    company: '',
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        // Add artificial delay to show off sleek loading state if desired, but not strictly needed
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setUsers(data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchName = user.name.toLowerCase().includes(filters.name.toLowerCase());
      const matchEmail = user.email.toLowerCase().includes(filters.email.toLowerCase());
      const matchCompany = user.company.name.toLowerCase().includes(filters.company.toLowerCase());
      
      return matchName && matchEmail && matchCompany;
    });
  }, [users, filters]);

  return (
    <div className="max-w-7xl mx-auto w-full p-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
          <Users className="text-blue-400" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold" style={{ marginBottom: '4px' }}>User Dashboard</h1>
          <p className="text-secondary">Manage and filter your user directory</p>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center p-12 glass-panel">
          <div className="spinner mb-4"></div>
          <p className="text-secondary font-medium">Loading user data...</p>
        </div>
      ) : error ? (
        <div className="error-message">
          <AlertCircle size={24} />
          <div>
            <h3 className="font-bold" style={{ margin: 0 }}>Error Loading Data</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>{error}</p>
          </div>
        </div>
      ) : (
        <UserTable 
          users={filteredUsers} 
          filters={filters} 
          onFilterChange={handleFilterChange} 
        />
      )}
    </div>
  );
};

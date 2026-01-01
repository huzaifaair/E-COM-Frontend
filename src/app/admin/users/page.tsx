// 'use client';
// export const dynamic = 'force-dynamic';


// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Search, Trash2, Edit } from 'lucide-react';
// import NeonCard from '../../../components/neon/NeonCard';
// import NeonInput from '../../../components/neon/NeonInput';
// import NeonButton from '../../../components/neon/NeonButton';
// import NeonLoader from '../../../components/neon/NeonLoader';
// import UsersTableSkeleton from '../../../components/admin/UsersTableSkeleton';
// import { adminService } from '../../../services/admin';
// import { AdminUser } from '../../../types/api.types';
// import { useAuthStore } from '../../../stores/auth.store';

// const UsersPage: React.FC = () => {
//   const { user } = useAuthStore();
//   const [users, setUsers] = useState<AdminUser[]>([]);
//   const [filteredUsers, setFilteredUsers] = useState<AdminUser[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [updatingUser, setUpdatingUser] = useState<string | null>(null);
//   const [deletingUser, setDeletingUser] = useState<string | null>(null);

//   useEffect(() => {
//     if (user?.role !== 'ADMIN') return;
//     fetchUsers();
//   }, [user]);

//   useEffect(() => {
//     const filtered = users.filter(user =>
//       user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setFilteredUsers(filtered);
//   }, [users, searchTerm]);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const response = await adminService.getUsers(1, 100); // Load up to 100 users
//       setUsers(response.data);
//     } catch (error) {
//       console.error('Failed to fetch users:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRoleUpdate = async (userId: string, newRole: 'user' | 'admin') => {
//     try {
//       setUpdatingUser(userId);
//       await adminService.updateUserRole({ userId, role: newRole });
//       setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
//     } catch (error) {
//       console.error('Failed to update user role:', error);
//     } finally {
//       setUpdatingUser(null);
//     }
//   };

//   const handleDeleteUser = async (userId: string) => {
//     if (!confirm('Are you sure you want to delete this user?')) return;

//     try {
//       setDeletingUser(userId);
//       await adminService.deleteUser(userId);
//       setUsers(users.filter(u => u.id !== userId));
//     } catch (error) {
//       console.error('Failed to delete user:', error);
//     } finally {
//       setDeletingUser(null);
//     }
//   };

//   if (user?.role !== 'ADMIN') {
//     return (
//       <NeonCard>
//         <p className="text-white text-center">Access denied. Admin role required.</p>
//       </NeonCard>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <NeonLoader />
//       </div>
//     );
//   }

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="min-h-screen bg-dark-gradient p-6 space-y-6"
//     >
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <h1
//           className="text-3xl font-bold text-white"
//           style={{
//             textShadow: '0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 30px #FFD700',
//           }}
//         >
//           User Management
//         </h1>
//         <div className="relative w-full sm:w-80">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow-400" size={20} />
//           <NeonInput
//             placeholder="Search by name or email..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-10"
//             neonColor="yellow"
//           />
//         </div>
//       </div>

//       <NeonCard borderColor="yellow" innerGlow>
//         {loading ? (
//           <UsersTableSkeleton />
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-gray-700">
//                   <th className="text-left p-4 text-white font-semibold bg-gray-900">ID</th>
//                   <th className="text-left p-4 text-white font-semibold bg-gray-900">Name</th>
//                   <th className="text-left p-4 text-white font-semibold bg-gray-900">Email</th>
//                   <th className="text-left p-4 text-white font-semibold bg-gray-900">Role</th>
//                   <th className="text-left p-4 text-white font-semibold bg-gray-900">Created Date</th>
//                   <th className="text-left p-4 text-white font-semibold bg-gray-900">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredUsers.map((user, index) => (
//                   <motion.tr
//                     key={user.id}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.05 }}
//                     className="border-b border-gray-800 hover:bg-gray-900/50"
//                   >
//                     <td className="p-4 text-white font-mono text-sm">{user.id.slice(0, 8)}...</td>
//                     <td className="p-4 text-white">{user.name}</td>
//                     <td className="p-4 text-white">{user.email}</td>
//                     <td className="p-4">
//                       <select
//                         value={user.role}
//                         onChange={(e) => handleRoleUpdate(user.id, e.target.value as 'user' | 'admin')}
//                         disabled={updatingUser === user.id}
//                         className="bg-gray-800 border border-yellow-500/50 rounded px-2 py-1 text-white focus:border-yellow-500"
//                         aria-label={`Update role for ${user.name}`}
//                       >
//                         <option value="user">User</option>
//                         <option value="admin">Admin</option>
//                       </select>
//                     </td>
//                     <td className="p-4 text-gray-300">
//                       {new Date(user.createdAt).toLocaleDateString()}
//                     </td>
//                     <td className="p-4">
//                       <NeonButton
//                         size="sm"
//                         glowColor="yellow"
//                         onClick={() => handleDeleteUser(user.id)}
//                         disabled={deletingUser === user.id}
//                       >
//                         <Trash2 size={16} />
//                       </NeonButton>
//                     </td>
//                   </motion.tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </NeonCard>
//     </motion.div>
//   );
// };

// export default UsersPage;


'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  User, 
  Mail, 
  Calendar, 
  Shield, 
  MoreVertical, 
  Edit, 
  Trash2,
  Users,
  Loader2,
  AlertCircle,
  CheckCircle,
  XCircle
} from 'lucide-react';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Input from '../../../components/Input';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { adminService } from '../../../services/admin';
import { useAuthStore } from '../../../stores/auth.store';
import type { BackendUser } from '../../../types/api.types';

const AdminUsersPage: React.FC = () => {
  const { user } = useAuthStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState<BackendUser[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<BackendUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<BackendUser | null>(null);
  const [newRole, setNewRole] = useState<'SELLER' | 'USER' | 'ADMIN'>('USER');
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info', text: string } | null>(null);

  // Fetch users on mount
  useEffect(() => {
    if (user?.role === 'ADMIN') {
      fetchUsers();
    }
  }, [user]);

  // Filter users based on search
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  }, [users, searchTerm]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setMessage(null);
      const response = await adminService.getUsers();
      setUsers(response.users);
      setFilteredUsers(response.users);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      setMessage({ type: 'error', text: 'Failed to load users. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleRoleUpdate = async () => {
    if (!selectedUser) return;

    try {
      setUpdatingUserId(selectedUser.id);
      setMessage(null);
      
      await adminService.updateUserRole(selectedUser.id, newRole);
      
      // Update local state
      setUsers(prevUsers => 
        prevUsers.map(u => 
          u.id === selectedUser.id ? { ...u, role: newRole } : u
        )
      );
      
      setMessage({ 
        type: 'success', 
        text: `Successfully updated ${selectedUser.name}'s role to ${newRole}` 
      });
      setShowUpdateModal(false);
      setSelectedUser(null);
    } catch (error) {
      console.error('Failed to update user role:', error);
      setMessage({ 
        type: 'error', 
        text: 'Failed to update user role. Please try again.' 
      });
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleDeleteUser = async () => {
    if (!selectedUser) return;

    try {
      setDeletingUserId(selectedUser.id);
      setMessage(null);
      
      await adminService.deleteUser(selectedUser.id);
      
      // Remove from local state
      setUsers(prevUsers => prevUsers.filter(u => u.id !== selectedUser.id));
      
      setMessage({ 
        type: 'success', 
        text: `Successfully deleted user: ${selectedUser.name}` 
      });
      setShowDeleteModal(false);
      setSelectedUser(null);
    } catch (error) {
      console.error('Failed to delete user:', error);
      setMessage({ 
        type: 'error', 
        text: 'Failed to delete user. Please try again.' 
      });
    } finally {
      setDeletingUserId(null);
    }
  };

  const openUpdateModal = (user: BackendUser) => {
    setSelectedUser(user);
    setNewRole(user.role);
    setShowUpdateModal(true);
  };

  const openDeleteModal = (user: BackendUser) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'SELLER': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'USER': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'ADMIN': return <Shield className="w-4 h-4" />;
      case 'SELLER': return <User className="w-4 h-4" />;
      case 'USER': return <User className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Stats calculation
  const totalUsers = users.length;
  const adminCount = users.filter(u => u.role === 'ADMIN').length;
  const sellerCount = users.filter(u => u.role === 'SELLER').length;
  const userCount = users.filter(u => u.role === 'USER').length;

  if (user?.role !== 'ADMIN') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <Card className="max-w-md">
          <div className="text-center p-6">
            <XCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
            <p className="text-gray-300">Admin privileges required to access this page.</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6 space-y-8 bg-gray-950">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              User Management
            </h1>
            <p className="text-gray-300">
              Manage all platform users and their permissions
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-2 rounded-lg bg-red-500/20">
              <Shield className="w-6 h-6 text-red-400" />
            </div>
            <span className="text-red-400 font-semibold">Admin Panel</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="hover:border-yellow-500/50 transition-colors">
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-white mb-2">{totalUsers}</div>
              <div className="text-gray-400">Total Users</div>
            </div>
          </Card>
          <Card className="hover:border-yellow-500/50 transition-colors">
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-white mb-2">{sellerCount}</div>
              <div className="text-gray-400">Sellers</div>
            </div>
          </Card>
          <Card className="hover:border-yellow-500/50 transition-colors">
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-white mb-2">{userCount}</div>
              <div className="text-gray-400">Regular Users</div>
            </div>
          </Card>
          <Card className="hover:border-yellow-500/50 transition-colors">
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-white mb-2">{adminCount}</div>
              <div className="text-gray-400">Admins</div>
            </div>
          </Card>
        </div>

        {/* Message Alert */}
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-lg mb-6 ${
              message.type === 'success' 
                ? 'bg-green-500/20 border border-green-500/30' 
                : message.type === 'error'
                ? 'bg-red-500/20 border border-red-500/30'
                : 'bg-blue-500/20 border border-blue-500/30'
            }`}
          >
            <div className="flex items-center">
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              ) : message.type === 'error' ? (
                <XCircle className="w-5 h-5 text-red-400 mr-3" />
              ) : (
                <AlertCircle className="w-5 h-5 text-blue-400 mr-3" />
              )}
              <p className={`flex-1 ${
                message.type === 'success' 
                  ? 'text-green-400' 
                  : message.type === 'error'
                  ? 'text-red-400'
                  : 'text-blue-400'
              }`}>
                {message.text}
              </p>
              <button
                onClick={() => setMessage(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}

        {/* Search and Actions */}
        <Card className="mb-6">
          <div className="p-4 md:p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  type="text"
                  placeholder="Search users by name, email, or role..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={fetchUsers} disabled={loading}>
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    'Refresh'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Users Table */}
        <Card>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex items-center justify-center p-12">
                <Loader2 className="w-8 h-8 text-yellow-500 animate-spin" />
                <span className="ml-3 text-gray-400">Loading users...</span>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="text-center p-12">
                <Users className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-white text-lg font-semibold mb-2">No users found</h3>
                <p className="text-gray-400">
                  {searchTerm ? 'Try adjusting your search terms' : 'No users in the system'}
                </p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left p-4 text-gray-400 font-medium">User</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Role</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Email</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Joined</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-gray-800/50 hover:bg-gray-900/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                            <span className="text-white font-semibold">
                              {user.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <div className="text-white font-medium">{user.name}</div>
                            <div className="text-gray-400 text-sm">ID: {user.id.slice(0, 8)}...</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <div className={`p-2 rounded ${getRoleColor(user.role)}`}>
                            {getRoleIcon(user.role)}
                          </div>
                          <span className="text-white font-medium capitalize">{user.role.toLowerCase()}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-white">{user.email}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-gray-400">{formatDate(user.created_at)}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => openUpdateModal(user)}
                            disabled={updatingUserId === user.id}
                            className="hover:bg-yellow-500/20 hover:text-yellow-400"
                          >
                            {updatingUserId === user.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Edit size={14} />
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => openDeleteModal(user)}
                            disabled={deletingUserId === user.id}
                            className="hover:bg-red-500/20 hover:text-red-400"
                          >
                            {deletingUserId === user.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Trash2 size={14} />
                            )}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Update Role Modal */}
      {showUpdateModal && selectedUser && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl max-w-md w-full"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Update User Role</h3>
                  <p className="text-gray-400 text-sm">Change {selectedUser.name}'s role</p>
                </div>
                <button
                  onClick={() => setShowUpdateModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="mb-6 p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {selectedUser.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{selectedUser.name}</h4>
                    <p className="text-gray-400">{selectedUser.email}</p>
                  </div>
                </div>
                <div className="text-gray-300">
                  Current Role: <span className="text-yellow-400 font-bold capitalize">{selectedUser.role.toLowerCase()}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Select New Role</label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as 'SELLER' | 'USER' | 'ADMIN')}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
                  >
                    <option value="USER">User</option>
                    <option value="SELLER">Seller</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="secondary"
                    onClick={() => setShowUpdateModal(false)}
                    className="w-full"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleRoleUpdate}
                    loading={updatingUserId === selectedUser.id}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 border-yellow-500"
                  >
                    Update Role
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedUser && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl max-w-md w-full"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Delete User</h3>
                  <p className="text-gray-400 text-sm">This action cannot be undone</p>
                </div>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="mb-6 p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                    <Trash2 className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{selectedUser.name}</h4>
                    <p className="text-gray-400">{selectedUser.email}</p>
                  </div>
                </div>
                <p className="text-gray-300">
                  Are you sure you want to delete <span className="text-white font-bold">{selectedUser.name}</span>? 
                  This will permanently remove their account and all associated data.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setShowDeleteModal(false)}
                  className="w-full"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleDeleteUser}
                  loading={deletingUserId === selectedUser.id}
                  className="w-full bg-red-500 hover:bg-red-600 border-red-500"
                >
                  Delete Permanently
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

const AdminUsersPageWrapper: React.FC = () => {
  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <AdminUsersPage />
    </ProtectedRoute>
  );
};

export default AdminUsersPageWrapper;
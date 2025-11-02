import React, { useState, useEffect } from 'react';
import { User, UserPlus, Edit2, Trash2, Eye } from 'lucide-react';
import { userAPI } from '../services/api';
import {
  StyledCard,
  StyledButton,
  DataTable,
  Badge,
  FormField,
  FormInput,
  FormSelect,
  StyledModal
} from './ui';

const UserSection = ({ filterTerm, handleOpenModal }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'create', 'edit', 'view'
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: ''
  });

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getAll();
      setUsers(response.data);
      setError('');
    } catch (error) {
      console.error('Error fetching users:', error);
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = () => {
    setModalType('create');
    setCurrentUser(null);
    setFormData({ username: '', password: '', role: '' });
    setIsModalOpen(true);
  };

  const handleEditUser = (user) => {
    setModalType('edit');
    setCurrentUser(user);
    setFormData({
      username: user.username,
      password: '', // Don't pre-fill password
      role: user.role
    });
    setIsModalOpen(true);
  };

  const handleViewUser = (user) => {
    setModalType('view');
    setCurrentUser(user);
    setFormData({
      username: user.username,
      password: '',
      role: user.role
    });
    setIsModalOpen(true);
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userAPI.delete(userId);
        setUsers(users.filter(user => user._id !== userId));
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user');
      }
    }
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveUser = async () => {
    try {
      if (modalType === 'create') {
        if (!formData.username || !formData.password || !formData.role) {
          alert('Please fill in all required fields');
          return;
        }
        
        const response = await userAPI.create(formData);
        setUsers([...users, response.data.user]);
      } else if (modalType === 'edit') {
        if (!formData.username || !formData.role) {
          alert('Please fill in all required fields');
          return;
        }
        
        const updateData = {
          username: formData.username,
          role: formData.role
        };
        
        // Only include password if it's provided
        if (formData.password) {
          updateData.password = formData.password;
        }
        
        const response = await userAPI.update(currentUser._id, updateData);
        setUsers(users.map(user => 
          user._id === currentUser._id ? response.data.user : user
        ));
      }
      
      setIsModalOpen(false);
      setFormData({ username: '', password: '', role: '' });
    } catch (error) {
      console.error('Error saving user:', error);
      alert(error.response?.data?.error || 'Failed to save user');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentUser(null);
    setFormData({ username: '', password: '', role: '' });
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'admin': return 'red';
      case 'doctor': return 'blue';
      case 'reception': return 'green';
      default: return 'gray';
    }
  };

  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(filterTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(filterTerm.toLowerCase())
  );

  const columns = [
    { 
      Header: 'Username', 
      accessor: 'username',
      Cell: ({ value }) => (
        <div className="flex items-center">
          <User size={16} className="mr-2 text-gray-400" />
          <span className="font-medium">{value}</span>
        </div>
      )
    },
    { 
      Header: 'Role', 
      accessor: 'role',
      Cell: ({ value }) => (
        <Badge color={getRoleBadgeColor(value)}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </Badge>
      )
    },
    { 
      Header: 'Created', 
      accessor: 'createdAt',
      Cell: ({ value }) => new Date(value).toLocaleDateString()
    },
    {
      Header: 'Actions',
      accessor: '_id',
      Cell: ({ value, row }) => (
        <div className="flex space-x-2">
          <StyledButton
            variant="ghost"
            size="sm"
            onClick={() => handleViewUser(row.original)}
            className="text-blue-600 hover:text-blue-800"
          >
            <Eye size={16} />
          </StyledButton>
          <StyledButton
            variant="ghost"
            size="sm"
            onClick={() => handleEditUser(row.original)}
            className="text-green-600 hover:text-green-800"
          >
            <Edit2 size={16} />
          </StyledButton>
          <StyledButton
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteUser(value)}
            className="text-red-600 hover:text-red-800"
          >
            <Trash2 size={16} />
          </StyledButton>
        </div>
      )
    }
  ];

  const renderModalContent = () => {
    const isViewMode = modalType === 'view';
    const isEditMode = modalType === 'edit';
    
    return (
      <div className="space-y-4">
        <FormField label="Username *">
          <FormInput
            name="username"
            value={formData.username}
            onChange={handleFormChange}
            disabled={isViewMode}
            placeholder="Enter username"
          />
        </FormField>
        
        <FormField label={isEditMode ? "New Password (leave blank to keep current)" : "Password *"}>
          <FormInput
            name="password"
            type="password"
            value={formData.password}
            onChange={handleFormChange}
            disabled={isViewMode}
            placeholder={isEditMode ? "Enter new password (optional)" : "Enter password"}
          />
        </FormField>
        
        <FormField label="Role *">
          <FormSelect
            name="role"
            value={formData.role}
            onChange={handleFormChange}
            disabled={isViewMode}
          >
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="doctor">Doctor</option>
            <option value="reception">Reception</option>
          </FormSelect>
        </FormField>
        
        {isViewMode && currentUser && (
          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h4 className="font-medium mb-2">Additional Information</h4>
            <p><strong>User ID:</strong> {currentUser._id}</p>
            <p><strong>Created:</strong> {new Date(currentUser.createdAt).toLocaleString()}</p>
            <p><strong>Last Updated:</strong> {new Date(currentUser.updatedAt).toLocaleString()}</p>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">User Management</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Manage system users and their roles
          </p>
        </div>
        <StyledButton onClick={handleCreateUser}>
          <UserPlus size={16} />
          Add New User
        </StyledButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StyledCard className="p-4">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <User className="text-red-600" size={20} />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">Admins</p>
              <p className="text-xl font-semibold">
                {users.filter(u => u.role === 'admin').length}
              </p>
            </div>
          </div>
        </StyledCard>

        <StyledCard className="p-4">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <User className="text-blue-600" size={20} />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">Doctors</p>
              <p className="text-xl font-semibold">
                {users.filter(u => u.role === 'doctor').length}
              </p>
            </div>
          </div>
        </StyledCard>

        <StyledCard className="p-4">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <User className="text-green-600" size={20} />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">Reception</p>
              <p className="text-xl font-semibold">
                {users.filter(u => u.role === 'reception').length}
              </p>
            </div>
          </div>
        </StyledCard>
      </div>

      <DataTable 
        columns={columns} 
        data={filteredUsers}
        filterTerm={filterTerm}
      />

      <StyledModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={
          modalType === 'create' ? 'Create New User' :
          modalType === 'edit' ? 'Edit User' :
          'View User Details'
        }
        maxWidth="max-w-md"
      >
        <div className="p-6">
          {renderModalContent()}
        </div>
        <div className="p-6 bg-gray-50 dark:bg-gray-700/50 border-t dark:border-gray-700 flex justify-end gap-3">
          <StyledButton variant="secondary" onClick={handleCloseModal}>
            {modalType === 'view' ? 'Close' : 'Cancel'}
          </StyledButton>
          {modalType !== 'view' && (
            <StyledButton variant="primary" onClick={handleSaveUser}>
              {modalType === 'create' ? 'Create User' : 'Update User'}
            </StyledButton>
          )}
        </div>
      </StyledModal>
    </div>
  );
};

export default UserSection;

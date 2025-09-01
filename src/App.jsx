import React, { useState, useEffect } from 'react';
import { LogIn, UserPlus, Eye, EyeOff, Plus, Edit2, Trash2, LogOut, Mail, Search, Filter, Calendar, User, AlertCircle, CheckCircle } from 'lucide-react';

const API_BASE_URL = 'http://localhost/crud_app/backend/api';

const App = () => {
  const [currentView, setCurrentView] = useState('login');
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');

  // Form states
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [forgotPasswordData, setForgotPasswordData] = useState({ email: '' });
  const [itemData, setItemData] = useState({ title: '', description: '', category: '' });
  const [editingItem, setEditingItem] = useState(null);

  // Enhanced validation states
  const [errors, setErrors] = useState({});

  // Check for existing token on component mount
  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setCurrentView('dashboard');
        fetchItems();
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      handleLogout();
    }
  }, []);

  // Filter and search items
  useEffect(() => {
    let filtered = [...items];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    // Apply sort order
    filtered.sort((a, b) => {
      switch (sortOrder) {
        case 'newest':
          return new Date(b.created_at) - new Date(a.created_at);
        case 'oldest':
          return new Date(a.created_at) - new Date(b.created_at);
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });
    
    setFilteredItems(filtered);
  }, [items, searchTerm, sortOrder]);

  const showMessage = (text, type = 'info') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const validateForm = (formData, formType) => {
    const newErrors = {};
    
    switch (formType) {
      case 'register':
        if (formData.username.length < 3) {
          newErrors.username = 'Username must be at least 3 characters';
        }
        if (!formData.email.includes('@')) {
          newErrors.email = 'Please enter a valid email';
        }
        if (formData.password.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        }
        if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        }
        break;
      case 'login':
        if (!formData.email.includes('@')) {
          newErrors.email = 'Please enter a valid email';
        }
        if (formData.password.length < 1) {
          newErrors.password = 'Password is required';
        }
        break;
      case 'item':
        if (formData.title.length < 1) {
          newErrors.title = 'Title is required';
        }
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const makeRequest = async (endpoint, options = {}) => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      showMessage(error.message, 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Authentication functions
  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!validateForm(loginData, 'login')) {
      return;
    }
    
    try {
      const data = await makeRequest('/auth/login.php', {
        method: 'POST',
        body: JSON.stringify(loginData),
      });

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({ 
        id: data.user_id, 
        username: data.username,
        email: data.email 
      }));
      setUser({ id: data.user_id, username: data.username, email: data.email });
      setCurrentView('dashboard');
      fetchItems();
      showMessage('Login successful!', 'success');
      setLoginData({ email: '', password: '' });
    } catch (error) {
      // Error already handled in makeRequest
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!validateForm(registerData, 'register')) {
      return;
    }
    
    try {
      await makeRequest('/auth/register.php', {
        method: 'POST',
        body: JSON.stringify({
          username: registerData.username,
          email: registerData.email,
          password: registerData.password
        }),
      });
      
      showMessage('Registration successful! Please login.', 'success');
      setCurrentView('login');
      setRegisterData({ username: '', email: '', password: '', confirmPassword: '' });
    } catch (error) {
      // Error already handled in makeRequest
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      const data = await makeRequest('/auth/forgot-password.php', {
        method: 'POST',
        body: JSON.stringify(forgotPasswordData),
      });
      
      showMessage(`Reset instructions sent! Token: ${data.reset_token}`, 'success');
      setForgotPasswordData({ email: '' });
    } catch (error) {
      // Error already handled in makeRequest
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setItems([]);
    setFilteredItems([]);
    setCurrentView('login');
    showMessage('Logged out successfully!', 'success');
  };

  // CRUD functions
  const fetchItems = async () => {
    try {
      const data = await makeRequest('/items/read.php');
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      setItems([]);
    }
  };

  const handleCreateItem = async (e) => {
    e.preventDefault();
    
    if (!validateForm(itemData, 'item')) {
      return;
    }
    
    try {
      await makeRequest('/items/create.php', {
        method: 'POST',
        body: JSON.stringify({ 
          title: itemData.title, 
          description: itemData.description,
          category: itemData.category 
        }),
      });
      
      setItemData({ title: '', description: '', category: '' });
      fetchItems();
      showMessage('Item created successfully!', 'success');
    } catch (error) {
      // Error already handled in makeRequest
    }
  };

  const handleUpdateItem = async (e) => {
    e.preventDefault();
    
    if (!validateForm(itemData, 'item')) {
      return;
    }
    
    try {
      await makeRequest('/items/update.php', {
        method: 'PUT',
        body: JSON.stringify({ 
          id: editingItem.id, 
          title: itemData.title, 
          description: itemData.description,
          category: itemData.category
        }),
      });
      
      setEditingItem(null);
      setItemData({ title: '', description: '', category: '' });
      fetchItems();
      showMessage('Item updated successfully!', 'success');
    } catch (error) {
      // Error already handled in makeRequest
    }
  };

  const handleDeleteItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    try {
      await makeRequest('/items/delete.php', {
        method: 'DELETE',
        body: JSON.stringify({ id }),
      });
      
      fetchItems();
      showMessage('Item deleted successfully!', 'success');
    } catch (error) {
      // Error already handled in makeRequest
    }
  };

  const startEditItem = (item) => {
    setEditingItem(item);
    setItemData({ 
      title: item.title, 
      description: item.description || '',
      category: item.category || ''
    });
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setItemData({ title: '', description: '', category: '' });
    setErrors({});
  };

  const InputField = ({ label, name, type = "text", value, onChange, error, placeholder, required = false }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-colors ${
          error 
            ? 'border-red-300 focus:ring-red-500' 
            : 'border-gray-300 focus:ring-blue-500'
        }`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );

  // Login Component
  const LoginForm = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <LogIn className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
          <p className="text-gray-600 mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <InputField
            label="Email"
            name="email"
            type="email"
            value={loginData.email}
            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
            error={errors.email}
            placeholder="Enter your email"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent pr-12 transition-colors ${
                  errors.password 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-colors flex items-center justify-center"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 space-y-4">
          <button
            onClick={() => setCurrentView('forgot-password')}
            className="w-full text-blue-600 hover:text-blue-800 text-sm underline"
          >
            Forgot your password?
          </button>
          <div className="text-center">
            <span className="text-gray-600">Don't have an account? </span>
            <button
              onClick={() => setCurrentView('register')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Register Component
  const RegisterForm = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <UserPlus className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
          <p className="text-gray-600 mt-2">Join us today</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <InputField
            label="Username"
            name="username"
            value={registerData.username}
            onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
            error={errors.username}
            placeholder="Choose a username"
            required
          />

          <InputField
            label="Email"
            name="email"
            type="email"
            value={registerData.email}
            onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
            error={errors.email}
            placeholder="Enter your email"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent pr-12 transition-colors ${
                  errors.password 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-green-500'
                }`}
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                placeholder="Create a password"
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
          </div>

          <InputField
            label="Confirm Password"
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            value={registerData.confirmPassword}
            onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            placeholder="Confirm your password"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 disabled:opacity-50 transition-colors flex items-center justify-center"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <span className="text-gray-600">Already have an account? </span>
          <button
            onClick={() => setCurrentView('login')}
            className="text-green-600 hover:text-green-800 font-medium"
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  );

  // Forgot Password Component
  const ForgotPasswordForm = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <Mail className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900">Reset Password</h2>
          <p className="text-gray-600 mt-2">Enter your email to receive reset instructions</p>
        </div>

        <form onSubmit={handleForgotPassword} className="space-y-6">
          <InputField
            label="Email"
            name="email"
            type="email"
            value={forgotPasswordData.email}
            onChange={(e) => setForgotPasswordData({ email: e.target.value })}
            placeholder="Enter your email"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Sending...' : 'Send Reset Instructions'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setCurrentView('login')}
            className="text-purple-600 hover:text-purple-800 font-medium"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );

  // Dashboard Component
  const Dashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">CRUD Dashboard</h1>
              <div className="hidden md:flex items-center space-x-2 text-sm text-gray-500">
                <User className="h-4 w-4" />
                <span>Welcome back, {user?.username}!</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <Calendar className="inline h-4 w-4 mr-1" />
                {new Date().toLocaleDateString()}
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Add/Edit Item Form */}
          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              {editingItem ? <Edit2 className="h-5 w-5 mr-2" /> : <Plus className="h-5 w-5 mr-2" />}
              {editingItem ? 'Edit Item' : 'Add New Item'}
            </h2>
            
            <form onSubmit={editingItem ? handleUpdateItem : handleCreateItem} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Title"
                  name="title"
                  value={itemData.title}
                  onChange={(e) => setItemData({ ...itemData, title: e.target.value })}
                  error={errors.title}
                  placeholder="Enter item title"
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={itemData.category}
                    onChange={(e) => setItemData({ ...itemData, category: e.target.value })}
                  >
                    <option value="">Select a category</option>
                    <option value="work">Work</option>
                    <option value="personal">Personal</option>
                    <option value="project">Project</option>
                    <option value="idea">Idea</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={itemData.description}
                  onChange={(e) => setItemData({ ...itemData, description: e.target.value })}
                  placeholder="Enter item description"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-colors flex items-center"
                >
                  {loading ? 'Saving...' : (editingItem ? 'Update Item' : 'Add Item')}
                </button>
                
                {editingItem && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700 focus:ring-2 focus:ring-gray-500 transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Search and Filter Controls */}
          <div className="bg-white shadow rounded-lg p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search items..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-gray-400" />
                  <select
                    className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="title">Title A-Z</option>
                  </select>
                </div>
              </div>
              <div className="text-sm text-gray-600">
                Showing {filteredItems.length} of {items.length} items
              </div>
            </div>
          </div>

          {/* Items List */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Your Items</h2>
            </div>
            
            <div className="p-6">
              {filteredItems.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  {items.length === 0 ? (
                    <>
                      <Plus className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg">No items yet</p>
                      <p>Create your first item above!</p>
                    </>
                  ) : (
                    <>
                      <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg">No items match your search</p>
                      <p>Try adjusting your search terms</p>
                    </>
                  )}
                </div>
              ) : (
                <div className="grid gap-4">
                  {filteredItems.map((item) => (
                    <div key={item.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                            {item.category && (
                              <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full capitalize">
                                {item.category}
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-gray-600 mb-3 leading-relaxed">{item.description}</p>
                          )}
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              Created: {new Date(item.created_at).toLocaleDateString()}
                            </span>
                            {item.updated_at && item.updated_at !== item.created_at && (
                              <span className="flex items-center">
                                <Edit2 className="h-4 w-4 mr-1" />
                                Updated: {new Date(item.updated_at).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex space-x-2 ml-6">
                          <button
                            onClick={() => startEditItem(item)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                            title="Edit item"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            title="Delete item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
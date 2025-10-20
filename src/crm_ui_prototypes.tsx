import React, { useState } from 'react';
import { User, LogOut, Plus, Search, Edit, Trash2, Eye, Download, Home, Grid, FileText, Settings } from 'lucide-react';
import { Shield, User as UserIcon, Lock } from "lucide-react";

const CRMPrototypes = () => {
  const [currentView, setCurrentView] = useState('login');
  const [userRole, setUserRole] = useState('agent');

  const Sidebar = () => (
    <div className="w-80 bg-white border-r border-slate-200 h-screen flex flex-col">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-white rounded"></div>
          </div>
          <h1 className="text-lg font-bold text-slate-900">Scrooge Global Bank CRM</h1>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-1">
          <button
            onClick={() => setCurrentView(userRole === 'admin' ? 'adminDashboard' : 'agentDashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${(currentView === 'adminDashboard' || currentView === 'agentDashboard') ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            <Home size={20} />
            <span className="font-medium">Dashboard</span>
          </button>
          <button
            onClick={() => setCurrentView(userRole === 'admin' ? 'manageAccounts' : 'manageProfiles')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${(currentView === 'manageProfiles' || currentView === 'manageAccounts') ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            <Grid size={20} />
            <span className="font-medium">{userRole === 'admin' ? 'Manage Accounts' : 'Manage Profiles'}</span>
          </button>
          <button
            onClick={() => setCurrentView('viewTransactions')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${currentView === 'viewTransactions' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            <FileText size={20} />
            <span className="font-medium">View Transactions</span>
          </button>
          <button
            onClick={() => setCurrentView('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${currentView === 'settings' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
            <User size={20} className="text-slate-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-900 capitalize">{userRole} User 1</p>
          </div>
        </div>
      </div>
    </div>
  );

  const LoginPage = ({ onLogin }: { onLogin: (role: string) => void }) => {
    const [role, setRole] = React.useState<"admin" | "agent">("admin");

    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-md">
          {/* Title */}
          <h1 className="text-3xl font-bold text-center text-slate-900 mb-2">Sign In</h1>
          <p className="text-center text-slate-600 mb-8">
            Please enter your credentials to continue
          </p>

          {/* User Type Selection */}
          <div className="flex justify-center gap-6 mb-8">
            <button
              onClick={() => setRole("admin")}
              className={`flex flex-col items-center px-6 py-4 border rounded-xl transition ${role === "admin"
                  ? "border-blue-600 bg-blue-50 text-blue-600"
                  : "border-slate-300 text-slate-600 hover:bg-slate-50"
                }`}
            >
              <Shield size={28} className="mb-2" />
              <span className="font-medium">Admin</span>
            </button>
            <button
              onClick={() => setRole("agent")}
              className={`flex flex-col items-center px-6 py-4 border rounded-xl transition ${role === "agent"
                  ? "border-blue-600 bg-blue-50 text-blue-600"
                  : "border-slate-300 text-slate-600 hover:bg-slate-50"
                }`}
            >
              <UserIcon size={28} className="mb-2" />
              <span className="font-medium">Agent</span>
            </button>
          </div>

          {/* Username Input */}
          <div className="mb-4 relative">
            <UserIcon size={18} className="absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Password Input */}
          <div className="mb-6 relative">
            <Lock size={18} className="absolute left-3 top-3 text-slate-400" />
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <div className="text-right mt-1">
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>
          </div>

          {/* Sign In Button */}
          <button
            onClick={() => onLogin(role)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition"
          >
            Sign In
          </button>

          {/* Support Link */}
          <p className="mt-6 text-center text-sm text-slate-600">
            Need help?{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Contact Support
            </a>
          </p>
        </div>
      </div>
    );
  };


  const AdminDashboard = () => (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Admin Dashboard</h2>
            <button onClick={() => setCurrentView('createClient')} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 transition font-medium">
              <Plus size={20} />
              Create New Account
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-medium text-slate-600 mb-4">Total Users</h3>
              <p className="text-3xl font-bold text-slate-900">47</p>
              <p className="text-sm text-green-600 mt-2">+5 new this month</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-medium text-slate-600 mb-4">Total Accounts</h3>
              <p className="text-3xl font-bold text-slate-900">342</p>
              <p className="text-sm text-green-600 mt-2">+18% from last month</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-medium text-slate-600 mb-4">Active Agents</h3>
              <p className="text-3xl font-bold text-slate-900">32</p>
              <p className="text-sm text-slate-600 mt-2">68% online now</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent User Activities</h3>
            <div className="space-y-3">
              {[
                { color: 'blue', text: 'User1 created an account', time: '2 hours ago' },
                { color: 'green', text: 'User2 updated profile details', time: '5 hours ago' },
                { color: 'purple', text: 'User3 verified client identity', time: '1 day ago' },
                { color: 'orange', text: 'User4 deleted a client profile', time: '1 day ago' },
                { color: 'blue', text: 'User5 created 3 new accounts', time: '2 days ago' }
              ].map((activity, idx) => (
                <div key={idx} className="flex items-start gap-4 pb-3 border-b border-slate-100 last:border-0">
                  <div className={`w-2 h-2 bg-${activity.color}-500 rounded-full mt-2`}></div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-700">{activity.text}</p>
                    <p className="text-xs text-slate-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AgentDashboard = () => (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Agent Dashboard</h2>
            <button onClick={() => setCurrentView('createClientProfile')} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 transition font-medium">
              <Plus size={20} />
              Create Client Profile
            </button>
          </div>
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-medium text-slate-600 mb-4">Total Clients</h3>
              <p className="text-3xl font-bold text-slate-900">124</p>
              <p className="text-sm text-green-600 mt-2">+12% from last month</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-medium text-slate-600 mb-4">Active Accounts</h3>
              <p className="text-3xl font-bold text-slate-900">98</p>
              <p className="text-sm text-green-600 mt-2">+8% from last month</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-medium text-slate-600 mb-4">Pending Verifications</h3>
              <p className="text-3xl font-bold text-slate-900">7</p>
              <p className="text-sm text-orange-600 mt-2">Requires attention</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">My Recent Activities</h3>
            <div className="space-y-3">
              {[
                { text: 'Created profile for Client1', time: '1 hour ago' },
                { text: 'Updated profile for Client2', time: '3 hours ago' },
                { text: 'Verified Client3 identity', time: '5 hours ago' }
              ].map((activity, idx) => (
                <div key={idx} className="flex items-start gap-4 pb-3 border-b border-slate-100 last:border-0">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-700">{activity.text}</p>
                    <p className="text-xs text-slate-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const CreateClientProfile = () => (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Create Client Profile</h2>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 max-w-4xl">
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800"><strong>Note:</strong> Client ID will be auto-generated upon creation</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">First Name *</label>
                <input type="text" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Last Name *</label>
                <input type="text" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Date of Birth *</label>
                <input type="date" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Gender *</label>
                <select className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Non-binary</option>
                  <option>Prefer not to say</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                <input type="email" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                <input type="tel" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">Address *</label>
                <input type="text" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">City *</label>
                <input type="text" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">State *</label>
                <input type="text" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Country *</label>
                <input type="text" value="Singapore" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg bg-slate-50" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Postal Code *</label>
                <input type="text" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="col-span-2 flex gap-4 pt-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-lg font-medium transition">Save Client Profile</button>
                <button onClick={() => setCurrentView('agentDashboard')} className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-8 py-2.5 rounded-lg font-medium transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ManageProfiles = () => {
    const [selectedClient, setSelectedClient] = React.useState<any | null>(null);

    const clients = [
      {
        clientId: 'C1001', firstName: 'Sarah', lastName: 'Tan', email: 'sarah.tan@email.com',
        phone: '+65 9123 4567', country: 'Singapore', dob: '1990-05-15', gender: 'Female',
        address: '123 Orchard Road', city: 'Singapore', state: 'Central', postalCode: '238858'
      },
      {
        clientId: 'C1002', firstName: 'Jason', lastName: 'Chua', email: 'jason.chua@email.com',
        phone: '+65 9234 5678', country: 'Singapore', dob: '1985-08-22', gender: 'Male',
        address: '456 Marina Bay', city: 'Singapore', state: 'Downtown', postalCode: '018956'
      }
    ];

    if (selectedClient) {
      return <ClientDetails client={selectedClient} onBack={() => setSelectedClient(null)} />;
    }

    return (
      <div className="flex h-screen bg-slate-50">
        <Sidebar />
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900">Manage Profiles</h2>
              <button
                onClick={() => setCurrentView('createClientProfile')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 transition font-medium"
              >
                <Plus size={20} /> Create Client Profile
              </button>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr className="border-b border-slate-200">
                      <th className="py-4 px-6">Client ID</th>
                      <th className="py-4 px-6">First Name</th>
                      <th className="py-4 px-6">Last Name</th>
                      <th className="py-4 px-6">Email</th>
                      <th className="py-4 px-6">Phone</th>
                      <th className="py-4 px-6">Country</th>
                      <th className="py-4 px-6">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((client) => (
                      <tr key={client.clientId} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-4 px-6">{client.clientId}</td>
                        <td className="py-4 px-6">{client.firstName}</td>
                        <td className="py-4 px-6">{client.lastName}</td>
                        <td className="py-4 px-6">{client.email}</td>
                        <td className="py-4 px-6">{client.phone}</td>
                        <td className="py-4 px-6">{client.country}</td>
                        <td className="py-4 px-6">
                          <div className="flex gap-3">
                            <button
                              onClick={() => setSelectedClient(client)}
                              className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                            >
                              <Eye size={16} /> View
                            </button>
                            <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                              <Edit size={16} /> Edit
                            </button>
                            <button className="text-red-600 hover:text-red-800 flex items-center gap-1">
                              <Trash2 size={16} /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Full profile view with Edit/Delete buttons
  const ClientDetails = ({ client, onBack }: { client: any; onBack: () => void }) => (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <button onClick={onBack} className="text-blue-600 hover:underline">← Back to Profiles</button>
            <div className="flex gap-3">
              <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                <Edit size={16} /> Edit
              </button>
              <button className="text-red-600 hover:text-red-800 flex items-center gap-1">
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Client Details</h2>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 space-y-3">
            {Object.entries(client).map(([key, value]) => (
              <p key={key} className="text-slate-700"><strong>{key}:</strong> {value}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );



  const CreateNewAccount = () => (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Create New Account</h2>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 max-w-4xl">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Client ID *</label>
                <input type="text" placeholder="e.g., C1001" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Account Type *</label>
                <select className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>Select account type</option>
                  <option>Savings</option>
                  <option>Checking</option>
                  <option>Business</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Account Status *</label>
                <select className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>Select status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Pending</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Opening Date *</label>
                <input type="date" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Initial Deposit *</label>
                <input type="text" placeholder="e.g., 5000" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Currency *</label>
                <input type="text" value="SGD" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg bg-slate-50" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Branch ID *</label>
                <input type="text" placeholder="e.g., BR001" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="col-span-2 flex gap-4 pt-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-lg font-medium transition">Create Account</button>
                <button onClick={() => setCurrentView('adminDashboard')} className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-8 py-2.5 rounded-lg font-medium transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ManageAccounts = () => (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Manage Accounts</h2>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 transition font-medium">
              <Plus size={20} />
              Add New Account
            </button>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                <input type="text" placeholder="Search accounts..." className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Account ID</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Client ID</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Client Name</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Account Type</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Account Status</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Opening Date</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Initial Deposit</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Currency</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Branch ID</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { accountId: '01352879', clientId: 'C1001', name: 'Sarah Tan', type: 'Savings', status: 'Active', openDate: '2024-01-15', deposit: '$5,000', currency: 'SGD', branchId: 'BR001' },
                    { accountId: '01352880', clientId: 'C1002', name: 'Jason Chua', type: 'Checking', status: 'Active', openDate: '2024-02-20', deposit: '$3,000', currency: 'SGD', branchId: 'BR002' },
                    { accountId: '01352881', clientId: 'C1003', name: 'Margo Diste', type: 'Business', status: 'Pending', openDate: '2024-03-10', deposit: '$10,000', currency: 'SGD', branchId: 'BR001' },
                    { accountId: '01352882', clientId: 'C1004', name: 'John Doe', type: 'Savings', status: 'Active', openDate: '2024-04-05', deposit: '$2,500', currency: 'SGD', branchId: 'BR003' },
                    { accountId: '01352883', clientId: 'C1005', name: 'Jane Smith', type: 'Checking', status: 'Inactive', openDate: '2024-05-12', deposit: '$4,000', currency: 'SGD', branchId: 'BR002' }
                  ].map((account) => (
                    <tr key={account.accountId} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-6 text-sm text-slate-700">{account.accountId}</td>
                      <td className="py-4 px-6 text-sm text-slate-700">{account.clientId}</td>
                      <td className="py-4 px-6 text-sm text-slate-900 font-medium">{account.name}</td>
                      <td className="py-4 px-6 text-sm text-slate-700">{account.type}</td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${account.status === 'Active' ? 'bg-green-100 text-green-700' :
                          account.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                          {account.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-700">{account.openDate}</td>
                      <td className="py-4 px-6 text-sm text-slate-700 font-medium">{account.deposit}</td>
                      <td className="py-4 px-6 text-sm text-slate-700">{account.currency}</td>
                      <td className="py-4 px-6 text-sm text-slate-700">{account.branchId}</td>
                      <td className="py-4 px-6">
                        <div className="flex gap-3">
                          <button className="text-blue-600 hover:text-blue-800 transition flex items-center gap-1">
                            <Edit size={16} />
                            <span className="text-sm">Edit</span>
                          </button>
                          <button className="text-red-600 hover:text-red-800 transition flex items-center gap-1">
                            <Trash2 size={16} />
                            <span className="text-sm">Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-slate-200 flex justify-between items-center">
              <button className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition">Previous</button>
              <span className="text-sm text-slate-600">Page 1 of 10</span>
              <button className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ViewTransactions = () => (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900">View Transactions</h2>
            <button className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-6 py-2.5 rounded-lg flex items-center gap-2 transition font-medium">
              <Download size={20} />
              Export
            </button>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                <input type="text" placeholder="Search by Transaction ID, Client..." className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">
                  <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Transaction ID</th>
                  <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Client ID</th>
                  <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Type</th>
                  <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Amount</th>
                  <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Date</th>
                  <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: '1001', clientId: '1234', type: 'Deposit', amount: '$500', date: '2025-10-01', status: 'Completed' },
                  { id: '1002', clientId: '5678', type: 'Withdrawal', amount: '$750', date: '2025-10-02', status: 'Pending' },
                  { id: '1003', clientId: '9101', type: 'Deposit', amount: '$200', date: '2025-10-03', status: 'Failed' }
                ].map((t) => (
                  <tr key={t.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-4 px-6 text-sm text-slate-900">{t.id}</td>
                    <td className="py-4 px-6 text-sm text-slate-700">{t.clientId}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${t.type === 'Deposit' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>{t.type}</span>
                    </td>
                    <td className="py-4 px-6 text-sm font-semibold text-slate-900">{t.amount}</td>
                    <td className="py-4 px-6 text-sm text-slate-700">{t.date}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${t.status === 'Completed' ? 'bg-green-100 text-green-700' : t.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{t.status}</span>
                    </td>
                    <td className="py-4 px-6">
                      <button className="text-blue-600 hover:text-blue-800 transition flex items-center gap-1 text-sm">
                        <Eye size={16} />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-4 border-t border-slate-200 flex justify-between items-center">
              <button className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition">Previous</button>
              <span className="text-sm text-slate-600">Page 1 of 10</span>
              <button className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const SettingsPage = () => (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Settings</h2>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 max-w-2xl">
            <div className="space-y-6">
              <div className="pb-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Account Information</h3>
                <p className="text-sm text-slate-600">Role: <span className="capitalize font-medium text-slate-900">{userRole}</span></p>
              </div>
              <div className="pb-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Preferences</h3>
                <p className="text-sm text-slate-600">Manage your application preferences</p>
              </div>
              <div className="pt-2">
                <button onClick={() => setCurrentView('login')} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-medium transition">
                  <LogOut size={20} />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderView = () => {
    switch (currentView) {
      case 'login': return <LoginPage onLogin={(role) => { setUserRole(role); setCurrentView(role === "admin" ? "adminDashboard" : "agentDashboard"); }} />;
      case 'settings': return <SettingsPage />;
      case 'adminDashboard': return <AdminDashboard />;
      case 'agentDashboard': return <AgentDashboard />;
      case 'createClient': return <CreateNewAccount />;
      case 'createClientProfile': return <CreateClientProfile />;
      case 'manageProfiles': return <ManageProfiles />;
      case 'manageAccounts': return <ManageAccounts />;
      case 'viewTransactions': return <ViewTransactions />;
      default: return <LoginPage />;
    }
  };

  return (
    <div className="w-full h-screen overflow-hidden">
      {renderView()}
    </div>
  );
};

export default CRMPrototypes;
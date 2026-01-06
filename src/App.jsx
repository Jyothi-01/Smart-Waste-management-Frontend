import React, { useState } from 'react';
import { MapPin, Trash2, Users, Truck, BarChart3, Bell, Settings, LogOut, Menu, X, Phone, Mail, MessageSquare, User, Home, Package, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
const App = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const [userRole, setUserRole] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Login Page
  const LoginPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Smart Waste</h1>
          <p className="text-gray-500 mt-2">Management System</p>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Email</label>
            <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Enter your email" />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Password</label>
            <input type="password" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Enter your password" />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Login As</label>
            <select 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              onChange={(e) => setUserRole(e.target.value)}
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="driver">Driver</option>
              <option value="user">User</option>
            </select>
          </div>
          <button 
            onClick={() => userRole && setCurrentPage('dashboard')} 
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-teal-600 transition"
          >
            Login
          </button>
        </div>
        <p className="text-center mt-6 text-gray-600">
          Don't have an account? <button onClick={() => setCurrentPage('register')} className="text-emerald-600 font-semibold hover:underline">Register</button>
        </p>
      </div>
    </div>
  );

  // Register Page
  const RegisterPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
          <p className="text-gray-500 mt-2">Join Smart Waste Management</p>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Full Name</label>
            <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Enter your name" />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Email</label>
            <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Enter your email" />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Phone</label>
            <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Enter your phone" />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Password</label>
            <input type="password" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Create password" />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Register As</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <option value="">Select Role</option>
              <option value="user">User</option>
              <option value="driver">Driver</option>
            </select>
          </div>
          <button 
            onClick={() => setCurrentPage('login')} 
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-teal-600 transition"
          >
            Register
          </button>
        </div>
        <p className="text-center mt-6 text-gray-600">
          Already have an account? <button onClick={() => setCurrentPage('login')} className="text-emerald-600 font-semibold hover:underline">Login</button>
        </p>
      </div>
    </div>
  );

  // Sidebar Component
  const Sidebar = ({ role }) => {
    const menuItems = {
      admin: [
        { icon: Home, label: 'Dashboard', page: 'dashboard' },
        { icon: Users, label: 'Users', page: 'users' },
        { icon: Truck, label: 'Drivers', page: 'drivers' },
        { icon: MapPin, label: 'Map View', page: 'map' },
        { icon: BarChart3, label: 'Analytics', page: 'analytics' },
        { icon: MessageSquare, label: 'Help Desk', page: 'helpdesk' },
        { icon: User, label: 'Profile', page: 'profile' },
      ],
      manager: [
        { icon: Home, label: 'Dashboard', page: 'dashboard' },
        { icon: Truck, label: 'Drivers', page: 'drivers' },
        { icon: MapPin, label: 'Map View', page: 'map' },
        { icon: Package, label: 'Collections', page: 'collections' },
        { icon: MessageSquare, label: 'Help Desk', page: 'helpdesk' },
        { icon: User, label: 'Profile', page: 'profile' },
      ],
      driver: [
        { icon: Home, label: 'Dashboard', page: 'dashboard' },
        { icon: MapPin, label: 'Route Map', page: 'map' },
        { icon: Package, label: 'Collections', page: 'collections' },
        { icon: MessageSquare, label: 'Help Desk', page: 'helpdesk' },
        { icon: User, label: 'Profile', page: 'profile' },
      ],
      user: [
        { icon: Home, label: 'Dashboard', page: 'dashboard' },
        { icon: Trash2, label: 'My Bins', page: 'bins' },
        { icon: Clock, label: 'Schedule', page: 'schedule' },
        { icon: MessageSquare, label: 'Help Desk', page: 'helpdesk' },
        { icon: User, label: 'Profile', page: 'profile' },
      ],
    };

    return (
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-emerald-700 to-teal-700 text-white transition-all duration-300 fixed h-screen z-50`}>
        <div className="p-4 flex items-center justify-between">
          {sidebarOpen && <h2 className="text-xl font-bold">Smart Waste</h2>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-emerald-600 rounded">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav className="mt-8">
          {menuItems[role]?.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(item.page)}
              className="w-full flex items-center px-4 py-3 hover:bg-emerald-600 transition"
            >
              <item.icon size={20} />
              {sidebarOpen && <span className="ml-4">{item.label}</span>}
            </button>
          ))}
          <button onClick={() => setCurrentPage('login')} className="w-full flex items-center px-4 py-3 hover:bg-red-600 transition mt-8">
            <LogOut size={20} />
            {sidebarOpen && <span className="ml-4">Logout</span>}
          </button>
        </nav>
      </div>
    );
  };

  // Header Component
  const Header = () => (
    <div className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">Welcome, {userRole.charAt(0).toUpperCase() + userRole.slice(1)}</h1>
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-full relative">
          <Bell size={24} className="text-gray-600" />
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full">
          <Settings size={24} className="text-gray-600" />
        </button>
      </div>
    </div>
  );

  // Footer Component
  const Footer = () => (
    <footer className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Smart Waste Management</h3>
            <p className="text-emerald-100">Making cities cleaner and greener through smart technology.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-emerald-100">
              <li><button className="hover:text-white">About Us</button></li>
              <li><button className="hover:text-white">Services</button></li>
              <li><button className="hover:text-white">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <p className="text-emerald-100 flex items-center gap-2"><Phone size={16} /> +1 234 567 8900</p>
            <p className="text-emerald-100 flex items-center gap-2 mt-2"><Mail size={16} /> support@smartwaste.com</p>
          </div>
        </div>
        <div className="border-t border-emerald-600 mt-8 pt-4 text-center text-emerald-100">
          <p>&copy; 2024 Smart Waste Management. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  // Dashboard Content
  const DashboardContent = () => {
    const stats = {
      admin: [
        { icon: Users, label: 'Total Users', value: '1,234', color: 'from-blue-500 to-blue-600' },
        { icon: Truck, label: 'Active Drivers', value: '45', color: 'from-emerald-500 to-emerald-600' },
        { icon: Trash2, label: 'Bins Monitored', value: '567', color: 'from-purple-500 to-purple-600' },
        { icon: CheckCircle, label: 'Collections Today', value: '89', color: 'from-teal-500 to-teal-600' },
      ],
      manager: [
        { icon: Truck, label: 'Drivers on Duty', value: '12', color: 'from-emerald-500 to-emerald-600' },
        { icon: Package, label: 'Pending Collections', value: '34', color: 'from-orange-500 to-orange-600' },
        { icon: CheckCircle, label: 'Completed Today', value: '56', color: 'from-teal-500 to-teal-600' },
        { icon: AlertCircle, label: 'Alerts', value: '8', color: 'from-red-500 to-red-600' },
      ],
      driver: [
        { icon: MapPin, label: "Today's Route", value: '8 stops', color: 'from-blue-500 to-blue-600' },
        { icon: CheckCircle, label: 'Completed', value: '5', color: 'from-emerald-500 to-emerald-600' },
        { icon: Clock, label: 'Pending', value: '3', color: 'from-orange-500 to-orange-600' },
        { icon: Trash2, label: 'Total Collected', value: '240kg', color: 'from-purple-500 to-purple-600' },
      ],
      user: [
        { icon: Trash2, label: 'My Bins', value: '2', color: 'from-emerald-500 to-emerald-600' },
        { icon: CheckCircle, label: 'Last Collection', value: '2 days ago', color: 'from-teal-500 to-teal-600' },
        { icon: Clock, label: 'Next Collection', value: 'Tomorrow', color: 'from-blue-500 to-blue-600' },
        { icon: BarChart3, label: 'This Month', value: '45kg', color: 'from-purple-500 to-purple-600' },
      ],
    };

    return (
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats[userRole]?.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
              <div className={`bg-gradient-to-r ${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <stat.icon className="text-white" size={24} />
              </div>
              <h3 className="text-gray-500 text-sm">{stat.label}</h3>
              <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                      <Trash2 className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">Bin Collection Completed</p>
                      <p className="text-sm text-gray-500">Zone A, Sector {item}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-400">{item}h ago</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:shadow-md transition text-center">
                <MapPin className="mx-auto text-blue-600 mb-2" size={28} />
                <p className="font-semibold text-gray-800">View Map</p>
              </button>
              <button className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl hover:shadow-md transition text-center">
                <Package className="mx-auto text-emerald-600 mb-2" size={28} />
                <p className="font-semibold text-gray-800">Collections</p>
              </button>
              <button className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:shadow-md transition text-center">
                <BarChart3 className="mx-auto text-purple-600 mb-2" size={28} />
                <p className="font-semibold text-gray-800">Reports</p>
              </button>
              <button className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl hover:shadow-md transition text-center">
                <MessageSquare className="mx-auto text-orange-600 mb-2" size={28} />
                <p className="font-semibold text-gray-800">Help Desk</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Map View
 const MapView = () => {
  const [markers] = useState([
    { id: 1, position: { lat: 17.6869, lng: 83.2185 }, type: 'full', label: 'Full Bin' },
    { id: 2, position: { lat: 17.7231, lng: 83.3122 }, type: 'truck', label: 'Truck 1' },
    { id: 3, position: { lat: 17.6599, lng: 83.2714 }, type: 'collection', label: 'Collection Point' },
  ]);

  const center = { lat: 17.6869, lng: 83.2185 }; // Visakhapatnam coordinates

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Live Map View - Real-time Tracking</h2>
      
      <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
        <div className="h-96 rounded-lg overflow-hidden">
          <Map
            defaultCenter={center}
            defaultZoom={12}
            mapId="smart-waste-map"
          >
            {markers.map((marker) => (
              <Marker
                key={marker.id}
                position={marker.position}
                title={marker.label}
              />
            ))}
          </Map>
        </div>
      </APIProvider>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="text-center p-4 bg-red-50 rounded-lg hover:shadow-md transition">
          <div className="w-4 h-4 bg-red-500 rounded-full mx-auto mb-2"></div>
          <p className="text-sm font-semibold text-gray-800">Full Bins</p>
          <p className="text-2xl font-bold text-red-600 mt-1">23</p>
        </div>
        <div className="text-center p-4 bg-emerald-50 rounded-lg hover:shadow-md transition">
          <div className="w-4 h-4 bg-emerald-500 rounded-full mx-auto mb-2"></div>
          <p className="text-sm font-semibold text-gray-800">Active Trucks</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">12</p>
        </div>
        <div className="text-center p-4 bg-blue-50 rounded-lg hover:shadow-md transition">
          <div className="w-4 h-4 bg-blue-500 rounded-full mx-auto mb-2"></div>
          <p className="text-sm font-semibold text-gray-800">Collection Points</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">156</p>
        </div>
        <div className="text-center p-4 bg-orange-50 rounded-lg hover:shadow-md transition">
          <div className="w-4 h-4 bg-orange-500 rounded-full mx-auto mb-2"></div>
          <p className="text-sm font-semibold text-gray-800">In Progress</p>
          <p className="text-2xl font-bold text-orange-600 mt-1">34</p>
        </div>
        <div className="text-center p-4 bg-purple-50 rounded-lg hover:shadow-md transition">
          <div className="w-4 h-4 bg-purple-500 rounded-full mx-auto mb-2"></div>
          <p className="text-sm font-semibold text-gray-800">Completed</p>
          <p className="text-2xl font-bold text-purple-600 mt-1">89</p>
        </div>
      </div>
    </div>
  );
};

  // Help Desk
  const HelpDesk = () => (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Help Desk & Support</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <button className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:shadow-lg transition">
          <Phone className="mx-auto text-blue-600 mb-3" size={32} />
          <h3 className="font-semibold mb-2 text-gray-800">Call Us</h3>
          <p className="text-sm text-gray-600">+1 234 567 8900</p>
          <p className="text-xs text-gray-500 mt-1">Available 24/7</p>
        </button>
        <button className="text-center p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl hover:shadow-lg transition">
          <Mail className="mx-auto text-emerald-600 mb-3" size={32} />
          <h3 className="font-semibold mb-2 text-gray-800">Email Us</h3>
          <p className="text-sm text-gray-600">support@smartwaste.com</p>
          <p className="text-xs text-gray-500 mt-1">Response within 2 hours</p>
        </button>
        <button className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:shadow-lg transition">
          <MessageSquare className="mx-auto text-purple-600 mb-3" size={32} />
          <h3 className="font-semibold mb-2 text-gray-800">Live Chat</h3>
          <p className="text-sm text-gray-600">Chat with support</p>
          <p className="text-xs text-gray-500 mt-1">Instant assistance</p>
        </button>
      </div>
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
        <h3 className="font-semibold mb-4 text-gray-800">Submit a Support Ticket</h3>
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Subject" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
          />
          <textarea 
            placeholder="Describe your issue in detail..." 
            rows="4" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          ></textarea>
          <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
            <option>Select Priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
          <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 rounded-lg hover:from-emerald-600 hover:to-teal-600 transition font-semibold">
            Submit Ticket
          </button>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border-2 border-gray-200 rounded-lg p-4">
          <h4 className="font-semibold text-gray-800 mb-2">Recent Tickets</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Bin not collected</span>
              <span className="text-emerald-600 font-semibold">Resolved</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">App login issue</span>
              <span className="text-orange-600 font-semibold">In Progress</span>
            </div>
          </div>
        </div>
        <div className="bg-white border-2 border-gray-200 rounded-lg p-4">
          <h4 className="font-semibold text-gray-800 mb-2">FAQs</h4>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• How to schedule a pickup?</p>
            <p>• What items can be recycled?</p>
            <p>• How to track my collection?</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Profile Page
  const ProfilePage = () => (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex flex-col md:flex-row items-center gap-6 mb-8 pb-6 border-b">
        <div className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
          <User className="text-white" size={48} />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-800">John Doe</h2>
          <p className="text-gray-500 text-lg">{userRole.charAt(0).toUpperCase() + userRole.slice(1)}</p>
          <p className="text-sm text-emerald-600 mt-1">Member since January 2024</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 mb-2 font-semibold">Full Name</label>
          <input 
            type="text" 
            defaultValue="John Doe" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2 font-semibold">Email</label>
          <input 
            type="email" 
            defaultValue="john@example.com" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2 font-semibold">Phone</label>
          <input 
            type="tel" 
            defaultValue="+1 234 567 8900" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2 font-semibold">Address</label>
          <input 
            type="text" 
            defaultValue="123 Main St, City" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2 font-semibold">City</label>
          <input 
            type="text" 
            defaultValue="New York" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2 font-semibold">Zip Code</label>
          <input 
            type="text" 
            defaultValue="10001" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
          />
        </div>
      </div>
      <div className="mt-6 flex gap-4">
        <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-3 rounded-lg hover:from-emerald-600 hover:to-teal-600 transition font-semibold">
          Update Profile
        </button>
        <button className="bg-gray-200 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-300 transition font-semibold">
          Cancel
        </button>
      </div>
      <div className="mt-8 pt-6 border-t">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Account Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-600">Total Collections</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">156</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-600">Recycled Weight</p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">1.2t</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-600">CO₂ Saved</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">450kg</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Users Management (Admin)
  const UsersPage = () => (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Users Management</h2>
        <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-lg hover:from-emerald-600 hover:to-teal-600 transition">
          Add New User
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-800">User {i}</td>
                <td className="px-6 py-4 text-sm text-gray-600">user{i}@email.com</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                    Customer
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">
                    Active
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                  <button className="text-red-600 hover:text-red-800">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Drivers Management
  const DriversPage = () => (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Drivers Management</h2>
        <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-lg hover:from-emerald-600 hover:to-teal-600 transition">
          Add New Driver
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                <Truck className="text-white" size={28} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Driver {i}</h3>
                <p className="text-sm text-gray-500">ID: DRV00{i}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">
                  On Duty
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Collections:</span>
                <span className="font-semibold text-gray-800">{8 + i} today</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Vehicle:</span>
                <span className="font-semibold text-gray-800">TR-{1000 + i}</span>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition text-sm font-semibold">
                Track
              </button>
              <button className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition text-sm font-semibold">
                Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Collections Page
  const CollectionsPage = () => (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Collection Schedule</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-gray-700 mb-4">Pending Collections</h3>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-gray-800">Zone {i}, Sector A</p>
                    <p className="text-sm text-gray-600 mt-1">123 Main Street</p>
                    <p className="text-xs text-gray-500 mt-1">Scheduled: Today, {9 + i}:00 AM</p>
                  </div>
                  <button className="bg-orange-500 text-white px-3 py-1 rounded text-sm hover:bg-orange-600 transition">
                    Start
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-gray-700 mb-4">Completed Today</h3>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-gray-800">Zone {i}, Sector B</p>
                    <p className="text-sm text-gray-600 mt-1">456 Oak Avenue</p>
                    <p className="text-xs text-gray-500 mt-1">Completed: {8 + i}:30 AM</p>
                  </div>
                  <CheckCircle className="text-emerald-500" size={24} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Bins Page (User)
  const BinsPage = () => (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">My Waste Bins</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { type: 'General Waste', color: 'gray', level: 75 },
          { type: 'Recyclables', color: 'emerald', level: 45 },
        ].map((bin, i) => (
          <div key={i} className={`bg-gradient-to-br from-${bin.color}-50 to-${bin.color}-100 rounded-xl p-6`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{bin.type}</h3>
                <p className="text-sm text-gray-600">Bin ID: BIN-00{i + 1}</p>
              </div>
              <Trash2 className={`text-${bin.color}-600`} size={32} />
            </div>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Fill Level</span>
                <span className="font-bold text-gray-800">{bin.level}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`bg-gradient-to-r from-${bin.color}-500 to-${bin.color}-600 h-3 rounded-full transition-all`}
                  style={{ width: `${bin.level}%` }}
                ></div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Last Collection:</span>
                <span className="font-semibold">2 days ago</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Next Collection:</span>
                <span className="font-semibold text-emerald-600">Tomorrow</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-white text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition font-semibold">
              Request Pickup
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  // Schedule Page
  const SchedulePage = () => (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Collection Schedule</h2>
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
          <div key={i} className={`p-4 rounded-lg text-center ${i === 2 ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white' : 'bg-gray-50'}`}>
            <p className="text-sm font-semibold mb-2">{day}</p>
            <p className="text-2xl font-bold">{18 + i}</p>
            {i === 2 && (
              <div className="mt-3">
                <Trash2 size={20} className="mx-auto" />
                <p className="text-xs mt-1">Collection</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
        <h3 className="font-bold text-gray-800 mb-4">Upcoming Collections</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-4 bg-white p-4 rounded-lg">
            <Clock className="text-blue-600" size={24} />
            <div className="flex-1">
              <p className="font-semibold text-gray-800">General Waste</p>
              <p className="text-sm text-gray-600">Tomorrow, 8:00 AM</p>
            </div>
            <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm">Reschedule</button>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 rounded-lg">
            <Clock className="text-emerald-600" size={24} />
            <div className="flex-1">
              <p className="font-semibold text-gray-800">Recyclables</p>
              <p className="text-sm text-gray-600">Friday, 8:00 AM</p>
            </div>
            <button className="text-emerald-600 hover:text-emerald-800 font-semibold text-sm">Reschedule</button>
          </div>
        </div>
      </div>
    </div>
  );

  // Analytics Page
  const AnalyticsPage = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Analytics & Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center">
            <BarChart3 className="mx-auto text-blue-600 mb-2" size={28} />
            <p className="text-sm text-gray-600">Total Waste</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">12.5t</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-lg text-center">
            <BarChart3 className="mx-auto text-emerald-600 mb-2" size={28} />
            <p className="text-sm text-gray-600">Recycled</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">7.8t</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg text-center">
            <BarChart3 className="mx-auto text-purple-600 mb-2" size={28} />
            <p className="text-sm text-gray-600">Efficiency</p>
            <p className="text-2xl font-bold text-purple-600 mt-1">92%</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg text-center">
            <BarChart3 className="mx-auto text-orange-600 mb-2" size={28} />
            <p className="text-sm text-gray-600">Collections</p>
            <p className="text-2xl font-bold text-orange-600 mt-1">1,234</p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center">
            <BarChart3 size={48} className="text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Chart visualization area</p>
            <p className="text-sm text-gray-500 mt-2">Monthly waste collection trends</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Main Layout
  const MainLayout = () => (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role={userRole} />
      <div className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
        <Header />
        <div className="p-6">
          {currentPage === 'dashboard' && <DashboardContent />}
          {currentPage === 'map' && <MapView />}
          {currentPage === 'helpdesk' && <HelpDesk />}
          {currentPage === 'profile' && <ProfilePage />}
          {currentPage === 'users' && <UsersPage />}
          {currentPage === 'drivers' && <DriversPage />}
          {currentPage === 'collections' && <CollectionsPage />}
          {currentPage === 'bins' && <BinsPage />}
          {currentPage === 'schedule' && <SchedulePage />}
          {currentPage === 'analytics' && <AnalyticsPage />}
        </div>
        <Footer />
      </div>
    </div>
  );

  return (
    <div>
      {currentPage === 'login' && <LoginPage />}
      {currentPage === 'register' && <RegisterPage />}
      {currentPage !== 'login' && currentPage !== 'register' && <MainLayout />}
    </div>
  );
};

export default App;
 
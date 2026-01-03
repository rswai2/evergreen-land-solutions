
import React, { useState } from 'react';

interface AdminAuthModalProps {
  onClose: () => void;
  onLogin: (email: string, pass: string) => void;
  onSignup: (email: string, pass: string) => void;
}

const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ onClose, onLogin, onSignup }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (isLogin) {
      onLogin(email, password);
    } else {
      onSignup(email, password);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
        <div className="flex border-b mb-4">
          <button
            className={`flex-1 py-2 text-center font-bold ${isLogin ? 'text-action-orange border-b-2 border-action-orange' : 'text-slate-400'}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`flex-1 py-2 text-center font-bold ${!isLogin ? 'text-action-orange border-b-2 border-action-orange' : 'text-slate-400'}`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>
        <h2 className="text-2xl font-bold mb-4 text-center">{isLogin ? 'Admin Login' : 'Admin Sign Up'}</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />
        <div className="flex justify-end space-x-4">
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700">Cancel</button>
          <button onClick={handleSubmit} className="bg-action-orange text-white px-6 py-2 rounded-sm font-bold hover-action-orange">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminAuthModal;

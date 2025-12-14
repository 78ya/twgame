'use client';

import { useState } from 'react';

interface AccountBindingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccountBindingModal({ isOpen, onClose }: AccountBindingModalProps) {
  const [step, setStep] = useState<'login' | 'bind'>('login');
  const [minecraftId, setMinecraftId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里应该是实际的API调用
    alert('账号绑定功能开发中...');
    onClose();
  };

  const handleSendCode = () => {
    // 发送验证码的逻辑
    alert('验证码已发送到您的邮箱');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {step === 'login' ? '账号绑定' : '验证身份'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {step === 'login' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Minecraft 用户名
                </label>
                <input
                  type="text"
                  value={minecraftId}
                  onChange={(e) => setMinecraftId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="输入您的Minecraft ID"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  邮箱地址
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="用于账号验证的邮箱"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  密码
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="设置账号密码"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors"
              >
                下一步
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400">
                我们已向您的邮箱 <strong>{email}</strong> 发送了验证码
              </p>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  验证码
                </label>
                <input
                  type="text"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="输入6位验证码"
                  maxLength={6}
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleSendCode}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-md transition-colors"
                >
                  重新发送
                </button>
                <button
                  onClick={() => {
                    // 验证逻辑
                    alert('账号绑定成功！');
                    onClose();
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors"
                >
                  确认绑定
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 text-xs text-gray-500 dark:text-gray-400">
            <p>
              绑定账号后，您可以享受更多功能，包括个人资料管理、游戏统计查看、社区互动等。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

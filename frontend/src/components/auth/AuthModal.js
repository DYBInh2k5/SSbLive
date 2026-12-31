'use client';

import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { FiX, FiMail, FiLock, FiUser } from 'react-icons/fi';
import Logo from '../common/Logo';
import { loginUser, registerUser } from '../../store/slices/authSlice';
import { useFormValidation } from '../../hooks/useFormValidation';
import InputField from '../common/InputField';
import { AUTH_MODES, FORM_FIELDS, VALIDATION_RULES } from '../../constants/auth';

const AuthModal = ({ mode, onClose, onSwitchMode }) => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form configuration based on mode
  const initialFormState = useMemo(() => ({
    [FORM_FIELDS.EMAIL]: '',
    [FORM_FIELDS.PASSWORD]: '',
    ...(mode === AUTH_MODES.REGISTER && {
      [FORM_FIELDS.FIRST_NAME]: '',
      [FORM_FIELDS.LAST_NAME]: '',
      [FORM_FIELDS.USERNAME]: '',
      [FORM_FIELDS.CONFIRM_PASSWORD]: ''
    })
  }), [mode]);

  // Get validation rules based on mode
  const activeValidationRules = useMemo(() => {
    if (mode === AUTH_MODES.LOGIN) {
      return {
        [FORM_FIELDS.EMAIL]: VALIDATION_RULES.email,
        [FORM_FIELDS.PASSWORD]: VALIDATION_RULES.password
      };
    }
    return VALIDATION_RULES;
  }, [mode]);

  const {
    formData,
    errors,
    touched,
    handleInputChange,
    handleBlur,
    validateForm,
    setFieldError
  } = useFormValidation(initialFormState, activeValidationRules);

  // Memoized form configuration
  const formConfig = useMemo(() => {
    const baseFields = [
      {
        name: FORM_FIELDS.EMAIL,
        label: 'Email',
        type: 'email',
        placeholder: 'Nhập email',
        icon: FiMail,
        required: true
      },
      {
        name: FORM_FIELDS.PASSWORD,
        label: 'Mật khẩu',
        placeholder: 'Nhập mật khẩu',
        icon: FiLock,
        showPasswordToggle: true,
        required: true
      }
    ];

    if (mode === AUTH_MODES.REGISTER) {
      return [
        {
          name: FORM_FIELDS.FIRST_NAME,
          label: 'Họ',
          placeholder: 'Nhập họ',
          required: true,
          className: 'col-span-1'
        },
        {
          name: FORM_FIELDS.LAST_NAME,
          label: 'Tên',
          placeholder: 'Nhập tên',
          required: true,
          className: 'col-span-1'
        },
        {
          name: FORM_FIELDS.USERNAME,
          label: 'Tên người dùng',
          placeholder: 'Nhập tên người dùng',
          icon: FiUser,
          required: true,
          className: 'col-span-2'
        },
        ...baseFields,
        {
          name: FORM_FIELDS.CONFIRM_PASSWORD,
          label: 'Xác nhận mật khẩu',
          placeholder: 'Nhập lại mật khẩu',
          icon: FiLock,
          showPasswordToggle: true,
          required: true
        }
      ];
    }

    return baseFields;
  }, [mode]);

  const handlePasswordToggle = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      if (mode === AUTH_MODES.LOGIN) {
        await dispatch(loginUser({
          email: formData[FORM_FIELDS.EMAIL],
          password: formData[FORM_FIELDS.PASSWORD]
        })).unwrap();
      } else {
        await dispatch(registerUser({
          email: formData[FORM_FIELDS.EMAIL],
          password: formData[FORM_FIELDS.PASSWORD],
          firstName: formData[FORM_FIELDS.FIRST_NAME],
          lastName: formData[FORM_FIELDS.LAST_NAME],
          username: formData[FORM_FIELDS.USERNAME]
        })).unwrap();
      }
      onClose();
    } catch (error) {
      console.error('Auth error:', error);
      // Handle specific error cases
      if (error.message?.includes('email')) {
        setFieldError(FORM_FIELDS.EMAIL, error.message);
      } else if (error.message?.includes('username')) {
        setFieldError(FORM_FIELDS.USERNAME, error.message);
      }
    } finally {
      setLoading(false);
    }
  }, [mode, formData, validateForm, dispatch, onClose, setFieldError]);

  const modalContent = useMemo(() => ({
    title: mode === AUTH_MODES.LOGIN ? 'Đăng nhập' : 'Đăng ký',
    subtitle: mode === AUTH_MODES.LOGIN 
      ? 'Chào mừng bạn quay lại SSbLive!' 
      : 'Tạo tài khoản mới để bắt đầu',
    submitText: mode === AUTH_MODES.LOGIN ? 'Đăng nhập' : 'Đăng ký',
    switchText: mode === AUTH_MODES.LOGIN ? 'Chưa có tài khoản?' : 'Đã có tài khoản?',
    switchButtonText: mode === AUTH_MODES.LOGIN ? 'Đăng ký ngay' : 'Đăng nhập'
  }), [mode]);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
        />
        
        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Đóng modal"
          >
            <FiX className="w-6 h-6" />
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <Logo size="lg" showWordmark={false} className="animate-float" />
            </div>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Logo size="md" showWordmark={false} className="scale-[0.55] origin-left -mr-5" aria-hidden="true" />
              <span className="text-xl font-bold text-gradient-primary">SSbLive</span>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse-soft"
                    style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }} aria-hidden="true" />
            </div>
            <p className="text-xs text-gray-400 tracking-wide mb-4">Kết nối &amp; chia sẻ không giới hạn</p>
            <h2 className="text-2xl font-bold text-gray-900">
              {modalContent.title}
            </h2>
            <p className="text-gray-600 mt-2">
              {modalContent.subtitle}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className={mode === AUTH_MODES.REGISTER ? "grid grid-cols-2 gap-4" : "space-y-6"}>
              {formConfig.map((field) => (
                <InputField
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name] || ''}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder={field.placeholder}
                  icon={field.icon}
                  error={errors[field.name]}
                  touched={touched[field.name]}
                  showPasswordToggle={field.showPasswordToggle}
                  showPassword={showPassword}
                  onTogglePassword={handlePasswordToggle}
                  required={field.required}
                  className={field.className}
                />
              ))}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary-glow py-4 text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="loading-spinner w-5 h-5 border-2" aria-hidden="true"></div>
                  <span>Đang xử lý...</span>
                </div>
              ) : (
                modalContent.submitText
              )}
            </button>
          </form>

          {/* Switch Mode */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              {modalContent.switchText}
              <button
                type="button"
                onClick={() => onSwitchMode(mode === AUTH_MODES.LOGIN ? AUTH_MODES.REGISTER : AUTH_MODES.LOGIN)}
                className="ml-2 text-pink-500 font-semibold hover:text-pink-600 transition-colors"
              >
                {modalContent.switchButtonText}
              </button>
            </p>
          </div>

          {/* Forgot Password Link */}
          {mode === AUTH_MODES.LOGIN && (
            <div className="text-center mt-4">
              <button 
                type="button"
                className="text-sm text-pink-500 hover:text-pink-600 transition-colors"
                onClick={() => {
                  // TODO: Implement forgot password functionality
                  console.log('Forgot password clicked');
                }}
              >
                Quên mật khẩu?
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AuthModal;
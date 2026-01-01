// Authentication related constants

export const AUTH_MODES = {
  LOGIN: 'login',
  REGISTER: 'register'
};

export const FORM_FIELDS = {
  EMAIL: 'email',
  PASSWORD: 'password',
  FIRST_NAME: 'firstName',
  LAST_NAME: 'lastName',
  USERNAME: 'username',
  CONFIRM_PASSWORD: 'confirmPassword'
};

export const VALIDATION_RULES = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Email không hợp lệ'
  },
  password: {
    required: true,
    minLength: 6,
    message: 'Mật khẩu phải có ít nhất 6 ký tự'
  },
  firstName: {
    required: true,
    minLength: 2,
    message: 'Họ phải có ít nhất 2 ký tự'
  },
  lastName: {
    required: true,
    minLength: 2,
    message: 'Tên phải có ít nhất 2 ký tự'
  },
  username: {
    required: true,
    minLength: 3,
    maxLength: 20,
    pattern: /^[a-zA-Z0-9_]+$/,
    message: 'Tên người dùng chỉ được chứa chữ cái, số và dấu gạch dưới (3-20 ký tự)'
  },
  confirmPassword: {
    required: true,
    custom: (value, formData) => {
      if (value !== formData.password) {
        return 'Mật khẩu xác nhận không khớp';
      }
      return '';
    }
  }
};

export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Email hoặc mật khẩu không đúng',
  EMAIL_EXISTS: 'Email này đã được sử dụng',
  USERNAME_EXISTS: 'Tên người dùng này đã được sử dụng',
  WEAK_PASSWORD: 'Mật khẩu quá yếu',
  NETWORK_ERROR: 'Lỗi kết nối mạng',
  SERVER_ERROR: 'Lỗi máy chủ, vui lòng thử lại sau'
};
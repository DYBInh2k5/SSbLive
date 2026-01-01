import { useState, useCallback } from 'react';

/**
 * Custom hook for form validation and state management
 * @param {Object} initialState - Initial form state
 * @param {Object} validationRules - Validation rules for each field
 * @returns {Object} Form state and handlers
 */
export const useFormValidation = (initialState, validationRules = {}) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = useCallback((name, value) => {
    const rules = validationRules[name];
    if (!rules) return '';

    if (rules.required && !value.trim()) {
      return rules.message || `${name} là bắt buộc`;
    }

    if (rules.minLength && value.length < rules.minLength) {
      return rules.message || `${name} phải có ít nhất ${rules.minLength} ký tự`;
    }

    if (rules.maxLength && value.length > rules.maxLength) {
      return rules.message || `${name} không được vượt quá ${rules.maxLength} ký tự`;
    }

    if (rules.pattern && !rules.pattern.test(value)) {
      return rules.message || `${name} không hợp lệ`;
    }

    if (rules.custom && typeof rules.custom === 'function') {
      return rules.custom(value, formData);
    }

    return '';
  }, [validationRules, formData]);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  }, [validateField]);

  const validateForm = useCallback(() => {
    const newErrors = {};
    let isValid = true;

    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    return isValid;
  }, [formData, validateField]);

  const resetForm = useCallback(() => {
    setFormData(initialState);
    setErrors({});
    setTouched({});
  }, [initialState]);

  const setFieldError = useCallback((field, error) => {
    setErrors(prev => ({ ...prev, [field]: error }));
  }, []);

  const setFieldValue = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  return {
    formData,
    errors,
    touched,
    handleInputChange,
    handleBlur,
    validateForm,
    validateField,
    resetForm,
    setErrors,
    setFieldError,
    setFieldValue
  };
};

export default useFormValidation;
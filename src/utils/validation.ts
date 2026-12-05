export interface RsvpPayload {
  fullName: string;
  contact: string;
  attending: 'yes' | 'no';
  guestCount: number;
  side: 'groom' | 'bride' | 'both';
  dietaryNote: string;
  message: string;
}

export interface GuestbookPayload {
  author: string;
  relation: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const PHONE_REGEX = /^[0-9+\s().-]{8,16}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRsvp(input: RsvpPayload): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Vui lòng nhập họ và tên của bạn (ít nhất 2 ký tự).';
  }

  const trimmedContact = (input.contact || '').trim();
  if (!trimmedContact) {
    errors.contact = 'Vui lòng nhập số điện thoại hoặc email liên hệ.';
  } else if (!PHONE_REGEX.test(trimmedContact) && !EMAIL_REGEX.test(trimmedContact)) {
    errors.contact = 'Số điện thoại hoặc email chưa đúng định dạng.';
  }

  if (input.attending === 'yes') {
    if (!Number.isInteger(input.guestCount) || input.guestCount < 1 || input.guestCount > 10) {
      errors.guestCount = 'Số lượng khách tham dự phải từ 1 đến 10 người.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateGuestbook(input: GuestbookPayload): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.author || input.author.trim().length < 2) {
    errors.author = 'Vui lòng nhập tên của bạn.';
  }

  if (!input.message || input.message.trim().length < 4) {
    errors.message = 'Lời chúc cần có ít nhất 4 ký tự.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

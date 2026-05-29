/**
 * Email Validator Module
 * Proporciona validación robusta de direcciones de email
 */

function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    return false;
  }

  email = email.trim();

  if (email.length === 0) {
    return false;
  }

  if (/\s/.test(email)) {
    return false;
  }

  const atCount = (email.match(/@/g) || []).length;
  if (atCount !== 1) {
    return false;
  }

  const [localPart, domainPart] = email.split('@');

  if (!validateLocalPart(localPart)) {
    return false;
  }

  if (!validateDomain(domainPart)) {
    return false;
  }

  return true;
}

function validateLocalPart(localPart) {
  if (!localPart || localPart.length === 0) {
    return false;
  }

  if (localPart.length > 64) {
    return false;
  }

  if (localPart.startsWith('.') || localPart.endsWith('.')) {
    return false;
  }

  if (localPart.includes('..')) {
    return false;
  }

  const validLocalPartRegex = /^[a-zA-Z0-9._+-]+$/;
  if (!validLocalPartRegex.test(localPart)) {
    return false;
  }

  return true;
}

function validateDomain(domain) {
  if (!domain || domain.length === 0) {
    return false;
  }

  if (domain.length > 255) {
    return false;
  }

  if (!domain.includes('.')) {
    return false;
  }

  if (domain.startsWith('.') || domain.endsWith('.')) {
    return false;
  }

  if (domain.includes('..')) {
    return false;
  }

  const validDomainRegex = /^[a-zA-Z0-9.-]+$/;
  if (!validDomainRegex.test(domain)) {
    return false;
  }

  const labels = domain.split('.');
  for (const label of labels) {
    if (label.length === 0) {
      return false;
    }

    if (label.length > 63) {
      return false;
    }

    if (label.startsWith('-') || label.endsWith('-')) {
      return false;
    }

    if (!/^[a-zA-Z0-9-]+$/.test(label)) {
      return false;
    }
  }

  const tld = labels[labels.length - 1];
  if (tld.length < 2 || !/^[a-zA-Z]+$/.test(tld)) {
    return false;
  }

  return true;
}

module.exports = {
  validateEmail,
  validateLocalPart,
  validateDomain
};

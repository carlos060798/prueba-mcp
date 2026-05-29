/**
 * Módulo principal del proyecto prueba-mcp
 */

const { validateEmail, validateLocalPart, validateDomain } = require('./emailValidator');

module.exports = {
  validateEmail,
  validateLocalPart,
  validateDomain
};

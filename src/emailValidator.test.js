const { validateEmail, validateLocalPart, validateDomain } = require('./emailValidator');

describe('Email Validator', () => {
  describe('validateEmail - Casos válidos', () => {
    test('debe aceptar email simple válido', () => {
      expect(validateEmail('usuario@dominio.com')).toBe(true);
    });

    test('debe aceptar email con punto en la parte local', () => {
      expect(validateEmail('user.name@dominio.com')).toBe(true);
    });

    test('debe aceptar email con números', () => {
      expect(validateEmail('user123@dominio.com')).toBe(true);
    });

    test('debe aceptar email con números y puntos en la parte local', () => {
      expect(validateEmail('user.name.123@dominio.com')).toBe(true);
    });

    test('debe aceptar email con subdominio', () => {
      expect(validateEmail('usuario@mail.dominio.com')).toBe(true);
    });

    test('debe aceptar email con TLD de dos letras', () => {
      expect(validateEmail('usuario@dominio.co')).toBe(true);
    });

    test('debe aceptar email con TLD largo', () => {
      expect(validateEmail('usuario@dominio.co.uk')).toBe(true);
    });
  });

  describe('validateEmail - Casos inválidos', () => {
    test('debe rechazar email sin usuario (@dominio.com)', () => {
      expect(validateEmail('@dominio.com')).toBe(false);
    });

    test('debe rechazar email sin dominio (usuario@)', () => {
      expect(validateEmail('usuario@')).toBe(false);
    });

    test('debe rechazar email con múltiples @ (usuario@@dominio.com)', () => {
      expect(validateEmail('usuario@@dominio.com')).toBe(false);
    });

    test('debe rechazar email con dominio incompleto (usuario@.com)', () => {
      expect(validateEmail('usuario@.com')).toBe(false);
    });

    test('debe rechazar email sin TLD (usuario@dominio)', () => {
      expect(validateEmail('usuario@dominio')).toBe(false);
    });

    test('debe rechazar email con espacio en la dirección', () => {
      expect(validateEmail('usuario @dominio.com')).toBe(false);
    });

    test('debe rechazar email con espacio después del dominio', () => {
      expect(validateEmail('usuario@domain .com')).toBe(false);
    });

    test('debe rechazar email vacío', () => {
      expect(validateEmail('')).toBe(false);
    });

    test('debe rechazar null', () => {
      expect(validateEmail(null)).toBe(false);
    });

    test('debe rechazar sin @ (usuariodominio.com)', () => {
      expect(validateEmail('usuariodominio.com')).toBe(false);
    });

    test('debe rechazar TLD de una sola letra', () => {
      expect(validateEmail('usuario@dominio.c')).toBe(false);
    });
  });

  describe('validateLocalPart - Validación de parte local', () => {
    test('debe aceptar parte local simple', () => {
      expect(validateLocalPart('usuario')).toBe(true);
    });

    test('debe rechazar parte local vacía', () => {
      expect(validateLocalPart('')).toBe(false);
    });

    test('debe rechazar parte local que empieza con punto', () => {
      expect(validateLocalPart('.usuario')).toBe(false);
    });

    test('debe rechazar parte local con puntos consecutivos', () => {
      expect(validateLocalPart('usuario..name')).toBe(false);
    });
  });

  describe('validateDomain - Validación de dominio', () => {
    test('debe aceptar dominio simple', () => {
      expect(validateDomain('dominio.com')).toBe(true);
    });

    test('debe aceptar dominio con subdominio', () => {
      expect(validateDomain('mail.dominio.com')).toBe(true);
    });

    test('debe rechazar dominio vacío', () => {
      expect(validateDomain('')).toBe(false);
    });

    test('debe rechazar dominio sin punto', () => {
      expect(validateDomain('dominio')).toBe(false);
    });

    test('debe rechazar TLD de una sola letra', () => {
      expect(validateDomain('dominio.c')).toBe(false);
    });

    test('debe rechazar TLD con números', () => {
      expect(validateDomain('dominio.123')).toBe(false);
    });
  });
});

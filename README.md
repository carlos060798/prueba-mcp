# prueba-mcp

Proyecto de prueba para MCP con validación robusta de direcciones de email.

## Descripción

Validador de email que sigue estándares RFC 5322 simplificados, resolviendo el issue #1 donde la validación aceptaba formatos inválidos.

## Características

✅ Validación completa de direcciones de email  
✅ Manejo de casos válidos e inválidos  
✅ Tests unitarios exhaustivos  

## Uso

```javascript
const { validateEmail } = require('./src/emailValidator');

// Válido
validateEmail('usuario@dominio.com');        // true
validateEmail('user.name@mail.dominio.com'); // true

// Inválido
validateEmail('usuario@.com');       // false
validateEmail('@dominio.com');       // false
validateEmail('usuario@');           // false
validateEmail('usuario @dominio.com'); // false
```

## API

### validateEmail(email: string): boolean

Valida una dirección de email completa.

```javascript
validateEmail('user@example.com')     // true
validateEmail('invalid@.com')         // false
validateEmail('@example.com')         // false
validateEmail('user@domain')          // false
```

### validateLocalPart(localPart: string): boolean

Valida la parte local del email (antes del @).

### validateDomain(domain: string): boolean

Valida la parte del dominio del email (después del @).

## Criterios de Aceptación Implementados

- [x] Rechazar emails sin parte local (@dominio.com)
- [x] Rechazar emails sin dominio (usuario@)
- [x] Rechazar emails con múltiples @ (usuario@@dominio.com)
- [x] Rechazar emails con dominio incompleto (usuario@.com)
- [x] Rechazar emails sin TLD (usuario@dominio)
- [x] Rechazar emails con espacios en blanco
- [x] Aceptar emails válidos (usuario@dominio.com)
- [x] Aceptar emails con subdominio (usuario@mail.dominio.com)
- [x] Aceptar emails con números y puntos (user.name.123@dominio.com)

## Tests

```bash
npm test
```

## Estructura

```
prueba-mcp/
├── src/
│   ├── index.js
│   ├── emailValidator.js
│   └── emailValidator.test.js
├── package.json
└── README.md
```

## Issues Resueltos

- **#1**: Bug: la validación de email acepta formatos inválidos como usuario@.com
  - **Rama**: fix/email-validation
  - **Severidad**: Alta
  - **Estado**: RESUELTO

## Licencia

MIT

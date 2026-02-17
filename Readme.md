# Yalo QA Automation Engineer Challenge

![Playwright Logo](https://playwright.dev/img/playwright-logo.svg)  
**Automation Framework using Playwright + JavaScript**

## Objetivo del Desafío (del enunciado oficial)

El objetivo es evaluar la capacidad para diseñar e implementar una solución básica de automatización de pruebas, aplicando buenas prácticas de ingeniería y testing.

**Sitio bajo prueba**:

- URL: https://demo.nopcommerce.com/
- Descripción: Aplicación web pública de e-commerce usada comúnmente para práctica de automatización.

## Tecnologías usadas

- **Playwright** → Framework de automatización E2E (recomendado en el desafío).
- **JavaScript** (con `@playwright/test`) → Lenguaje preferido del desafío (JS/TS).
- **playwright-extra + puppeteer-extra-plugin-stealth** → Bypass de detección Cloudflare/Bot (cuando aplica en el demo site).
- **dotenv** → Manejo seguro de variables de entorno (.env).
- Buenas prácticas: **Page Object Model (POM)**, configuración centralizada, hooks de setup/teardown, credenciales no hardcodeadas.

## Instalación y configuración

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd playwright-testing

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# 4. Ejecutar tests
npm test
```

## Comandos para ejecución

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo interactivo (GUI)
npx playwright test --ui

# Ejecutar tests en modo debug
npx playwright test --debug

# Ejecutar tests con reporte HTML
npx playwright show-report
```

## Notas adicionales

- El registro de usuario se hizo manualmente como indica el desafío, pero se puede automatizar cambiando los valores de registration.specs.
- Stealth plugin incluido para manejar posibles bloqueos de Cloudflare en el demo site.
- Preparado para escalar: Fácil agregar nuevos Page Objects y tests (e.g., flujo de registro, checkout).

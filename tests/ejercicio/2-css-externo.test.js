const fs = require('fs');
const path = require('path');

describe('Ejercicio 2 - CSS Externo', () => {
  const htmlFilePath = path.join(__dirname, '../../src/ejercicio-2/css-externo.html');
  const cssFilePath = path.join(__dirname, '../../src/ejercicio-2/estilos.css');
  let html;
  let css;

  beforeAll(() => {
    if (fs.existsSync(htmlFilePath)) {
      html = fs.readFileSync(htmlFilePath, 'utf8');
    }
    if (fs.existsSync(cssFilePath)) {
      css = fs.readFileSync(cssFilePath, 'utf8');
    }
  });

  test('El archivo HTML existe', () => {
    expect(fs.existsSync(htmlFilePath)).toBe(true);
  });

  test('El archivo CSS existe', () => {
    expect(fs.existsSync(cssFilePath)).toBe(true);
  });

  test('El archivo HTML enlaza correctamente al CSS externo', () => {
    if (!html) return;
    expect(html).toMatch(/<link[^>]*rel=["']stylesheet["'][^>]*href=["']estilos\.css["'][^>]*>/);
  });

  test('El HTML contiene etiqueta header', () => {
    if (!html) return;
    expect(html).toMatch(/<header>/);
  });

  test('El HTML contiene etiqueta nav', () => {
    if (!html) return;
    expect(html).toMatch(/<nav>/);
  });

  test('El HTML contiene etiquetas de enlace (a)', () => {
    if (!html) return;
    expect(html).toMatch(/<a[^>]*href=["']#["'][^>]*>/);
  });

  test('El HTML contiene etiqueta main', () => {
    if (!html) return;
    expect(html).toMatch(/<main>/);
  });

  test('El HTML contiene etiquetas de párrafo (p)', () => {
    if (!html) return;
    expect(html).toMatch(/<p>/);
  });

  test('El HTML contiene etiqueta div', () => {
    if (!html) return;
    expect(html).toMatch(/<div>/);
  });

  test('El CSS contiene estilos para header', () => {
    if (!css) return;
    expect(css).toMatch(/header\s*\{[^}]*background-color:\s*#333[^}]*\}/);
  });

  test('El CSS contiene estilos para nav ul', () => {
    if (!css) return;
    expect(css).toMatch(/nav\s+ul\s*\{[^}]*list-style:\s*none[^}]*\}/);
  });

  test('El CSS contiene estilos para nav li', () => {
    if (!css) return;
    expect(css).toMatch(/nav\s+li\s*\{[^}]*display:\s*inline[^}]*\}/);
  });

  test('El CSS contiene estilos para enlaces (a)', () => {
    if (!css) return;
    expect(css).toMatch(/a\s*\{[^}]*color:\s*#007bff[^}]*\}/);
  });

  test('El CSS contiene estilos para main', () => {
    if (!css) return;
    expect(css).toMatch(/main\s*\{[^}]*margin:\s*20px[^}]*\}/);
  });

  test('El CSS contiene estilos para párrafos (p)', () => {
    if (!css) return;
    expect(css).toMatch(/p\s*\{[^}]*font-size:\s*16px[^}]*\}/);
  });

  test('El CSS contiene estilos para div', () => {
    if (!css) return;
    expect(css).toMatch(/div\s*\{[^}]*border:\s*2px\s+solid\s+#007bff[^}]*\}/);
  });

  test('El CSS contiene estilos hover para enlaces', () => {
    if (!css) return;
    expect(css).toMatch(/a:hover\s*\{[^}]*color:\s*#0056b3[^}]*\}/);
  });
});

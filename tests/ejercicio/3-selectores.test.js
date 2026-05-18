const fs = require('fs');
const path = require('path');

describe('Ejercicio 3 - Selectores CSS', () => {
  const htmlFilePath = path.join(__dirname, '../../src/ejercicio-3/selectores.html');
  const cssFilePath = path.join(__dirname, '../../src/ejercicio-3/selectores.css');
  let html;
  let css;

  beforeAll(() => {
    // Verificar que los archivos existen
    if (fs.existsSync(htmlFilePath)) {
      html = fs.readFileSync(htmlFilePath, 'utf8');
    }
    if (fs.existsSync(cssFilePath)) {
      css = fs.readFileSync(cssFilePath, 'utf8');
    }
  });

  // Tests de estructura de archivos
  test('El archivo HTML existe', () => {
    expect(fs.existsSync(htmlFilePath)).toBe(true);
  });

  test('El archivo CSS existe', () => {
    expect(fs.existsSync(cssFilePath)).toBe(true);
  });

  test('El archivo HTML enlaza correctamente al CSS', () => {
    if (!html) return;
    expect(html).toMatch(/<link[^>]*rel=["']stylesheet["'][^>]*href=["']selectores\.css["'][^>]*>/);
  });

  // Tests de estructura HTML
  test('El HTML contiene título h1 con "Selectores CSS"', () => {
    if (!html) return;
    expect(html).toMatch(/<h1[^>]*>Selectores CSS<\/h1>/);
  });

  test('El HTML contiene párrafo con clase "destacado"', () => {
    if (!html) return;
    expect(html).toMatch(/<p[^>]*class=["']destacado["'][^>]*>Párrafo con clase destacado<\/p>/);
  });

  test('El HTML contiene div con ID "contenedor"', () => {
    if (!html) return;
    expect(html).toMatch(/<div[^>]*id=["']contenedor["'][^>]*>/);
  });

  test('El HTML contiene párrafo dentro del contenedor', () => {
    if (!html) return;
    expect(html).toMatch(/<div[^>]*id=["']contenedor["'][^>]*>[\s\S]*<p[^>]*>Párrafo dentro de contenedor<\/p>[\s\S]*<\/div>/);
  });

  test('El HTML contiene lista ul con elementos li', () => {
    if (!html) return;
    expect(html).toMatch(/<ul>[\s\S]*<li>[\s\S]*<\/li>[\s\S]*<\/ul>/);
  });

  test('El HTML contiene al menos 3 elementos li', () => {
    if (!html) return;
    const liMatches = html.match(/<li>/g);
    expect(liMatches).toBeTruthy();
    expect(liMatches.length).toBeGreaterThanOrEqual(3);
  });

  test('El HTML contiene input de tipo texto', () => {
    if (!html) return;
    expect(html).toMatch(/<input[^>]*type=["']text["'][^>]*>/);
  });

  test('El HTML contiene párrafo normal adicional', () => {
    if (!html) return;
    expect(html).toMatch(/<p[^>]*>Párrafo normal<\/p>/);
  });

  // Tests de estilos CSS
  test('El CSS contiene estilos para h1 con color azul y tamaño 28px', () => {
    if (!css) return;
    expect(css).toMatch(/h1\s*\{[\s\S]*color:\s*blue[\s\S]*\}/);
    expect(css).toMatch(/h1\s*\{[\s\S]*font-size:\s*28px[\s\S]*\}/);
  });

  test('El CSS contiene estilos para la clase destacado con color rojo y bold', () => {
    if (!css) return;
    expect(css).toMatch(/\.destacado\s*\{[\s\S]*color:\s*red[\s\S]*\}/);
    expect(css).toMatch(/\.destacado\s*\{[\s\S]*font-weight:\s*bold[\s\S]*\}/);
  });

  test('El CSS contiene estilos para el ID contenedor con border y padding', () => {
    if (!css) return;
    expect(css).toMatch(/#contenedor\s*\{[\s\S]*border:\s*2px solid black[\s\S]*\}/);
    expect(css).toMatch(/#contenedor\s*\{[\s\S]*padding:\s*15px[\s\S]*\}/);
  });

  test('El CSS contiene selector descendente #contenedor p con color verde', () => {
    if (!css) return;
    expect(css).toMatch(/#contenedor\s+p\s*\{[\s\S]*color:\s*green[\s\S]*\}/);
  });

  test('El CSS contiene selector hijo directo ul > li con list-style square', () => {
    if (!css) return;
    expect(css).toMatch(/ul\s*>\s*li\s*\{[\s\S]*list-style-type:\s*square[\s\S]*\}/);
  });

  test('El CSS contiene selector de atributo [type="text"] con border y padding', () => {
    if (!css) return;
    expect(css).toMatch(/\[type=["']text["']\]\s*\{[\s\S]*border:\s*1px solid grey?[\s\S]*\}/);
    expect(css).toMatch(/\[type=["']text["']\]\s*\{[\s\S]*padding:\s*5px[\s\S]*\}/);
  });

  test('El CSS contiene pseudo-clase li:first-child con color morado', () => {
    if (!css) return;
    expect(css).toMatch(/li:first-child\s*\{[\s\S]*color:\s*purple[\s\S]*\}/);
  });

  // Tests adicionales de calidad
  test('El HTML tiene estructura DOCTYPE válida', () => {
    if (!html) return;
    expect(html).toMatch(/<!DOCTYPE html>/i);
  });

  test('El HTML tiene etiqueta html con atributo lang', () => {
    if (!html) return;
    expect(html).toMatch(/<html[^>]*lang=["'][^"']*["'][^>]*>/);
  });

  test('El HTML tiene meta charset UTF-8', () => {
    if (!html) return;
    expect(html).toMatch(/<meta[^>]*charset=["']UTF-8["'][^>]*>/);
  });

  test('El CSS usa diferentes tipos de selectores correctamente', () => {
    if (!css) return;
    // Verificar que se usan los 7 tipos de selectores requeridos
    const selectorTypes = [
      /h1\s*\{/,                    // Selector de etiqueta
      /\.destacado\s*\{/,           // Selector de clase  
      /#contenedor\s*\{/,           // Selector de ID
      /#contenedor\s+p\s*\{/,       // Selector descendente
      /ul\s*>\s*li\s*\{/,           // Selector hijo directo
      /\[type=["']text["']\]\s*\{/, // Selector de atributo
      /li:first-child\s*\{/         // Pseudo-clase
    ];
    
    selectorTypes.forEach((selector, index) => {
      expect(css).toMatch(selector);
    });
  });
});

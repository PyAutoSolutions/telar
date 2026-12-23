/* Temario de Telar.
   Cada unidad: U(id, materia, nombre, importancia 1-3, tarjeta, fuente de preguntas)
   Una fuente es una función que devuelve una pregunta nueva cada vez:
     {q, a, w:[incorrectas], why}   opción múltiple
     {q, num, why}                  escribir el número
     {orden:[...], q, why}          ordenar
     {pares:[[a,b]...], q}          emparejar
   Formato de texto: x^2 y x^{n+1} se dibujan como exponente. */
var rnd = Math.random;
const R = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = l => l[Math.floor(rnd() * l.length)];
const mix = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = R(0, i);[l[i], l[j]] = [l[j], l[i]] } return l };
const nz = (a, b) => { let x; do x = R(a, b); while (!x); return x };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fr = (n, d) => { if (d < 0) { n = -n; d = -d } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? '' + n : n + '/' + d };
const sg = n => n < 0 ? ' − ' + (-n) : ' + ' + n;             // " + 3" o " − 3"
const sx = (n, v) => n === 0 ? '' : (n < 0 ? ' − ' : ' + ') + (Math.abs(n) === 1 ? '' : Math.abs(n)) + v;
const cx = (n, v) => (n === 1 ? '' : n === -1 ? '−' : n) + v;
const dec = (x, k = 2) => '' + +x.toFixed(k);

const UNIDADES = [];
const U = (id, m, nombre, imp, carta, ...src) => UNIDADES.push({ id, m, nombre, imp, carta, src, gen: () => ({ u: id, ...pick(src)() }) });
const C = (idea, ejemplo, truco) => ({ idea, ejemplo, truco });
const lineas = t => t.trim().split('\n').map(l => l.trim().split('|'));

// Pares concepto|respuesta: salen preguntas en los dos sentidos y juegos de emparejar
const P = (f, r, t) => {
  const L = lineas(t), ant = f.startsWith('Antónimo'), di = x => ant ? `Lo contrario de «${x[0]}» es «${x[1]}».` : x[0] + ': ' + x[1] + '.';
  const g = () => {
    const k = rnd();
    if (k < .2 && L.length >= 5) return { q: ant ? 'Une cada palabra con su antónimo' : 'Une cada concepto con su pareja', pares: mix(L).slice(0, 4), why: '' };
    const x = pick(L), o = mix(L.filter(y => y !== x)).slice(0, 3);
    return k < .6 || !r ? { q: f.replace('{x}', x[0]), a: x[1], w: o.map(y => y[1]), why: di(x) }
      : { q: r.replace('{x}', x[1]), a: x[0], w: o.map(y => y[0]), why: di(x) };
  };
  g.pares = L; g.ida = f; return g;
};
// Opción múltiple escrita a mano: pregunta|correcta|mal|mal|mal|por qué
const M = t => { const L = lineas(t); const g = () => { const x = pick(L); return { q: x[0].replace(/¶/g, '\n'), a: x[1], w: x.slice(2, 5), why: x[5] || '' } }; g.mc = L; return g };
// Hechos con año: año, orden cronológico y cuál fue primero
const D = t => {
  const L = lineas(t).map(x => [x[0], +x[1]]);
  const g = () => {
    const k = rnd();
    if (k < .4) {
      const s = []; for (const x of mix(L)) { if (s.length < 4 && s.every(y => y[1] !== x[1])) s.push(x) }
      s.sort((a, b) => a[1] - b[1]);
      return { q: 'Ordena del más antiguo al más reciente', orden: s.map(x => x[0]), why: s.map(x => x[0] + ' (' + x[1] + ')').join(' → ') };
    }
    const x = pick(L), otros = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]).sort((a, b) => Math.abs(a - x[1]) - Math.abs(b - x[1])).slice(0, 5);
    if (k < .7) return { q: '¿En qué año? ' + x[0], a: '' + x[1], w: mix(otros).slice(0, 3).map(String), why: x[0] + ': ' + x[1] + '.' };
    const o = mix(L.filter(y => y[1] !== x[1])).slice(0, 3);
    return { q: '¿Qué pasó en ' + x[1] + '?', a: x[0], w: o.map(y => y[0]), why: x[0] + ': ' + x[1] + '.' };
  };
  g.fechas = L; return g;
};
const near = (n, ...e) => [...e, n + 1, n - 1, n + 2, n - 2, n + 10].map(String);
const I = (q, n, why, ...e) => rnd() < .35 ? { q, num: n, why } : { q, a: '' + n, w: near(n, ...e), why };

const MATERIAS = {
  mat: { n: 'Matemáticas', c: '#c2134d' }, log: { n: 'Lógica y razonamiento', c: '#6b2fb3' }, fis: { n: 'Física', c: '#0f6fb8' },
  qui: { n: 'Química', c: '#0a8a80' }, bio: { n: 'Biología', c: '#3b8a1e' }, esp: { n: 'Español', c: '#d2541b' },
  lit: { n: 'Literatura', c: '#a3337f' }, his: { n: 'Historia', c: '#8f5a12' }, geo: { n: 'Geografía', c: '#2f7f5b' }, ing: { n: 'Inglés', c: '#2a4bc9' }
};

/* ───────────── MATEMÁTICAS ───────────── */
U('m01', 'mat', 'Enteros y orden de operaciones', 2, C('Primero paréntesis, luego potencias, después × y ÷, y al final + y −. Menos por menos da más.', '−3 + 4 × (2 − 5) = −3 + 4 × (−3) = −3 − 12 = −15', 'Si ves una suma pegada a una multiplicación, la multiplicación va primero.'),
  () => { const a = nz(-9, 9), b = R(2, 9), c = R(1, 9), d = R(1, 9), n = a + b * (c - d); return I(`Calcula: ${a} + ${b} × (${c} − ${d})`, n, `(${c} − ${d}) = ${c - d}; por ${b} = ${b * (c - d)}; más ${a} = ${n}.`, (a + b) * (c - d), a + b * c - d) },
  () => { const a = R(2, 9), b = R(2, 9), c = R(2, 6), n = a - b * -c; return I(`Calcula: ${a} − ${b} × (−${c})`, n, `${b} × (−${c}) = −${b * c}. Restar un negativo es sumar: ${a} + ${b * c} = ${n}.`, a - b * c, (a - b) * -c) },
  () => { const b = R(2, 9), k = R(2, 9), c = R(2, 5), n = k - c * c; return I(`Calcula: ${b * k} ÷ ${b} − ${c}^2`, n, `${b * k} ÷ ${b} = ${k}; ${c}^2 = ${c * c}; ${k} − ${c * c} = ${n}.`, k - 2 * c, k + c * c) });
U('m02', 'mat', 'Fracciones', 3, C('Para sumar, iguala denominadores. Para multiplicar, de frente. Para dividir, voltea la segunda y multiplica.', '1/2 + 1/3 = 3/6 + 2/6 = 5/6', 'Al final siempre simplifica.'),
  () => { const a = R(1, 5), b = R(2, 7), c = R(1, 5), d = R(2, 7), n = fr(a * d + b * c, b * d); return { q: `${a}/${b} + ${c}/${d} =`, a: n, w: [fr(a + c, b + d), fr(a * c, b * d), fr(a * d + b * c + 1, b * d), fr(a * d + b * c, b + d)], why: `(${a}·${d} + ${b}·${c}) / (${b}·${d}) = ${a * d + b * c}/${b * d} = ${n}.` } },
  () => { const a = R(1, 6), b = R(2, 7), c = R(1, 6), d = R(2, 7), n = fr(a * d, b * c); return { q: `(${a}/${b}) ÷ (${c}/${d}) =`, a: n, w: [fr(a * c, b * d), fr(b * c, a * d), fr(a * d + 1, b * c), fr(a + d, b + c)], why: `Voltea la segunda: ${a}/${b} × ${d}/${c} = ${n}.` } },
  () => { const d = pick([3, 4, 5, 6, 8]), n = R(1, d - 1), k = R(3, 12), t = d * k; return I(`¿Cuánto es ${n}/${d} de ${t}?`, n * k, `${t} ÷ ${d} = ${k}; ${k} × ${n} = ${n * k}.`, k, t - n * k) });
U('m03', 'mat', 'Porcentajes y proporciones', 3, C('Un porcentaje es una fracción entre 100. Subir 20 % es multiplicar por 1.20; bajar 20 % es multiplicar por 0.80.', 'Algo de $300 con 15 % de descuento: 300 × 0.85 = $255', 'Dos descuentos seguidos no se suman: 20 % y luego 10 % es × 0.8 × 0.9 = 0.72, o sea 28 %.'),
  () => { const p = R(1, 9) * 10, t = R(2, 30) * 10, n = p * t / 100; return I(`¿Cuánto es el ${p} % de ${t}?`, n, `${t} × ${p / 100} = ${n}.`, t - n, n * 10) },
  () => { const p = pick([10, 20, 25, 30, 40]), t = R(2, 20) * 100, n = t * (100 - p) / 100; return I(`Un artículo cuesta $${t} y tiene ${p} % de descuento. ¿Cuánto pagas?`, n, `Pagas el ${100 - p} %: ${t} × ${(100 - p) / 100} = ${n}.`, t * p / 100, t - p) },
  () => { const a = R(2, 8), x = R(5, 15), b = R(2, 12), n = x * b; return I(`Si ${a} cuadernos cuestan $${a * x}, ¿cuánto cuestan ${b}?`, n, `Cada uno cuesta ${x}; ${x} × ${b} = ${n}.`, a * x + b, a * b) },
  () => { const a = R(2, 6), d = R(2, 6), k = R(2, 4), n = d; return I(`${a} obreros tardan ${d * k} días en una obra. Al mismo ritmo, ¿cuántos días tardan ${a * k} obreros?`, n, `Es proporción inversa: ${a} × ${d * k} = ${a * k} × ${d}.`, d * k * k, d * k) });
U('m04', 'mat', 'Potencias y raíces', 3, C('Misma base: al multiplicar se suman los exponentes y al dividir se restan. Un exponente negativo invierte. Un exponente fraccionario es raíz.', 'x^5 · x^{−2} = x^3 y 8^{2/3} = (raíz cúbica de 8)^2 = 4', 'Todo número (menos el 0) elevado a la 0 es 1.'),
  () => { const a = R(2, 9), b = R(2, 9); return { q: `Simplifica: x^{${a}} · x^{${b}}`, a: `x^{${a + b}}`, w: [`x^{${a * b}}`, `2x^{${a + b}}`, `x^{${Math.abs(a - b)}}`, `x^{${a + b + 1}}`], why: `Misma base: se suman ${a} + ${b} = ${a + b}.` } },
  () => { const a = R(2, 6), b = R(2, 5); return { q: `Simplifica: (x^{${a}})^{${b}}`, a: `x^{${a * b}}`, w: [`x^{${a + b}}`, `${b}x^{${a}}`, `x^{${a * b + 1}}`, `x^{${a * b - 1}}`], why: `Potencia de potencia: se multiplican, ${a} × ${b} = ${a * b}.` } },
  () => { const b = R(2, 5), e = R(1, 3); return { q: `¿Cuánto vale ${b}^{−${e}}?`, a: fr(1, b ** e), w: ['−' + b ** e, '' + b ** e, fr(1, b * e + 1), '−' + fr(1, b ** e)], why: `Exponente negativo invierte: 1/${b}^{${e}} = ${fr(1, b ** e)}.` } },
  () => { const [r, k] = pick([[4, 2], [9, 2], [16, 2], [25, 2], [8, 3], [27, 3], [64, 3]]), t = Math.round(r ** (1 / k)), p = pick([1, 2, 3].filter(x => x !== k)), n = t ** p; return I(`¿Cuánto vale ${r}^{${p}/${k}}?`, n, `Raíz ${k === 2 ? 'cuadrada' : 'cúbica'} de ${r} = ${t}; elevado a ${p} = ${n}.`, r * p, t * p) });
U('m05', 'mat', 'Expresiones algebraicas', 3, C('Solo se juntan términos semejantes (misma letra y mismo exponente). Multiplicar binomios: cada término por cada término.', '(x + 3)(x − 2) = x^2 − 2x + 3x − 6 = x^2 + x − 6', '(a + b)^2 NO es a^2 + b^2: le falta 2ab.'),
  () => { const a = nz(-7, 7), b = nz(-7, 7), f = (s, p) => `x^2${sx(s, 'x')}${sg(p)}`; return { q: `Desarrolla: (x${sg(a)})(x${sg(b)})`, a: f(a + b, a * b), w: [f(a * b, a + b || 1), f(a + b, -a * b), f(a - b || 9, a * b), f(-(a + b) || 8, a * b)], why: `Suma: ${a + b}. Producto: ${a * b}.` } },
  () => { const a = R(2, 9); return { q: `Desarrolla: (x − ${a})^2`, a: `x^2 − ${2 * a}x + ${a * a}`, w: [`x^2 − ${a * a}`, `x^2 + ${a * a}`, `x^2 − ${a}x + ${a * a}`, `x^2 − ${2 * a}x − ${a * a}`], why: `Cuadrado del 1.º, menos el doble producto (2·${a}x), más el cuadrado del 2.º.` } },
  () => { const a = R(2, 6), b = R(2, 6), x = nz(-4, 4), n = a * x * x - b * x; return I(`Si x = ${x}, ¿cuánto vale ${a}x^2 − ${b}x?`, n, `${a}·${x * x} − ${b}·(${x}) = ${a * x * x}${sg(-b * x)} = ${n}.`, a * x * x + b * x, a * x * 2 - b * x) });
U('m06', 'mat', 'Ecuaciones de primer grado', 3, C('Haz lo mismo de los dos lados hasta dejar sola la x.', '3x − 4 = x + 6 → 2x = 10 → x = 5', 'Comprueba sustituyendo: te toma 5 segundos y evita errores.'),
  () => { const x = nz(-9, 9), a = R(3, 9), c = R(1, a - 1), b = nz(-9, 9), d = (a - c) * x + b; return I(`Resuelve: ${a}x${sg(b)} = ${cx(c, 'x')}${sg(d)}`, x, `${a - c}x = ${d - b}, entonces x = ${x}.`, -x, d - b) },
  () => { const x = R(2, 9), b = R(2, 5), a = R(1, 9); return I(`Resuelve: (x + ${a}) / ${b} = ${x}`, x * b - a, `Multiplica por ${b}: x + ${a} = ${x * b}; x = ${x * b - a}.`, x * b + a, x - a) },
  () => { const x = R(5, 30), k = R(2, 5), s = x + k * x; return I(`La suma de dos números es ${s} y uno es ${k} veces el otro. ¿Cuál es el menor?`, x, `x + ${k}x = ${s}, o sea ${k + 1}x = ${s}, x = ${x}.`, k * x) });
U('m07', 'mat', 'Sistemas de ecuaciones', 3, C('Suma o resta las ecuaciones para que desaparezca una letra; luego sustituye.', 'x + y = 7 y x − y = 1: al sumar, 2x = 8, x = 4, y = 3', 'Si te dan opciones, a veces es más rápido probarlas.'),
  () => { const x = nz(-6, 8), y = nz(-6, 8), a = R(1, 4), b = R(1, 4), c = R(1, 4), d = -R(1, 4); return { q: `Resuelve: ${cx(a, 'x')}${sx(b, 'y')} = ${a * x + b * y}  y  ${cx(c, 'x')}${sx(d, 'y')} = ${c * x + d * y}`, a: `x = ${x}, y = ${y}`, w: [`x = ${y}, y = ${x}`, `x = ${-x}, y = ${y}`, `x = ${x}, y = ${-y}`, `x = ${x + 1}, y = ${y - 1}`, `x = ${x - 1}, y = ${y + 2}`], why: `Sustituye x = ${x}, y = ${y} en las dos: se cumplen.` } },
  () => { const a = R(3, 20), b = R(3, 20), pa = 50, pb = 30, t = a + b, s = a * pa + b * pb; return I(`Se vendieron ${t} boletos: adulto $50 y niño $30. Se juntaron $${s}. ¿Cuántos fueron de adulto?`, a, `50a + 30(${t} − a) = ${s} → 20a = ${s - 30 * t} → a = ${a}.`, b) });
U('m08', 'mat', 'Factorización y cuadráticas', 3, C('Para x^2 + bx + c busca dos números que sumen b y multipliquen c. Si no salen, fórmula general.', 'x^2 − 5x + 6 = (x − 2)(x − 3) → x = 2 o x = 3', 'Los signos de las raíces son los contrarios a los de los paréntesis.'),
  () => { let a = nz(-8, 8), b = nz(-8, 8); if (a === -b) b = b > 0 ? b + 1 : b - 1; if (a === b) b = a === 8 ? 7 : a + 1 || 1; const [p, q] = [Math.min(a, b), Math.max(a, b)], s = (x, y) => `x = ${Math.min(x, y)}, x = ${Math.max(x, y)}`; return { q: `Resuelve: x^2${sx(-(a + b), 'x')}${sg(a * b)} = 0`, a: s(p, q), w: [s(-p, -q), s(p, -q), s(-p, q), s(p + 1, q + 1)], why: `Se factoriza (x${sg(-p)})(x${sg(-q)}) = 0.` } },
  () => { const a = R(2, 12); return { q: `Factoriza: x^2 − ${a * a}`, a: `(x + ${a})(x − ${a})`, w: [`(x − ${a})^2`, `(x + ${a})^2`, `(x − ${a * a})(x + 1)`], why: `Diferencia de cuadrados: a^2 − b^2 = (a + b)(a − b).` } },
  () => { const a = R(1, 3), b = nz(-6, 6), c = nz(-5, 5), d = b * b - 4 * a * c; return { q: `¿Cuántas soluciones reales tiene ${cx(a, 'x^2')}${sx(b, 'x')}${sg(c)} = 0?`, a: d > 0 ? 'Dos' : d === 0 ? 'Una' : 'Ninguna', w: ['Dos', 'Una', 'Ninguna', 'Infinitas'].filter(x => x !== (d > 0 ? 'Dos' : d === 0 ? 'Una' : 'Ninguna')), why: `b^2 − 4ac = ${b * b}${sg(-4 * a * c)} = ${d}. Positivo: dos; cero: una; negativo: ninguna.` } });
U('m09', 'mat', 'Funciones', 3, C('f(3) significa: cambia x por 3. En f(g(x)) primero resuelves la de adentro. El dominio son las x permitidas.', 'f(x) = 2x + 1, g(x) = x^2: f(g(3)) = f(9) = 19', 'Prohibido: dividir entre 0 y raíz cuadrada de negativos.'),
  () => { const a = R(2, 6), b = nz(-6, 6), c = nz(-4, 4), x = nz(-4, 4), g = x * x + c, n = a * g + b; return I(`f(x) = ${a}x${sg(b)} y g(x) = x^2${sg(c)}. ¿Cuánto es f(g(${x}))?`, n, `g(${x}) = ${g}; f(${g}) = ${n}.`, (a * x + b) ** 2 + c) },
  () => { const a = nz(-9, 9); return { q: `¿Qué valor de x NO está en el dominio de f(x) = 5/(x${sg(a)})?`, a: `x = ${-a}`, w: [`x = ${a}`, 'x = 0', 'x = 5', `x = ${-a + 1}`], why: `El denominador es 0 cuando x = ${-a}.` } },
  () => { const a = R(1, 9); return { q: `¿Cuál es el dominio de f(x) = √(x − ${a})?`, a: `x ≥ ${a}`, w: [`x ≤ ${a}`, `x > 0`, `x ≥ −${a}`, 'Todos los reales'], why: `Lo de adentro no puede ser negativo: x − ${a} ≥ 0.` } },
  () => { const a = R(2, 7), b = nz(-9, 9); return { q: `¿Cuál es la inversa de f(x) = ${a}x${sg(b)}?`, a: `(x${sg(-b)})/${a}`, w: [`(x${sg(b)})/${a}`, `x/${a}${sg(b)}`, `${a}x${sg(-b)}`, `1/(${a}x${sg(b)})`], why: `Despeja x: y = ${a}x${sg(b)} → x = (y${sg(-b)})/${a}.` } });
U('m10', 'mat', 'Geometría: áreas, volúmenes y Pitágoras', 3, C('Triángulo: base × altura ÷ 2. Círculo: πr^2. En un triángulo rectángulo: a^2 + b^2 = c^2.', 'Catetos 6 y 8: 36 + 64 = 100, hipotenusa 10', 'Apréndete 3-4-5, 5-12-13 y 8-15-17: salen muchísimo.'),
  () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = R(1, 4); return rnd() < .5 ? I(`Un triángulo rectángulo tiene catetos ${a * k} y ${b * k}. ¿Cuánto mide la hipotenusa?`, c * k, `√(${(a * k) ** 2} + ${(b * k) ** 2}) = ${c * k}.`, (a + b) * k) : I(`La hipotenusa mide ${c * k} y un cateto ${a * k}. ¿Cuánto mide el otro cateto?`, b * k, `√(${(c * k) ** 2} − ${(a * k) ** 2}) = ${b * k}.`, (c - a) * k) },
  () => { const r = R(2, 12); return { q: `¿Cuál es el área de un círculo de radio ${r}?`, a: `${r * r}π`, w: [`${2 * r}π`, `${r * r * 4}π`, `${r}π`, `${r * r + r}π`], why: `πr^2 = π·${r}^2 = ${r * r}π.` } },
  () => { const b = R(2, 12) * 2, h = R(3, 15); return I(`¿Área de un triángulo de base ${b} y altura ${h}?`, b * h / 2, `${b} × ${h} ÷ 2 = ${b * h / 2}.`, b * h, b + h) },
  () => { const r = R(2, 5), h = R(3, 9); return { q: `¿Volumen de un cilindro de radio ${r} y altura ${h}?`, a: `${r * r * h}π`, w: [`${2 * r * h}π`, `${r * h}π`, `${r * r * h * 2}π`, `${r * r + h}π`], why: `πr^2h = π·${r * r}·${h} = ${r * r * h}π.` } },
  () => { const n = R(5, 10), s = (n - 2) * 180; return I(`¿Cuánto suman los ángulos interiores de un polígono de ${n} lados?`, s, `(n − 2) × 180 = ${n - 2} × 180 = ${s}.`, n * 180, (n - 1) * 180) });
U('m11', 'mat', 'Trigonometría del triángulo', 3, C('seno = opuesto/hipotenusa, coseno = adyacente/hipotenusa, tangente = opuesto/adyacente.', 'Triángulo 3-4-5: si el opuesto es 3, sen = 3/5, cos = 4/5, tan = 3/4', 'sen 30° = 1/2, sen 45° = √2/2, sen 60° = √3/2. El coseno es la misma lista al revés.'),
  () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), f = pick(['seno', 'coseno', 'tangente']), v = { seno: `${a}/${c}`, coseno: `${b}/${c}`, tangente: `${a}/${b}` }; return { q: `En un triángulo rectángulo, el cateto opuesto al ángulo A mide ${a}, el adyacente ${b} y la hipotenusa ${c}. ¿Cuál es el ${f === 'tangente' ? 'valor de la tangente' : f} de A?`, a: v[f], w: [...Object.values(v).filter(x => x !== v[f]), `${b}/${a}`, `${c}/${a}`], why: `${f} de A = ${v[f]}.` } },
  P('¿Cuánto vale {x}?', '¿Cuál de estas vale {x}?', `sen 30°|1/2
sen 45°|√2/2
sen 60°|√3/2
sen 90°|1
sen 0°|0
tan 60°|√3
tan 30°|√3/3`),
  () => { const h = R(3, 20) * 2; return I(`Una escalera de ${h} m forma 30° con el piso. ¿A qué altura llega en la pared?`, h / 2, `altura = ${h} × sen 30° = ${h} × 1/2 = ${h / 2}.`, h) });
U('m12', 'mat', 'La recta', 3, C('Pendiente = lo que sube ÷ lo que avanza. y = mx + b: m es la pendiente y b donde corta al eje y.', 'Por (1, 2) y (3, 8): m = (8 − 2)/(3 − 1) = 3', 'Paralelas: misma pendiente. Perpendiculares: volteada y con signo contrario.'),
  () => { const x = R(-5, 5), y = R(-5, 5), dx = nz(-5, 5), dy = nz(-8, 8); return { q: `¿Pendiente de la recta que pasa por (${x}, ${y}) y (${x + dx}, ${y + dy})?`, a: fr(dy, dx), w: [fr(dx, dy), fr(-dy, dx), fr(-dx, dy), fr(dy + 1, dx)], why: `(${y + dy} − (${y})) / (${x + dx} − (${x})) = ${dy}/${dx} = ${fr(dy, dx)}.` } },
  () => { const a = nz(-6, 6), b = R(1, 5); return { q: `Una recta tiene pendiente ${fr(a, b)}. ¿Qué pendiente tiene una perpendicular?`, a: fr(-b, a), w: [fr(b, a), fr(-a, b), fr(a, b), fr(-b, a + 7)], why: `Se voltea y cambia de signo: ${fr(-b, a)}.` } },
  () => { const m = nz(-5, 5), b = nz(-8, 8), x = nz(-5, 5); return { q: `¿Qué recta tiene pendiente ${m} y pasa por (${x}, ${m * x + b})?`, a: `y = ${cx(m, 'x')}${sg(b)}`, w: [`y = ${cx(m, 'x')}${sg(-b)}`, `y = ${cx(-m, 'x')}${sg(b)}`, `y = ${cx(m, 'x')}${sg(b + 3 || 5)}`, `y = ${cx(m + 7, 'x')}${sg(b)}`], why: `b = y − mx = ${m * x + b} − (${m * x}) = ${b}.` } },
  () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), x = R(-5, 5), y = R(-5, 5); return I(`¿Distancia entre (${x}, ${y}) y (${x + a}, ${y + b})?`, c, `√(${a}^2 + ${b}^2) = ${c}.`, a + b) });
U('m13', 'mat', 'Circunferencia y otras cónicas', 2, C('(x − h)^2 + (y − k)^2 = r^2 tiene centro (h, k) y radio r. En y = ax^2 + bx + c el vértice está en x = −b/(2a).', '(x − 2)^2 + (y + 3)^2 = 25: centro (2, −3), radio 5', 'El centro sale con los signos cambiados.'),
  () => { const h = nz(-7, 7), k = nz(-7, 7), r = R(2, 9); return { q: `¿Centro y radio de (x${sg(-h)})^2 + (y${sg(-k)})^2 = ${r * r}?`, a: `(${h}, ${k}), r = ${r}`, w: [`(${-h}, ${-k}), r = ${r}`, `(${h}, ${k}), r = ${r * r}`, `(${-h}, ${-k}), r = ${r * r}`, `(${k}, ${h}), r = ${r + 1}`], why: `Signos contrarios para el centro y √${r * r} = ${r}.` } },
  () => { const a = pick([1, 2, -1, -2]), h = nz(-5, 5), k = nz(-6, 6), b = -2 * a * h, c = a * h * h + k; return { q: `¿Cuál es el vértice de y = ${cx(a, 'x^2')}${sx(b, 'x')}${c ? sg(c) : ''}?`, a: `(${h}, ${k})`, w: [`(${-h}, ${k})`, `(${h}, ${-k})`, `(${-h}, ${c})`, `(${b}, ${c})`], why: `x = −b/(2a) = ${h}; al sustituir, y = ${k}.` } },
  P('¿Qué curva es {x}?', '¿Cuál ecuación es una {x}?', `x^2 + y^2 = 9|circunferencia
x^2/9 + y^2/4 = 1|elipse
x^2/9 − y^2/4 = 1|hipérbola
y = 3x^2 − 1|parábola
2x + 3y = 6|recta`));
U('m14', 'mat', 'Exponenciales y logaritmos', 3, C('log_b(a) pregunta: ¿a qué exponente elevo b para obtener a?', 'log_2(8) = 3 porque 2^3 = 8', 'log(ab) = log a + log b; log(a/b) = log a − log b; log(a^n) = n·log a.'),
  () => { const b = pick([2, 3, 5, 10]), e = R(1, b === 2 ? 7 : 4); return I(`¿Cuánto vale log_${b}(${b ** e})?`, e, `${b}^{${e}} = ${b ** e}.`, b, b * e) },
  () => { const b = pick([2, 3, 5]), e = R(2, 4), k = R(1, 6); return I(`Resuelve: ${b}^{x${sg(-k)}} = ${b ** e}`, e + k, `${b ** e} = ${b}^{${e}}, entonces x − ${k} = ${e}; x = ${e + k}.`, e - k, e) },
  M(`log a + log b es igual a…|log(ab)|log(a + b)|(log a)(log b)|log(a/b)|El logaritmo de un producto es la suma de logaritmos.
3 log x − log y es igual a…|log(x^3/y)|log(3x/y)|log(x^3 − y)|3 log(x/y)|El 3 sube como exponente y la resta es división.
Si log_x(49) = 2 y x > 0, x vale…|7|24.5|14|98|x^2 = 49 y la base es positiva: x = 7.
¿Cuánto vale ln(e^5)?|5|e|1|5e|ln es el logaritmo de base e.
Una población se duplica cada 3 años. Empieza en 100. ¿Cuántos hay a los 12 años?|1600|800|400|1200|12 ÷ 3 = 4 duplicaciones: 100 · 2^4 = 1600.
log_2(x) + log_2(x − 2) = 3. ¿Cuánto vale x?|4|−2|8|6|x(x − 2) = 8 → x = 4 o −2; con −2 no existe el logaritmo.`));
U('m15', 'mat', 'Estadística y probabilidad', 3, C('Media: suma ÷ cuántos son. Mediana: el de en medio ya ordenados. Moda: el que más se repite. Probabilidad: casos favorables ÷ casos posibles.', 'Con 2, 3, 3, 8: media 4, mediana 3, moda 3', '«Y» en eventos independientes multiplica; «o» sin traslape suma.'),
  () => { const n = 5, l = Array.from({ length: n - 1 }, () => R(1, 20)), s = l.reduce((a, b) => a + b, 0), m = R(8, 14); let f = m * n - s; if (f < 0) return { q: '¿Cuál es la mediana de 9, 3, 7, 1, 5?', a: '5', w: ['7', '3', '9'], why: 'Ordenados: 1, 3, 5, 7, 9.' }; return I(`La media de ${n} números es ${m}. Cuatro de ellos son ${l.join(', ')}. ¿Cuál es el quinto?`, f, `Suma total ${m} × 5 = ${m * n}; menos ${s} = ${f}.`, m) },
  () => { const l = Array.from({ length: 5 }, () => R(1, 30)), o = [...l].sort((a, b) => a - b); return I(`¿Mediana de ${l.join(', ')}?`, o[2], `Ordenados: ${o.join(', ')}.`, l[2], o[1], o[3]) },
  () => { const r = R(2, 7), a = R(2, 7), t = r + a; return { q: `Una bolsa tiene ${r} canicas rojas y ${a} azules. Sacas dos sin regresar la primera. ¿Probabilidad de que las dos sean rojas?`, a: fr(r * (r - 1), t * (t - 1)), w: [fr(r * r, t * t), fr(r, t), fr(2 * r, t * 2 + 1), fr(r - 1, t - 1)], why: `${r}/${t} × ${r - 1}/${t - 1} = ${fr(r * (r - 1), t * (t - 1))}.` } },
  () => { const s = R(2, 12), n = 6 - Math.abs(7 - s); return { q: `Lanzas dos dados. ¿Probabilidad de que sumen ${s}?`, a: fr(n, 36), w: [fr(n + 1, 36), '1/11', '1/6', '1/12', '5/36', '1/9'], why: `Hay ${n} combinación(es) de 36.` } });
U('m16', 'mat', 'Sucesiones y series', 2, C('Aritmética: siempre sumas d; a_n = a_1 + (n − 1)d. Geométrica: siempre multiplicas por r; a_n = a_1·r^{n−1}.', '3, 7, 11…: a_10 = 3 + 9·4 = 39', 'Suma aritmética: (primero + último) × cuántos ÷ 2.'),
  () => { const a = R(1, 10), d = nz(-5, 8), n = R(8, 25), t = a + (n - 1) * d; return I(`En la sucesión ${a}, ${a + d}, ${a + 2 * d}, … ¿cuál es el término ${n}?`, t, `${a} + ${n - 1}·(${d}) = ${t}.`, a + n * d) },
  () => { const a = R(1, 8), d = R(1, 6), n = R(3, 10) * 2, l = a + (n - 1) * d, s = (a + l) * n / 2; return I(`Suma los primeros ${n} términos de ${a}, ${a + d}, ${a + 2 * d}, …`, s, `Último: ${l}. (${a} + ${l}) × ${n} ÷ 2 = ${s}.`, (a + l) * n, l * n) },
  () => { const a = R(1, 5), r = R(2, 3), n = R(4, 6), t = a * r ** (n - 1); return I(`En ${a}, ${a * r}, ${a * r * r}, … ¿cuál es el término ${n}?`, t, `${a} · ${r}^{${n - 1}} = ${t}.`, a * r ** n, a * r * n) },
  () => { const d = R(2, 6), a = R(1, 6) * (d - 1); return I(`¿Cuánto suma la serie infinita ${a} + ${fr(a, d)} + ${fr(a, d * d)} + …?`, a * d / (d - 1), `a/(1 − r) = ${a}/(1 − 1/${d}) = ${a * d / (d - 1)}.`, a * d) });
U('m17', 'mat', 'Trigonometría: identidades y ecuaciones', 2, C('sen^2 x + cos^2 x = 1 y tan x = sen x / cos x. Con esas dos salen casi todas.', '2 sen x = 1 entre 0° y 360°: x = 30° y x = 150°', 'Pregunta en qué cuadrantes es positivo: seno arriba (I y II), coseno a la derecha (I y IV), tangente I y III.'),
  M(`(1 − cos^2 x)/sen x es igual a…|sen x|cos x|1|tan x|1 − cos^2 x = sen^2 x, y se cancela un seno.
¿Cuántas soluciones tiene sen x = 1/2 en 0° ≤ x < 360°?|2|1|3|4|30° y 150°.
¿Cuántas soluciones tiene cos(2x) = 0 en 0° ≤ x < 360°?|4|2|1|8|2x recorre dos vueltas: 45°, 135°, 225° y 315°.
Si sen x = 3/5 y x está en el segundo cuadrante, cos x es…|−4/5|4/5|−3/4|5/4|El coseno es negativo en el II y sen^2 + cos^2 = 1.
¿Periodo de y = sen(3x)?|120°|360°|1080°|60°|360° ÷ 3.
¿Amplitud de y = −4 cos(2x)?|4|−4|2|8|La amplitud es el valor absoluto de lo que multiplica.
tan x · cos x es igual a…|sen x|1|cos^2 x|1/sen x|tan x = sen x / cos x.
180° en radianes son…|π|2π|π/2|180π|Una vuelta completa es 2π.
60° en radianes son…|π/3|π/6|π/4|2π/3|60/180 · π.
2 cos^2 x − 1 = 0 con x entre 0° y 90°. x vale…|45°|30°|60°|90°|cos x = √2/2.
¿Máximo de 3 + 2 sen x?|5|3|2|6|El seno llega máximo a 1: 3 + 2.
En un triángulo con lados 5 y 8 y ángulo de 60° entre ellos, el tercer lado mide…|7|√89|13|√129|Ley de cosenos: 25 + 64 − 2·40·1/2 = 49.`),
  () => { const a = R(3, 12), b = R(1, 9) * 2; return I(`Dos lados de un triángulo miden ${a} y ${b} y forman 30°. ¿Cuál es su área?`, a * b / 4, `½·${a}·${b}·sen 30° = ${a * b / 4}.`, a * b / 2) });
U('m18', 'mat', 'Límites', 2, C('Sustituye primero. Si sale 0/0, factoriza y cancela. Si x → ∞, mandan los términos de mayor grado.', '(x^2 − 9)/(x − 3) cuando x → 3: queda x + 3 = 6', '0/0 no significa que no exista: significa que falta simplificar.'),
  () => { const a = R(2, 12); return I(`Límite de (x^2 − ${a * a})/(x − ${a}) cuando x → ${a}`, 2 * a, `Se factoriza y queda x + ${a} → ${2 * a}.`, 0, a) },
  () => { const a = nz(-9, 9), b = R(1, 6), c = nz(-9, 9), d = nz(-9, 9); return { q: `Límite de (${cx(a, 'x^2')}${sg(c)})/(${cx(b, 'x^2')}${sx(d, 'x')}) cuando x → ∞`, a: fr(a, b), w: ['0', '∞', fr(b, a), fr(c, d), fr(-a, b)], why: `Mismo grado: se dividen los coeficientes, ${a}/${b}.` } },
  () => { const a = R(1, 5), b = nz(-6, 6), x = nz(-4, 4), n = a * x * x + b; return I(`Límite de ${cx(a, 'x^2')}${sg(b)} cuando x → ${x}`, n, `Se sustituye directo: ${n}.`, 2 * a * x + b) },
  M(`Límite de sen(x)/x cuando x → 0|1|0|∞|No existe|Es un límite notable.
Límite de 5/x cuando x → ∞|0|5|∞|1|El denominador crece sin fin.
Límite de (2x + 1)/(x^2 + 3) cuando x → ∞|0|2|∞|1/3|Gana el grado de abajo.`));
U('m19', 'mat', 'Derivadas', 3, C('La derivada de x^n es n·x^{n−1}: baja el exponente y réstale 1. Mide la pendiente en un punto.', 'f(x) = 3x^2 − 5x → f′(x) = 6x − 5', 'Máximo o mínimo: iguala la derivada a 0.'),
  () => { const a = nz(-6, 7), n = R(2, 6), b = nz(-9, 9); return { q: `Deriva: ${cx(a, 'x^{' + n + '}')}${sx(b, 'x')}`, a: `${cx(a * n, n === 2 ? 'x' : 'x^{' + (n - 1) + '}')}${sg(b)}`, w: [`${cx(a * n, 'x^{' + n + '}')}${sg(b)}`, `${cx(a, n === 2 ? 'x' : 'x^{' + (n - 1) + '}')}${sg(b)}`, `${cx(a * n, n === 2 ? 'x' : 'x^{' + (n - 1) + '}')}${sx(b, 'x')}`, `${cx(a * (n - 1), n === 2 ? 'x' : 'x^{' + (n - 1) + '}')}${sg(b)}`], why: `${n} baja multiplicando y el exponente queda en ${n - 1}; ${b}x se vuelve ${b}.` } },
  () => { const a = R(1, 5), b = nz(-8, 8), x = nz(-4, 4), n = 2 * a * x + b; return I(`¿Pendiente de y = ${cx(a, 'x^2')}${sx(b, 'x')} en x = ${x}?`, n, `y′ = ${2 * a}x${sg(b)}; en ${x} vale ${n}.`, a * x * x + b * x) },
  () => { const a = R(1, 4), h = nz(-6, 6); return I(`¿En qué x tiene su mínimo y = ${cx(a, 'x^2')}${sx(-2 * a * h, 'x')} + 7?`, h, `${2 * a}x${sg(-2 * a * h)} = 0 → x = ${h}.`, -h, 7) },
  M(`Derivada de sen x|cos x|−cos x|−sen x|tan x|Es directa.
Derivada de cos x|−sen x|sen x|−cos x|1/sen x|Lleva signo menos.
Derivada de e^x|e^x|x·e^{x−1}|1|ln x|Es su propia derivada.
Derivada de ln x|1/x|e^x|x|−1/x^2|Es directa.
Derivada de (3x + 1)^4|12(3x + 1)^3|4(3x + 1)^3|12x^3|(3x + 1)^3|Regla de la cadena: 4(3x + 1)^3 por 3.
Derivada de x·e^x|e^x + x·e^x|e^x|x·e^x|1 + e^x|Producto: derivas uno y dejas el otro, y al revés.
Derivada de √x|1/(2√x)|2√x|1/√x|√x/2|√x = x^{1/2}.`));
U('m20', 'mat', 'Integrales', 2, C('Integrar es deshacer la derivada: sube 1 al exponente y divide entre el nuevo. En las definidas: valor de arriba menos valor de abajo.', '∫(6x) dx = 3x^2 + C', 'Comprueba derivando tu resultado.'),
  () => { const n = R(1, 5), k = R(1, 5), a = k * (n + 1); return { q: `∫ ${cx(a, n === 1 ? 'x' : 'x^{' + n + '}')} dx =`, a: `${cx(k, 'x^{' + (n + 1) + '}')} + C`, w: [`${cx(a, 'x^{' + (n + 1) + '}')} + C`, `${a * n}${n === 1 ? '' : 'x^{' + (n - 1) + '}'} + C`, `${cx(k, n === 1 ? 'x' : 'x^{' + n + '}')} + C`, `${cx(k + 1, 'x^{' + (n + 1) + '}')} + C`], why: `Exponente ${n + 1} y ${a} ÷ ${n + 1} = ${k}.` } },
  () => { const a = R(1, 4) * 2, b = R(0, 6), h = R(1, 5), n = a / 2 * h * h + b * h; return I(`Calcula ∫ de 0 a ${h} de (${a}x + ${b}) dx`, n, `${a / 2}x^2 + ${b}x evaluado en ${h}: ${n}.`, a * h + b) },
  M(`∫ cos x dx =|sen x + C|−sen x + C|cos x + C|tan x + C|La derivada de sen x es cos x.
∫ sen x dx =|−cos x + C|cos x + C|sen x + C|−sen x + C|La derivada de −cos x es sen x.
∫ (1/x) dx (con x > 0) =|ln x + C|−1/x^2 + C|x + C|e^x + C|Es la excepción a la regla de potencias.
¿Área entre y = x^2 y el eje x, de 0 a 3?|9|27|6|3|x^3/3 en 3 da 27/3 = 9.
¿Área encerrada entre y = x y y = x^2?|1/6|1/2|1/3|5/6|∫ de 0 a 1 de (x − x^2) = 1/2 − 1/3.
Si ∫ de 0 a 4 de f = 10 y ∫ de 0 a 1 de f = 3, ∫ de 1 a 4 de f es…|7|13|30|3.3|Se restan los tramos.`));
U('m21', 'mat', 'Polinomios y teorema del residuo', 2, C('El residuo de dividir p(x) entre (x − a) es p(a). Si p(a) = 0, entonces (x − a) es factor.', 'p(x) = x^3 − 2x + 1 entre (x − 1): p(1) = 0, es factor', 'No dividas si solo piden el residuo: sustituye.'),
  () => { const a = nz(-3, 3), b = nz(-5, 5), c = nz(-5, 5), d = nz(-6, 6), n = a ** 3 + b * a * a + c * a + d; return I(`¿Residuo de dividir x^3${sx(b, 'x^2')}${sx(c, 'x')}${sg(d)} entre (x${sg(-a)})?`, n, `p(${a}) = ${a ** 3}${sg(b * a * a)}${sg(c * a)}${sg(d)} = ${n}.`, -n || 5, d) },
  () => { const a = nz(-3, 3), b = nz(-4, 4), n = -(a ** 3 + b * a * a); return { q: `(x${sg(-a)}) es factor de x^3${sx(b, 'x^2')} + k. ¿Cuánto vale k?`, a: '' + n, w: near(n, -n || 7, b), why: `p(${a}) = 0 → ${a ** 3}${sg(b * a * a)} + k = 0 → k = ${n}.` } },
  () => { const p = nz(-6, 6), q = nz(-6, 6), n = p * p - 2 * q; return I(`Las raíces de x^2${sx(-p, 'x')}${sg(q)} = 0 son r y s. ¿Cuánto vale r^2 + s^2?`, n, `r + s = ${p}, rs = ${q}. (r + s)^2 − 2rs = ${p * p}${sg(-2 * q)} = ${n}.`, p * p, p * p + 2 * q) });
U('m22', 'mat', 'Desigualdades y discriminante', 2, C('Al multiplicar o dividir por un negativo, la desigualdad se voltea. Una cuadrática con a > 0 es negativa entre sus raíces.', 'x^2 − 5x + 6 < 0 → 2 < x < 3', 'Dibuja la parábola a mano alzada: te dice de qué lado va.'),
  () => { const a = R(-6, 3), b = a + R(1, 7), m = rnd() < .5; return { q: `Resuelve: x^2${sx(-(a + b), 'x')}${a * b ? sg(a * b) : ''} ${m ? '<' : '>'} 0`, a: m ? `${a} < x < ${b}` : `x < ${a} o x > ${b}`, w: [m ? `x < ${a} o x > ${b}` : `${a} < x < ${b}`, m ? `${-b} < x < ${-a}` : `x < ${-b} o x > ${-a}`, `x > ${b}`, `x < ${a}`], why: `Raíces ${a} y ${b}. La parábola abre hacia arriba: es negativa entre ellas.` } },
  () => { const a = R(2, 6), x = nz(-8, 8), b = nz(-9, 9); return { q: `Resuelve: ${b} − ${a}x > ${b - a * x}`, a: `x < ${x}`, w: [`x > ${x}`, `x < ${-x}`, `x > ${-x}`], why: `−${a}x > ${-a * x}; al dividir entre −${a} se voltea: x < ${x}.` } },
  () => { const k = R(1, 9); return { q: `¿Para qué valores de c tiene x^2 + ${2 * k}x + c = 0 dos soluciones reales distintas?`, a: `c < ${k * k}`, w: [`c > ${k * k}`, `c < ${2 * k}`, `c = ${k * k}`, `c > 0`], why: `Discriminante: ${4 * k * k} − 4c > 0 → c < ${k * k}.` } },
  () => { const a = nz(-9, 9), b = R(1, 9); return { q: `Resuelve: |x${sg(-a)}| < ${b}`, a: `${a - b} < x < ${a + b}`, w: [`x < ${a + b}`, `x < ${a - b} o x > ${a + b}`, `${-a - b} < x < ${-a + b}`, `${a} < x < ${a + b}`], why: `Son los números a menos de ${b} de distancia de ${a}.` } });
U('m23', 'mat', 'Conteo y binomio de Newton', 2, C('Si el orden importa, permutación: n!/(n − k)!. Si no importa, combinación: C(n, k) = n!/(k!(n − k)!).', 'Elegir 2 de 5 personas: C(5, 2) = 10', 'Comité = combinación. Podio = permutación.'),
  () => { const n = R(5, 10), k = R(2, 3), c = k === 2 ? n * (n - 1) / 2 : n * (n - 1) * (n - 2) / 6; return I(`¿De cuántas formas eliges un equipo de ${k} personas entre ${n}?`, c, `C(${n}, ${k}) = ${c}. El orden no importa.`, c * (k === 2 ? 2 : 6), n * k) },
  () => { const n = R(5, 9), c = n * (n - 1) * (n - 2); return I(`Compiten ${n} personas. ¿De cuántas formas puede quedar el podio (oro, plata, bronce)?`, c, `${n} × ${n - 1} × ${n - 2} = ${c}. El orden sí importa.`, c / 6, n * 3) },
  () => { const n = R(4, 7), a = R(1, 3), k = 2, c = n * (n - 1) / 2 * a * a; return I(`¿Coeficiente de x^2 en (1 + ${cx(a, 'x')})^{${n}}?`, c, `C(${n}, 2) · ${a}^2 = ${n * (n - 1) / 2} · ${a * a} = ${c}.`, n * (n - 1) / 2, n * a) },
  () => { const [w, n, e] = pick([['CASA', 12, '4!/2!'], ['PERRO', 60, '5!/2!'], ['MAPA', 12, '4!/2!'], ['ANANA', 10, '5!/(3!·2!)'], ['LIBRO', 120, '5!']]); return I(`¿Cuántos arreglos distintos se hacen con las letras de ${w}?`, n, `${e} = ${n}.`, n * 2) });

/* ───────────── LÓGICA ───────────── */
U('l01', 'log', 'Series numéricas', 2, C('Mira cuánto cambia de un número al siguiente. Si no se ve, mira los cambios de los cambios o números alternados.', '2, 5, 10, 17, …: suma 3, 5, 7, luego 9 → 26', 'Prueba en orden: suma fija, multiplicación, sumas que crecen, dos series mezcladas.'),
  () => { const a = R(1, 9), d = R(2, 9), l = [0, 1, 2, 3].map(i => a + i * d); return I(`¿Qué sigue? ${l.join(', ')}, …`, a + 4 * d, `Suma ${d} cada vez.`) },
  () => { const a = R(1, 4), r = R(2, 3), l = [0, 1, 2, 3].map(i => a * r ** i); return I(`¿Qué sigue? ${l.join(', ')}, …`, a * r ** 4, `Multiplica por ${r}.`, l[3] + l[2]) },
  () => { const a = R(1, 9), d = R(1, 4), l = [a]; for (let i = 0; i < 4; i++)l.push(l[i] + d + i * 2); const n = l[4] + d + 8; return I(`¿Qué sigue? ${l.join(', ')}, …`, n, `Las sumas crecen de 2 en 2; ahora toca +${d + 8}.`, l[4] + d + 6) },
  () => { const a = R(1, 5), b = R(10, 20), x = R(1, 4), y = R(1, 4); return I(`¿Qué sigue? ${a}, ${b}, ${a + x}, ${b - y}, ${a + 2 * x}, ${b - 2 * y}, …`, a + 3 * x, `Son dos series alternadas; toca la primera (+${x}).`, b - 3 * y) },
  () => { const a = R(1, 4), b = R(1, 5), l = [a, b]; for (let i = 2; i < 6; i++)l.push(l[i - 1] + l[i - 2]); return I(`¿Qué sigue? ${l.join(', ')}, …`, l[5] + l[4], `Cada número es la suma de los dos anteriores.`, l[5] * 2) });
U('l02', 'log', 'Problemas de razonamiento', 3, C('Traduce la historia a una ecuación o a una tabla antes de calcular.', 'Una llave llena en 3 h y otra en 6 h: juntas 1/3 + 1/6 = 1/2 por hora → 2 h', 'En trabajo conjunto se suman las velocidades, no los tiempos.'),
  () => { const [a, b, t] = pick([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [6, 3, 2], [20, 30, 12], [5, 20, 4], [8, 24, 6]]); return I(`Una llave llena un tanque en ${a} h y otra en ${b} h. ¿Cuántas horas tardan juntas?`, t, `1/${a} + 1/${b} = 1/${t} por hora.`, (a + b) / 2, a + b) },
  () => { const H = R(5, 15), k = R(3, 5), dif = H * (k - 1); return I(`Un papá tiene ${H * k} años y su hija ${H}. ¿Dentro de cuántos años él tendrá el doble que ella?`, dif - H > 0 ? dif - H : 0, `La diferencia siempre es ${dif}. El doble pasa cuando ella tenga ${dif}: faltan ${Math.max(0, dif - H)}.`, dif, H) },
  () => { const v = R(4, 9) * 10, w = R(4, 9) * 10, t = R(2, 5); return I(`Dos autos salen del mismo punto en sentidos opuestos a ${v} y ${w} km/h. ¿Qué distancia los separa a las ${t} h?`, (v + w) * t, `Se suman: ${v + w} km/h × ${t} h.`, Math.abs(v - w) * t || 10, v * t) },
  M(`En una fila, Ana está antes que Beto; Carla después que Beto; Darío antes que Ana. ¿Quién va primero?|Darío|Ana|Beto|Carla|Darío, Ana, Beto, Carla.
Hoy es miércoles. ¿Qué día será dentro de 100 días?|Viernes|Jueves|Miércoles|Sábado|100 = 14 semanas y 2 días.
Un caracol sube 3 m de día y resbala 2 m de noche en un pozo de 10 m. ¿Qué día sale?|El día 8|El día 10|El día 7|El día 9|Tras 7 noches va en 7 m; el día 8 sube 3 y llega a 10.
Un ladrillo pesa 1 kg más medio ladrillo. ¿Cuánto pesa el ladrillo?|2 kg|1.5 kg|1 kg|3 kg|Medio ladrillo pesa 1 kg.
Bate y pelota cuestan $110 juntos y el bate cuesta $100 más que la pelota. ¿Cuánto cuesta la pelota?|$5|$10|$15|$1|5 + 105 = 110.
Hay 10 calcetines negros y 10 blancos en la oscuridad. ¿Cuántos sacas mínimo para tener seguro un par?|3|2|11|10|Con 3, dos son del mismo color.
Si 5 máquinas hacen 5 piezas en 5 minutos, ¿cuánto tardan 100 máquinas en hacer 100 piezas?|5 min|100 min|20 min|1 min|Cada máquina hace una pieza en 5 min.`));
U('l03', 'log', 'Analogías y relaciones', 2, C('Di la relación en una frase y ponle la misma frase a la segunda pareja.', 'Pincel : pintor → «herramienta que usa». Bisturí : cirujano.', 'Cuida el orden: parte : todo no es igual a todo : parte.'),
  M(`MÉDICO : HOSPITAL :: MAESTRO : ___|escuela|alumno|libro|clase|Persona : lugar donde trabaja.
PÁGINA : LIBRO :: ESLABÓN : ___|cadena|metal|collar|candado|Parte : todo.
HAMBRE : COMER :: SUEÑO : ___|dormir|cama|noche|cansancio|Necesidad : acción que la quita.
TERMÓMETRO : TEMPERATURA :: BARÓMETRO : ___|presión|humedad|viento|altura|Instrumento : lo que mide.
AVARO : GENEROSO :: SOBERBIO : ___|humilde|orgulloso|rico|amable|Son antónimos.
LLUVIA : INUNDACIÓN :: SEQUÍA : ___|escasez|calor|desierto|nube|Causa : efecto.
CACHORRO : PERRO :: POTRO : ___|caballo|vaca|burro|jinete|Cría : adulto.
SUSURRAR : GRITAR :: TIBIO : ___|hirviente|frío|agua|templado|Va de poca a mucha intensidad.
ARQUITECTO : PLANO :: COMPOSITOR : ___|partitura|orquesta|piano|concierto|Creador : documento que hace.
ESCASO : ABUNDANTE :: EFÍMERO : ___|duradero|breve|rápido|frágil|Son antónimos.
TECLADO : COMPUTADORA :: VOLANTE : ___|automóvil|llanta|chofer|carretera|Parte con la que se controla : aparato.
JUEZ : SENTENCIA :: MÉDICO : ___|diagnóstico|enfermo|hospital|bata|Profesional : lo que dicta.`));
U('l04', 'log', 'Proposiciones y negaciones', 2, C('«Si P entonces Q» solo es falsa cuando P pasa y Q no. Su contrapositiva, «si no Q entonces no P», dice lo mismo.', 'Negación de «todos los gatos son negros»: «existe al menos un gato que no es negro»', 'La recíproca (si Q entonces P) NO es equivalente.'),
  M(`¿Cuál equivale a «si llueve, me mojo»?|Si no me mojo, no llueve|Si me mojo, llueve|Si no llueve, no me mojo|Llueve y no me mojo|Es la contrapositiva.
Negación de «todos los alumnos aprobaron»|Al menos un alumno no aprobó|Ningún alumno aprobó|Todos reprobaron|Algunos alumnos aprobaron|Basta un caso en contra.
Negación de «existe un número par que es primo»|Ningún número par es primo|Algún número par no es primo|Todos los pares son primos|Existe un impar primo|Negar «existe» da «ninguno».
Negación de «P y Q»|No P o no Q|No P y no Q|P o Q|Si P entonces no Q|Ley de De Morgan.
Negación de «P o Q»|No P y no Q|No P o no Q|P y Q|Si no P entonces Q|Ley de De Morgan.
«Si P entonces Q» es falsa solo cuando…|P es verdadera y Q es falsa|P es falsa y Q es verdadera|las dos son falsas|las dos son verdaderas|Es el único caso en que se rompe la promesa.
Todos los A son B. Algunos B son C. ¿Qué se concluye con seguridad?|Nada seguro sobre A y C|Algunos A son C|Todos los A son C|Ningún A es C|Los B que son C pueden no ser A.
Ningún pez es mamífero. La ballena es mamífero. Entonces…|La ballena no es un pez|La ballena es un pez|Algunos peces son ballenas|No se sabe|Si fuera pez no podría ser mamífero.
Negación de «si estudio, paso»|Estudio y no paso|No estudio y paso|Si no estudio, no paso|Si paso, estudio|Se niega cumpliendo lo primero y fallando lo segundo.
Solo entran quienes tienen boleto. Luis entró. Entonces…|Luis tiene boleto|Luis compró boleto hoy|Todos con boleto entraron|No se sabe si tiene boleto|«Solo entran con boleto» es: si entró, tiene boleto.`));
U('l05', 'log', 'Condición necesaria y suficiente', 2, C('P es suficiente para Q si P → Q. P es necesaria para Q si Q → P (sin P no hay Q).', 'Ser múltiplo de 4 es suficiente, pero no necesario, para ser par', '«Si y solo si» quiere decir las dos cosas.'),
  M(`Que n sea múltiplo de 6 es, para que n sea par…|suficiente, no necesaria|necesaria, no suficiente|necesaria y suficiente|ninguna de las dos|6k siempre es par, pero 4 es par y no es múltiplo de 6.
x^2 = 9 es, para que x = 3…|necesaria, no suficiente|suficiente, no necesaria|necesaria y suficiente|ninguna de las dos|x también puede ser −3.
Que un cuadrilátero tenga 4 ángulos rectos es, para que sea cuadrado…|necesaria, no suficiente|suficiente, no necesaria|necesaria y suficiente|ninguna de las dos|Un rectángulo cumple y no es cuadrado.
b^2 − 4ac > 0 es, para que ax^2 + bx + c = 0 (a ≠ 0) tenga dos raíces reales distintas…|necesaria y suficiente|necesaria, no suficiente|suficiente, no necesaria|ninguna de las dos|Es un «si y solo si».
x > 5 es, para x > 3…|suficiente, no necesaria|necesaria, no suficiente|necesaria y suficiente|ninguna de las dos|4 es mayor que 3 y no mayor que 5.
x > 2 es, para x^2 > 4…|suficiente, no necesaria|necesaria, no suficiente|necesaria y suficiente|ninguna de las dos|x = −3 cumple x^2 > 4.
Que ab = 0 es, para a = 0…|necesaria, no suficiente|suficiente, no necesaria|necesaria y suficiente|ninguna de las dos|Podría ser b = 0.
f′(a) = 0 es, para que f derivable tenga un máximo local en a…|necesaria, no suficiente|suficiente, no necesaria|necesaria y suficiente|ninguna de las dos|x^3 tiene derivada 0 en 0 y no hay máximo.
Que n sea primo es, para que n sea impar…|ninguna de las dos|suficiente, no necesaria|necesaria, no suficiente|necesaria y suficiente|2 es primo y par; 9 es impar y no primo.
a > b es, para a^3 > b^3 (reales)…|necesaria y suficiente|suficiente, no necesaria|necesaria, no suficiente|ninguna de las dos|El cubo siempre crece.`));
U('l06', 'log', 'Demostraciones y errores', 2, C('Un solo contraejemplo tira un «para todo». En una demostración falsa, busca el paso no permitido: dividir entre cero, o sacar raíz sin ±.', '«Todo primo es impar» se tira con el 2', 'Para probar por contradicción: supón lo contrario y llega a un absurdo.'),
  M(`¿Qué contraejemplo tira «n^2 + n + 41 es primo para todo n natural»?|n = 41|n = 1|n = 2|n = 5|41^2 + 41 + 41 es divisible entre 41.
¿Qué contraejemplo tira «si a > b, entonces a^2 > b^2»?|a = 1, b = −2|a = 3, b = 2|a = 2, b = 1|a = 5, b = 0|1 > −2 pero 1 < 4.
De a = b se «prueba» 2 = 1: a^2 = ab; a^2 − b^2 = ab − b^2; (a + b)(a − b) = b(a − b); a + b = b. ¿Dónde está el error?|Al dividir entre (a − b)|Al multiplicar por a|Al factorizar|Al restar b^2|a − b = 0, no se puede dividir.
De x^2 = 16 alguien concluye x = 4. ¿Qué falló?|Olvidó x = −4|Debió dividir entre 2|Está bien|x debe ser 8|Raíz cuadrada en una ecuación da ±.
Al resolver √x = x − 2 se obtiene x = 1 y x = 4. ¿Cuál es correcta?|Solo x = 4|Solo x = 1|Las dos|Ninguna|√1 = 1 pero 1 − 2 = −1.
Alguien resuelve x^2 = 5x dividiendo entre x y obtiene x = 5. ¿Qué pasó?|Perdió la solución x = 0|Está completo|Perdió x = −5|Debía obtener x = 25|Al dividir entre x se supone x ≠ 0.
Para demostrar que √2 es irracional se suele suponer que…|√2 = p/q en forma reducida|√2 es entero|√2 > 1|p y q son pares|Es por contradicción: luego sale que ambos son pares.
La suma de dos impares siempre es…|par|impar|múltiplo de 4|prima|(2a + 1) + (2b + 1) = 2(a + b + 1).
Entre tres enteros consecutivos, el producto siempre es divisible entre…|6|4|9|12|Hay al menos un par y un múltiplo de 3.
¿Cuál afirmación es verdadera para todo entero n?|n^2 + n es par|n^2 + 1 es par|n^2 − n es impar|2n + 1 es primo|n(n + 1): uno de los dos es par.
¿Qué basta para demostrar que «todos los cisnes son blancos» es falso?|Un cisne no blanco|Dos cisnes blancos|Que ningún cisne sea blanco|La mitad de cisnes negros|Un contraejemplo.`));

/* ───────────── FÍSICA ───────────── */
U('f01', 'fis', 'Unidades y vectores', 2, C('Convierte todo a metros, kilogramos y segundos antes de calcular. Un vector tiene tamaño y dirección.', '72 km/h ÷ 3.6 = 20 m/s', 'De km/h a m/s: divide entre 3.6. Al revés: multiplica.'),
  () => { const v = R(2, 12) * 5; return I(`Convierte ${dec(v * 3.6)} km/h a m/s`, v, `${dec(v * 3.6)} ÷ 3.6 = ${v}.`, dec(v * 12.96)) },
  () => { const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]); return I(`Dos fuerzas perpendiculares de ${a} N y ${b} N. ¿Magnitud de la resultante en N?`, c, `Pitágoras: √(${a * a} + ${b * b}) = ${c}.`, a + b, b - a) },
  P('¿Cuál es la unidad del SI de {x}?', '¿Qué magnitud se mide en {x}?', `fuerza|newton
energía|joule
potencia|watt
presión|pascal
carga eléctrica|coulomb
resistencia eléctrica|ohm
frecuencia|hertz
corriente eléctrica|ampere`),
  M(`¿Cuál es una magnitud vectorial?|Velocidad|Masa|Temperatura|Tiempo|Tiene dirección.
¿Cuál es una magnitud escalar?|Energía|Fuerza|Aceleración|Desplazamiento|Solo tiene tamaño.
3 500 000 en notación científica|3.5 × 10^6|35 × 10^6|3.5 × 10^5|0.35 × 10^6|Un dígito antes del punto y 6 lugares.
1 newton equivale a…|kg·m/s^2|kg·m/s|kg·m^2/s^2|kg/m|F = ma.`));
U('f02', 'fis', 'Movimiento: MRU, MRUA y caída libre', 3, C('Velocidad constante: d = vt. Con aceleración: v = v_0 + at y d = v_0t + ½at^2.', 'Desde reposo con a = 2 m/s^2 por 5 s: v = 10 m/s y d = 25 m', 'Caída libre: a = g ≈ 10 m/s^2 y no importa la masa.'),
  () => { const v = R(5, 30), t = R(2, 12); return I(`Un auto va a ${v} m/s constantes durante ${t} s. ¿Cuántos metros recorre?`, v * t, `d = vt = ${v * t}.`, v + t) },
  () => { const o = R(0, 10), a = R(1, 6), t = R(2, 8), v = o + a * t; return I(`Va a ${o} m/s y acelera a ${a} m/s^2 durante ${t} s. ¿Velocidad final en m/s?`, v, `v = ${o} + ${a}·${t} = ${v}.`, a * t + 1, o * t + a) },
  () => { const a = R(1, 5) * 2, t = R(2, 8), d = a * t * t / 2; return I(`Desde el reposo acelera a ${a} m/s^2 durante ${t} s. ¿Cuántos metros avanza?`, d, `½·${a}·${t * t} = ${d}.`, a * t, a * t * t) },
  () => { const t = R(1, 6), h = 5 * t * t; return rnd() < .5 ? I(`Una piedra cae desde el reposo durante ${t} s (g = 10 m/s^2). ¿Cuántos metros cayó?`, h, `½·10·${t * t} = ${h}.`, 10 * t) : I(`Se suelta una piedra desde ${h} m (g = 10 m/s^2). ¿Cuántos segundos tarda en llegar?`, t, `${h} = 5t^2 → t = ${t}.`, h / 10) },
  M(`Lanzas una pelota hacia arriba. En el punto más alto…|su velocidad es 0 y su aceleración es g|su velocidad y aceleración son 0|su velocidad es g|su aceleración es 0|La gravedad nunca se apaga.
En una gráfica velocidad–tiempo, el área bajo la curva es…|el desplazamiento|la aceleración|la fuerza|la masa|v × t = distancia.
En un tiro parabólico sin aire, la velocidad horizontal…|es constante|aumenta|disminuye|es cero|No hay fuerza horizontal.`));
U('f03', 'fis', 'Leyes de Newton', 3, C('1.ª: sin fuerza neta nada cambia. 2.ª: F = ma. 3.ª: a cada acción, una reacción igual y contraria.', '20 N sobre 4 kg: a = 20/4 = 5 m/s^2', 'Peso y masa no son lo mismo: peso = mg.'),
  () => { const m = R(2, 20), a = R(1, 9); return pick([() => I(`¿Qué fuerza en N acelera ${m} kg a ${a} m/s^2?`, m * a, `F = ma = ${m * a}.`, m + a), () => I(`Una fuerza neta de ${m * a} N actúa sobre ${m} kg. ¿Aceleración en m/s^2?`, a, `a = F/m = ${a}.`, m * m * a)])() },
  () => { const m = R(2, 10), f = R(5, 9) * m, r = R(1, 4) * m, a = (f - r) / m; return I(`Empujas una caja de ${m} kg con ${f} N y la fricción es de ${r} N. ¿Aceleración en m/s^2?`, a, `(${f} − ${r})/${m} = ${a}.`, f / m, (f + r) / m) },
  () => { const m = R(3, 80); return I(`¿Cuánto pesa en N una masa de ${m} kg? (g = 10 m/s^2)`, m * 10, `P = mg = ${m * 10}.`, m) },
  M(`Un autobús frena y te vas hacia adelante. ¿Qué ley lo explica?|Primera ley (inercia)|Segunda ley|Tercera ley|Ley de Hooke|Tu cuerpo quiere seguir igual.
Un cohete expulsa gas hacia abajo y sube. ¿Qué ley lo explica?|Tercera ley|Primera ley|Ley de la gravitación|Ley de Ohm|Acción y reacción.
Un libro está quieto sobre la mesa. La fuerza neta es…|cero|igual a su peso|igual a la normal|el doble de su peso|Peso y normal se cancelan.
Si la distancia entre dos masas se duplica, la fuerza gravitatoria…|se reduce a la cuarta parte|se reduce a la mitad|se duplica|no cambia|Va con 1/d^2.
Las fuerzas de acción y reacción…|actúan sobre cuerpos distintos|se cancelan en el mismo cuerpo|tienen distinta magnitud|van en la misma dirección y sentido|Por eso no se anulan.`));
U('f04', 'fis', 'Trabajo, energía y cantidad de movimiento', 3, C('Trabajo = fuerza × distancia. E. cinética = ½mv^2. E. potencial = mgh. Sin fricción, la suma no cambia.', '2 kg a 3 m/s: ½·2·9 = 9 J', 'Si la velocidad se duplica, la energía cinética se vuelve 4 veces mayor.'),
  () => { const m = R(1, 10) * 2, v = R(2, 10); return I(`¿Energía cinética en J de ${m} kg a ${v} m/s?`, m * v * v / 2, `½·${m}·${v * v} = ${m * v * v / 2}.`, m * v, m * v * v) },
  () => { const m = R(1, 12), h = R(2, 15); return I(`¿Energía potencial en J de ${m} kg a ${h} m de altura? (g = 10)`, m * h * 10, `mgh = ${m * h * 10}.`, m * h) },
  () => { const v = R(1, 5) * 10, h = v * v / 20; return I(`Lanzas una pelota hacia arriba a ${v} m/s (g = 10, sin aire). ¿Altura máxima en m?`, h, `½mv^2 = mgh → h = v^2/(2g) = ${h}.`, v, v * v / 10) },
  () => { const p = R(2, 20) * 10, t = R(2, 10); return I(`Una máquina hace ${p * t} J de trabajo en ${t} s. ¿Potencia en W?`, p, `P = W/t = ${p}.`, p * t * t) },
  () => { const m = R(1, 5), k = R(1, 4), v = R(1, 6) * (k + 1); return I(`Un carrito de ${m} kg a ${v} m/s choca y queda pegado a otro de ${m * k} kg en reposo. ¿Velocidad final en m/s?`, v / (k + 1), `${m}·${v} = ${m * (k + 1)}·v → v = ${v / (k + 1)}.`, v, v / 2) });
U('f05', 'fis', 'Fluidos', 2, C('Presión = fuerza ÷ área. En un líquido, P = densidad × g × profundidad. Arquímedes: el empuje es el peso del líquido desplazado.', 'A 10 m en agua: 1000 × 10 × 10 = 100 000 Pa', 'Flota si es menos denso que el líquido.'),
  () => { const a = R(2, 10), p = R(2, 30); return I(`Una fuerza de ${a * p} N actúa sobre ${a} m^2. ¿Presión en Pa?`, p, `P = F/A = ${p}.`, a * a * p) },
  () => { const h = R(1, 20); return I(`¿Presión del agua, en kPa, a ${h} m de profundidad? (densidad 1000 kg/m^3, g = 10)`, h * 10, `1000·10·${h} = ${h * 10000} Pa = ${h * 10} kPa.`, h) },
  () => { const k = R(2, 10), f = R(5, 30); return I(`En una prensa hidráulica el émbolo grande tiene ${k} veces el área del chico. Si empujas el chico con ${f} N, ¿qué fuerza sale en el grande?`, f * k, `Pascal: misma presión, ${f}·${k} = ${f * k} N.`, f, f + k) },
  M(`Principio que explica por qué flota un barco|Arquímedes|Pascal|Bernoulli|Newton|Empuje = peso del agua desplazada.
Principio detrás de la prensa hidráulica|Pascal|Arquímedes|Bernoulli|Torricelli|La presión se transmite igual en todo el líquido.
Donde un fluido va más rápido, su presión…|disminuye|aumenta|no cambia|se vuelve cero|Principio de Bernoulli.
Un tubo se angosta a la mitad de su área. La velocidad del agua…|se duplica|se reduce a la mitad|no cambia|se cuadruplica|A_1v_1 = A_2v_2.
Densidad es…|masa ÷ volumen|volumen ÷ masa|peso ÷ área|fuerza ÷ masa|ρ = m/V.`));
U('f06', 'fis', 'Calor y termodinámica', 2, C('Calor es energía que pasa de lo caliente a lo frío. Q = m·c·ΔT. K = °C + 273.', 'Gas a temperatura constante: si el volumen baja a la mitad, la presión se duplica', 'Mientras algo se derrite o hierve, su temperatura no cambia.'),
  () => { const c = R(-20, 100); return I(`Convierte ${c} °C a kelvin (usa 273)`, c + 273, `${c} + 273 = ${c + 273}.`, 273 - c) },
  () => { const c = R(0, 20) * 5; return I(`Convierte ${c} °C a °F`, c * 9 / 5 + 32, `${c} × 1.8 + 32 = ${c * 9 / 5 + 32}.`, c * 9 / 5, c + 32) },
  () => { const m = R(1, 10), t = R(1, 8) * 10; return I(`¿Cuántas kcal se necesitan para calentar ${m} kg de agua ${t} °C? (c = 1 kcal/kg·°C)`, m * t, `Q = mcΔT = ${m * t}.`, m + t) },
  () => { const p = R(1, 6), k = R(2, 5), v = R(1, 5) * k; return I(`Un gas ocupa ${v} L a ${p} atm. A la misma temperatura se comprime a ${v / k} L. ¿Nueva presión en atm?`, p * k, `P_1V_1 = P_2V_2: ${p}·${v} = P·${v / k}.`, p, p / k) },
  P('¿Cómo se llama la {x}?', '¿Qué describe a la {x}?', `transmisión de calor por contacto|conducción
transmisión de calor por movimiento de un fluido|convección
transmisión de calor por ondas|radiación`),
  M(`La primera ley de la termodinámica dice que…|la energía se conserva|la entropía baja|el calor va de frío a caliente|la presión es constante|ΔU = Q − W.
La segunda ley dice que en un sistema aislado la entropía…|nunca disminuye|siempre es cero|disminuye|es constante siempre|Por eso el calor no pasa solo de frío a caliente.
Paso directo de sólido a gas|sublimación|fusión|condensación|evaporación|Como el hielo seco.
Proceso a presión constante|isobárico|isotérmico|isocórico|adiabático|Bar = presión.
Proceso sin intercambio de calor|adiabático|isobárico|isotérmico|isocórico|Q = 0.`));
U('f07', 'fis', 'Electricidad y magnetismo', 3, C('Ley de Ohm: V = I·R. Potencia: P = V·I. En serie las resistencias se suman; en paralelo se suman sus inversos.', '12 V con 4 Ω: I = 3 A y P = 36 W', 'Dos resistencias iguales en paralelo dan la mitad de una.'),
  () => { const i = R(1, 10), r = R(2, 20); return pick([() => I(`¿Corriente en A si ${i * r} V pasan por ${r} Ω?`, i, `I = V/R = ${i}.`, i * r * r), () => I(`¿Voltaje si pasan ${i} A por ${r} Ω?`, i * r, `V = IR = ${i * r}.`, i + r), () => I(`Un aparato usa ${i} A a ${r * 10} V. ¿Potencia en W?`, i * r * 10, `P = VI = ${i * r * 10}.`, r * 10)])() },
  () => { const a = R(2, 20), b = R(2, 20), c = R(2, 20); return I(`Resistencias de ${a}, ${b} y ${c} Ω en serie. ¿Total en Ω?`, a + b + c, `Se suman: ${a + b + c}.`) },
  () => { const [a, b, t] = pick([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [8, 8, 4], [20, 30, 12], [5, 20, 4]]); return I(`Resistencias de ${a} Ω y ${b} Ω en paralelo. ¿Total en Ω?`, t, `${a}·${b}/(${a} + ${b}) = ${t}.`, a + b) },
  M(`Si la distancia entre dos cargas se reduce a la mitad, la fuerza eléctrica…|se cuadruplica|se duplica|se reduce a la mitad|no cambia|Ley de Coulomb: 1/d^2.
Cargas iguales…|se repelen|se atraen|no interactúan|se neutralizan|Opuestas se atraen.
Al mover un imán dentro de una bobina se produce…|una corriente inducida|luz|calor solamente|una carga permanente|Ley de Faraday.
Aparato que convierte energía mecánica en eléctrica|generador|motor|transformador|capacitor|El motor hace lo contrario.
Alrededor de un cable con corriente hay…|un campo magnético|un vacío|una carga estática|un campo gravitatorio|Lo descubrió Oersted.
Partes de un imán cortado a la mitad:|dos imanes con norte y sur|un norte y un sur separados|dos pedazos sin magnetismo|dos polos norte|No existen polos aislados.`));
U('f08', 'fis', 'Ondas, óptica y física moderna', 2, C('v = λ·f: velocidad = longitud de onda × frecuencia. Al cambiar de medio la luz se dobla: refracción.', 'Onda de 2 m y 5 Hz: v = 10 m/s', 'El sonido necesita un medio; la luz no.'),
  () => { const l = R(2, 20), f = R(2, 30); return pick([() => I(`Una onda tiene longitud ${l} m y frecuencia ${f} Hz. ¿Velocidad en m/s?`, l * f, `v = λf = ${l * f}.`, l + f), () => I(`Una onda viaja a ${l * f} m/s con frecuencia ${f} Hz. ¿Longitud de onda en m?`, l, `λ = v/f = ${l}.`, f)])() },
  () => { const f = pick([2, 4, 5, 10, 20, 50]); return { q: `¿Periodo de una onda de ${f} Hz?`, a: dec(1 / f, 3) + ' s', w: [f + ' s', dec(2 / f, 3) + ' s', dec(10 / f, 3) + ' s'], why: `T = 1/f.` } },
  P('¿Cómo se llama esto? {x}', '¿Qué es la {x}?', `la luz rebota en un espejo|reflexión
la luz se dobla al entrar al agua|refracción
la onda se abre al pasar por una rendija|difracción
la luz blanca se separa en colores|dispersión
dos ondas se suman o se cancelan|interferencia`),
  M(`El efecto Doppler explica por qué…|una sirena suena más aguda al acercarse|el cielo es azul|hay eco|la luz se refracta|La frecuencia percibida aumenta.
El efecto fotoeléctrico mostró que la luz…|se comporta como partículas|necesita un medio|es solo una onda|no tiene energía|Einstein, por eso le dieron el Nobel.
E = mc^2 relaciona…|masa y energía|fuerza y masa|calor y trabajo|carga y campo|Relatividad especial.
¿Qué onda NO viaja en el vacío?|El sonido|La luz visible|Las ondas de radio|Los rayos X|Es mecánica.
Modelo atómico con electrones en niveles de energía fijos|Bohr|Thomson|Dalton|Rutherford|1913.
Un espejo plano forma una imagen…|virtual, derecha y del mismo tamaño|real e invertida|virtual y más grande|real y más chica|Como la de tu baño.`));

/* ───────────── QUÍMICA ───────────── */
U('q01', 'qui', 'Átomo y tabla periódica', 3, C('Número atómico = protones. Masa = protones + neutrones. En un átomo neutro, electrones = protones.', 'Sodio: Z = 11 y A = 23 → 11 p, 11 e, 12 n', 'Las columnas (grupos) comparten propiedades.'),
  () => { const [e, z, a] = pick([['carbono', 6, 12], ['oxígeno', 8, 16], ['sodio', 11, 23], ['cloro', 17, 35], ['hierro', 26, 56], ['calcio', 20, 40], ['aluminio', 13, 27], ['potasio', 19, 39], ['fósforo', 15, 31]]); return I(`El ${e} tiene número atómico ${z} y número de masa ${a}. ¿Cuántos neutrones tiene?`, a - z, `${a} − ${z} = ${a - z}.`, z, a) },
  P('¿Cuál es el símbolo del {x}?', '¿Qué elemento es {x}?', `sodio|Na
potasio|K
hierro|Fe
plata|Ag
oro|Au
cobre|Cu
plomo|Pb
fósforo|P
mercurio|Hg
estaño|Sn`),
  P('¿Qué carga o característica tiene el {x}?', '¿Quién es? {x}', `protón|carga positiva, está en el núcleo
neutrón|sin carga, está en el núcleo
electrón|carga negativa, está fuera del núcleo`),
  M(`Átomos del mismo elemento con distinto número de neutrones|isótopos|iones|isómeros|alótropos|Como carbono-12 y carbono-14.
Un átomo que pierde electrones se vuelve…|catión|anión|isótopo|neutrón|Queda con carga positiva.
El elemento más electronegativo|flúor|oxígeno|cloro|sodio|Arriba a la derecha.
Los gases nobles casi no reaccionan porque…|tienen su última capa llena|son muy pesados|no tienen electrones|son metales|Son estables.
Grupo del sodio y el potasio|metales alcalinos|halógenos|gases nobles|alcalinotérreos|Grupo 1.
Grupo del cloro y el flúor|halógenos|alcalinos|gases nobles|lantánidos|Grupo 17.
¿Cuántos electrones caben máximo en el nivel 2?|8|2|18|32|2n^2 = 8.
Configuración electrónica del carbono (Z = 6)|1s^2 2s^2 2p^2|1s^2 2s^4|1s^2 2p^4|2s^2 2p^4|Se llena 1s, 2s y luego 2p.`));
U('q02', 'qui', 'Enlaces y nomenclatura', 2, C('Iónico: metal + no metal, se transfieren electrones. Covalente: no metales, se comparten. Metálico: metal con metal.', 'NaCl es iónico; H_2O es covalente polar', 'Óxido = con oxígeno. Hidróxido = con OH. Ácido = empieza con H.'),
  P('¿Cómo se llama {x}?', '¿Cuál es la fórmula del {x}?', `NaCl|cloruro de sodio
CO_2|dióxido de carbono
H_2SO_4|ácido sulfúrico
HCl|ácido clorhídrico
NaOH|hidróxido de sodio
NH_3|amoniaco
CaCO_3|carbonato de calcio
Fe_2O_3|óxido de hierro (III)
HNO_3|ácido nítrico
CaO|óxido de calcio`),
  M(`Enlace del cloruro de sodio|iónico|covalente|metálico|puente de hidrógeno|Metal con no metal.
Enlace dentro de una molécula de O_2|covalente no polar|iónico|covalente polar|metálico|Dos átomos iguales.
Enlace entre H y O dentro del agua|covalente polar|iónico|metálico|covalente no polar|El oxígeno jala más los electrones.
¿Por qué el agua hierve a temperatura alta para su tamaño?|Por los puentes de hidrógeno|Porque es iónica|Porque es muy pesada|Porque es metálica|Son fuerzas entre moléculas.
¿Qué sustancia conduce electricidad en estado sólido?|cobre|sal de mesa|azúcar|azufre|Sus electrones se mueven libres.
Número de oxidación del oxígeno en la mayoría de sus compuestos|−2|+2|−1|0|Gana 2 electrones.
Un óxido básico con agua forma…|un hidróxido|un ácido|una sal|un gas noble|CaO + H_2O → Ca(OH)_2.
Ácido + base produce…|sal + agua|óxido + agua|hidrógeno + sal|dos ácidos|Neutralización.`));
U('q03', 'qui', 'Mol, balanceo y estequiometría', 3, C('Un mol son 6.022 × 10^{23} partículas y pesa en gramos lo que dice la masa molar.', 'H_2O pesa 18 g/mol: 36 g son 2 mol', 'Primero balancea; los coeficientes son la receta en moles.'),
  () => { const [f, m] = pick([['H_2O', 18], ['CO_2', 44], ['NaOH', 40], ['O_2', 32], ['CH_4', 16], ['NH_3', 17], ['CaCO_3', 100]]), n = R(2, 8); return rnd() < .5 ? I(`¿Cuántos moles hay en ${m * n} g de ${f}? (masa molar ${m} g/mol)`, n, `${m * n} ÷ ${m} = ${n}.`, m) : I(`¿Cuántos gramos pesan ${n} mol de ${f}? (masa molar ${m} g/mol)`, m * n, `${n} × ${m} = ${m * n}.`, m + n) },
  () => { const n = R(1, 8) * 2; return I(`2H_2 + O_2 → 2H_2O. ¿Cuántos moles de O_2 se necesitan para ${n} mol de H_2?`, n / 2, `Proporción 2 a 1: ${n / 2}.`, n, n * 2) },
  () => { const n = R(1, 7) * 3; return I(`N_2 + 3H_2 → 2NH_3. Con ${n} mol de H_2 y N_2 de sobra, ¿cuántos moles de NH_3 se forman?`, n / 3 * 2, `${n} × 2/3 = ${n / 3 * 2}.`, n, n / 3) },
  () => { const v = R(1, 5), n = R(1, 6) * v; return I(`Se disuelven ${n} mol en ${v} L de solución. ¿Molaridad?`, n / v, `M = mol/L = ${n / v}.`, n * v) },
  M(`¿Cuál está balanceada?|CH_4 + 2O_2 → CO_2 + 2H_2O|CH_4 + O_2 → CO_2 + 2H_2O|CH_4 + O_2 → CO_2 + H_2O|2CH_4 + O_2 → CO_2 + H_2O|1 C, 4 H y 4 O de cada lado.
En Fe + O_2 → Fe_2O_3, los coeficientes son…|4, 3, 2|2, 3, 1|1, 1, 1|2, 1, 1|4 Fe y 6 O de cada lado.
El reactivo que se acaba primero se llama…|limitante|en exceso|catalizador|producto|Él decide cuánto se forma.
Masa molar del CO_2 (C = 12, O = 16)|44 g/mol|28 g/mol|32 g/mol|60 g/mol|12 + 32.
Volumen de 1 mol de gas a 0 °C y 1 atm|22.4 L|1 L|10 L|44.8 L|Vale para cualquier gas ideal.`));
U('q04', 'qui', 'Reacciones, ácidos, bases y redox', 2, C('pH menor que 7: ácido. 7: neutro. Mayor que 7: base. Cada punto de pH es 10 veces.', 'pH 3 es 100 veces más ácido que pH 5', 'Oxidarse es perder electrones; reducirse es ganarlos.'),
  () => { const n = R(1, 13); return I(`Si [H^+] = 10^{−${n}} M, ¿cuál es el pH?`, n, `pH = −log[H^+] = ${n}.`, 14 - n) },
  () => { const a = R(1, 5), d = R(1, 4); return { q: `¿Cuántas veces más ácida es una solución de pH ${a} que una de pH ${a + d}?`, a: '' + 10 ** d, w: ['' + d, '' + 10 * (d + 1), '' + 10 ** (d + 1), '' + 2 ** d].filter(x => x !== '' + 10 ** d), why: `Cada punto multiplica por 10: 10^{${d}}.` } },
  P('¿Qué tipo de reacción es {x}?', '¿Cuál es una reacción de {x}?', `A + B → AB|síntesis
AB → A + B|descomposición
A + BC → AC + B|sustitución simple
AB + CD → AD + CB|doble sustitución
CH_4 + 2O_2 → CO_2 + 2H_2O|combustión`),
  M(`En Zn + Cu^{2+} → Zn^{2+} + Cu, ¿quién se oxida?|Zn|Cu^{2+}|Zn^{2+}|Cu|El zinc pierde 2 electrones.
El agente oxidante es el que…|se reduce|se oxida|no cambia|pierde electrones|Le quita electrones al otro.
Un catalizador…|baja la energía de activación|aumenta la cantidad de producto|se consume|cambia el equilibrio|Acelera sin gastarse.
Una reacción que libera calor es…|exotérmica|endotérmica|isotérmica|adiabática|Exo = hacia afuera.
¿Qué NO acelera una reacción?|bajar la temperatura|triturar el sólido|aumentar la concentración|usar catalizador|Con frío hay menos choques.
Según Le Châtelier, si agregas más reactivo, el equilibrio…|se mueve hacia productos|se mueve hacia reactivos|no cambia|se detiene|Compensa el cambio.
¿Cuál es una base?|NaOH|HCl|CH_3COOH|HNO_3|Libera OH^−.`));
U('q05', 'qui', 'Química orgánica', 2, C('El carbono forma 4 enlaces. -ano: enlaces simples; -eno: doble; -ino: triple. El grupo funcional da la familia.', '-OH es alcohol; -COOH es ácido carboxílico', 'met-1, et-2, prop-3, but-4, pent-5, hex-6.'),
  P('¿Qué familia tiene el grupo {x}?', '¿Qué grupo funcional tienen los {x}?', `-OH|alcoholes
-COOH|ácidos carboxílicos
-CHO|aldehídos
-NH_2|aminas
-O-|éteres
-COO-|ésteres
-CO-|cetonas`),
  () => { const i = R(0, 5), n = i + 1, p = ['met', 'et', 'prop', 'but', 'pent', 'hex'][i]; return { q: `¿Fórmula del ${p}ano?`, a: `C_${n}H_${2 * n + 2}`.replace('C_1H', 'CH'), w: [`C_${n}H_${2 * n}`, `C_${n + 1}H_${2 * n + 4}`, `C_${n + 1}H_${2 * n + 2}`, `C_${n}H_${2 * n + 1}`].map(x => x.replace('C_1H', 'CH')), why: `Alcano: C_nH_{2n+2} con n = ${n}.` } },
  M(`Compuestos con la misma fórmula y distinta estructura|isómeros|isótopos|alótropos|polímeros|Como butano e isobutano.
Fórmula del benceno|C_6H_6|C_6H_{12}|C_6H_{14}|C_5H_{10}|Anillo aromático.
El alcohol de las bebidas es…|etanol|metanol|propanol|butanol|CH_3CH_2OH.
Hidrocarburo con triple enlace|etino|eteno|etano|propano|También llamado acetileno.
¿Cuántos enlaces forma el carbono?|4|2|3|6|Tiene 4 electrones de valencia.
El ácido del vinagre es…|ácido acético|ácido fórmico|ácido cítrico|ácido láctico|CH_3COOH.
Las proteínas son polímeros de…|aminoácidos|monosacáridos|ácidos grasos|nucleótidos|Unidos por enlaces peptídicos.
Los jabones se obtienen por…|saponificación|fermentación|destilación|oxidación|Grasa + base.`));

/* ───────────── BIOLOGÍA ───────────── */
U('b01', 'bio', 'La célula', 3, C('Procariota: sin núcleo (bacterias). Eucariota: con núcleo (animales, plantas, hongos, protistas).', 'La vegetal tiene pared celular y cloroplastos; la animal no', 'Mitocondria = energía. Ribosoma = proteínas. Núcleo = ADN.'),
  P('¿Qué hace esta parte de la célula? {x}', '¿Qué parte de la célula hace esto? {x}', `mitocondria|produce energía (ATP)
ribosoma|fabrica proteínas
núcleo|guarda el ADN
cloroplasto|hace la fotosíntesis
aparato de Golgi|empaca y envía sustancias
lisosoma|digiere desechos
membrana celular|controla lo que entra y sale
pared celular|da rigidez a la célula vegetal
retículo endoplasmático liso|fabrica lípidos`),
  M(`¿Qué célula NO tiene núcleo?|una bacteria|una neurona|una levadura|una célula de hoja|Es procariota.
Paso de agua a través de una membrana|ósmosis|difusión facilitada|endocitosis|mitosis|Va hacia donde hay más soluto.
Transporte que gasta ATP|activo|pasivo|ósmosis|difusión|Va contra el gradiente.
La teoría celular dice que…|todo ser vivo está formado por células|toda célula tiene núcleo|las células salen de la materia inerte|solo los animales tienen células|Schleiden, Schwann y Virchow.
Una célula en agua muy salada…|pierde agua y se encoge|se hincha|no cambia|se divide|Medio hipertónico.`));
U('b02', 'bio', 'Metabolismo: fotosíntesis y respiración', 2, C('Fotosíntesis: CO_2 + agua + luz → glucosa + O_2. Respiración: glucosa + O_2 → CO_2 + agua + ATP. Son contrarias.', 'Sin oxígeno, el músculo fermenta y produce ácido láctico', 'Anabolismo construye; catabolismo rompe.'),
  P('¿Dónde ocurre {x}?', '¿Qué ocurre aquí? {x}', `la glucólisis|citoplasma
el ciclo de Krebs|matriz de la mitocondria
la cadena respiratoria|membrana interna de la mitocondria
la fase luminosa de la fotosíntesis|tilacoides
el ciclo de Calvin|estroma del cloroplasto`),
  P('¿De qué están hechos los {x}?', '¿Qué moléculas están hechas de {x}?', `carbohidratos|monosacáridos
ácidos nucleicos|nucleótidos
triglicéridos|glicerol y ácidos grasos
péptidos|aminoácidos`),
  M(`Molécula que usa la célula como energía inmediata|ATP|ADN|almidón|colesterol|Adenosín trifosfato.
El oxígeno que sueltan las plantas viene de…|el agua|el CO_2|la glucosa|el suelo|Se rompe en la fase luminosa.
Las enzimas son…|proteínas que aceleran reacciones|lípidos de reserva|azúcares|hormonas|Casi todas son proteínas.
La levadura en la masa de pan produce…|CO_2 y alcohol|ácido láctico|oxígeno|metano|Fermentación alcohólica.
Reserva de azúcar en los animales|glucógeno|almidón|celulosa|quitina|En hígado y músculo.
¿Qué produce más ATP por glucosa?|la respiración aerobia|la fermentación láctica|la fermentación alcohólica|la glucólisis sola|Con oxígeno se aprovecha todo.`));
U('b03', 'bio', 'Genética', 3, C('ADN → ARN → proteína. En ADN: A con T y C con G; en ARN, U en lugar de T. Mitosis: 2 células iguales. Meiosis: 4 con la mitad.', 'Aa × Aa: 3/4 muestran el dominante y 1/4 el recesivo', 'Genotipo son las letras; fenotipo es lo que se ve.'),
  () => { const b = 'ATCG', s = Array.from({ length: 5 }, () => pick([...b])).join(''), c = { A: 'T', T: 'A', C: 'G', G: 'C' }, r = [...s].map(x => c[x]).join(''), rn = r.replace(/T/g, 'U'), k = rnd() < .5; return { q: `¿Qué hebra de ${k ? 'ADN es complementaria' : 'ARN se transcribe'} de ${s}?`, a: k ? r : rn, w: [s, [...r].reverse().join(''), k ? r.replace(/^./, x => x === 'A' ? 'G' : 'A') : rn.replace(/^./, x => x === 'A' ? 'G' : 'A'), k ? r.replace(/.$/, x => x === 'C' ? 'T' : 'C') : rn.replace(/.$/, x => x === 'C' ? 'U' : 'C')], why: `A–${k ? 'T' : 'U'}, T–A, C–G, G–C.` } },
  () => { const [c, a, w, y] = pick([['Aa × Aa, ¿qué proporción muestra el rasgo recesivo?', '1/4', ['1/2', '3/4', '0'], 'AA, Aa, Aa, aa.'], ['Aa × Aa, ¿qué proporción es heterocigota?', '1/2', ['1/4', '3/4', '1'], 'AA, Aa, Aa, aa.'], ['Aa × aa, ¿qué proporción muestra el rasgo dominante?', '1/2', ['1/4', '3/4', '1'], 'Aa, Aa, aa, aa.'], ['AA × aa, ¿qué proporción muestra el rasgo dominante?', '1', ['1/2', '3/4', '1/4'], 'Todos son Aa.']]); return { q: 'Cruza ' + c, a, w, why: y } },
  M(`La mitosis produce…|2 células iguales|4 células con la mitad de cromosomas|2 óvulos|1 célula gigante|Sirve para crecer y reparar.
Óvulos y espermatozoides se forman por…|meiosis|mitosis|fisión binaria|gemación|Tienen la mitad de cromosomas.
¿Cuántos cromosomas tiene una célula humana del cuerpo?|46|23|44|92|23 pares.
Paso de ADN a ARN mensajero|transcripción|traducción|replicación|mutación|Ocurre en el núcleo.
Paso de ARN mensajero a proteína|traducción|transcripción|replicación|meiosis|En los ribosomas.
Padre de la genética|Gregor Mendel|Charles Darwin|Louis Pasteur|James Watson|Trabajó con chícharos.
Sexo cromosómico masculino en humanos|XY|XX|XO|YY|El Y lo aporta el espermatozoide.
Un cambio en la secuencia del ADN se llama…|mutación|adaptación|fecundación|selección|Puede ser neutra, dañina o útil.`));
U('b04', 'bio', 'Evolución y biodiversidad', 2, C('Selección natural: hay variación, sobreviven más los mejor adaptados y heredan sus rasgos.', 'Bacterias resistentes: el antibiótico deja vivas a las que ya resistían', 'Especie → género → familia → orden → clase → filo → reino.'),
  P('¿A qué reino pertenece? {x}', '¿Cuál es del reino {x}?', `una bacteria|Monera
una amiba|Protista
una levadura|Fungi
un musgo|Plantae
una esponja de mar|Animalia`),
  P('¿Quién propuso esto? {x}', '¿Qué propuso {x}?', `selección natural|Darwin y Wallace
herencia de caracteres adquiridos|Lamarck
sistema binomial para nombrar especies|Linneo
refutación de la generación espontánea|Pasteur
síntesis de moléculas orgánicas en laboratorio|Miller y Urey`),
  M(`El ala de murciélago y el brazo humano son órganos…|homólogos|análogos|vestigiales|idénticos|Mismo origen, distinta función.
El ala de mariposa y el ala de ave son…|análogas|homólogas|vestigiales|heredadas del mismo ancestro|Misma función, distinto origen.
En Homo sapiens, «Homo» es…|el género|la especie|la familia|el orden|El primero va con mayúscula.
¿Qué grupo tiene pelo y glándulas mamarias?|mamíferos|aves|reptiles|anfibios|Es lo que los define.
Libro de Darwin de 1859|El origen de las especies|Principia|Systema Naturae|Micrographia|Explica la selección natural.
Formación de nuevas especies|especiación|extinción|mutación|adaptación|Suele empezar por aislamiento.
Los virus…|necesitan una célula para reproducirse|son bacterias pequeñas|tienen mitocondrias|son hongos|Por eso se discute si están vivos.
Plantas con flores y fruto|angiospermas|gimnospermas|helechos|musgos|Las gimnospermas (pinos) no tienen fruto.`));
U('b05', 'bio', 'Ecología y cuerpo humano', 2, C('La energía pasa de productores a consumidores y solo se aprovecha cerca del 10 % en cada paso.', 'Pasto → conejo → zorro: productor, consumidor primario, secundario', 'Población: misma especie. Comunidad: varias especies. Ecosistema: comunidad + ambiente.'),
  P('¿Qué relación es? {x}', '¿Cuál es un ejemplo de {x}?', `abeja y flor: las dos ganan|mutualismo
garrapata y perro: uno gana y el otro pierde|parasitismo
rémora y tiburón: uno gana y al otro le da igual|comensalismo
león y cebra: uno se come al otro|depredación
dos árboles por la misma luz|competencia`),
  P('¿Qué hace esta hormona? {x}', '¿Qué hormona hace esto? {x}', `insulina|baja el azúcar en la sangre
glucagón|sube el azúcar en la sangre
adrenalina|prepara para huir o pelear
melatonina|regula el sueño
tiroxina|regula el metabolismo`),
  () => { const e = pick([10000, 50000, 20000, 80000]), k = R(1, 3); return I(`Los productores tienen ${e} kcal. Con la regla del 10 %, ¿cuántas kcal llegan al consumidor de nivel ${k}?`, e / 10 ** k, `Se divide entre 10 en cada paso: ${e / 10 ** k}.`, e / 10 ** (k - 1), e * .9) },
  M(`¿Dónde se intercambian O_2 y CO_2?|alveolos|bronquios|tráquea|laringe|Están rodeados de capilares.
Células que transportan oxígeno|eritrocitos|leucocitos|plaquetas|neuronas|Glóbulos rojos.
Unidad que filtra la sangre en el riñón|nefrona|neurona|alveolo|hepatocito|Forma la orina.
Los descomponedores principales son…|hongos y bacterias|plantas|herbívoros|carnívoros|Regresan nutrientes al suelo.
¿Dónde se absorben casi todos los nutrientes?|intestino delgado|estómago|intestino grueso|esófago|Por las vellosidades.
Principal gas de efecto invernadero emitido por quemar combustibles|CO_2|O_2|N_2|He|Es el que más aporta la actividad humana.
Las bacterias que fijan nitrógeno viven en raíces de…|leguminosas|cactus|pinos|pastos|Como frijol y alfalfa.`));

/* ───────────── ESPAÑOL ───────────── */
U('e01', 'esp', 'Acentos y ortografía', 3, C('Aguda (última): tilde si acaba en n, s o vocal. Grave (penúltima): tilde si NO acaba en n, s o vocal. Esdrújula: siempre.', 'canción, árbol, música', 'Hiato con í o ú fuertes siempre lleva tilde: país, baúl.'),
  P('¿Qué tipo de palabra es «{x}» por su acento?', '¿Cuál palabra es {x}?', `reloj|aguda
lápiz|grave
teléfono|esdrújula
dígamelo|sobresdrújula`),
  M(`¿Cuál está bien escrita?|exámenes|examenes|exámen|éxamenes|Examen no lleva; exámenes es esdrújula.
¿Cuál está bien escrita?|joven|jóven|jovenes|jovén|Grave terminada en n; jóvenes sí lleva.
«___ quiero que ___ vengas a mi casa.»|Sí / tú|Si / tú|Sí / tu|Si / tu|Sí de afirmación y tú de persona llevan tilde.
«No sé ___ hacer ___ que me digas.»|qué / más|que / más|qué / mas|que / mas|Pregunta indirecta y cantidad.
¿Cuál lleva tilde por ser hiato?|baúl|canción|árbol|café|a-ú se separan.
«Dile que me ___ el libro.»|dé|de|dá|dée|Dé, del verbo dar.
«___ ir a la escuela, pero ___ mucho tráfico.»|Iba a / había|Iba ha / había|Iva a / avía|Iba a / habían|«Había tráfico» va en singular.
¿Cuál está bien escrita?|hubiera|ubiera|huviera|uviera|De haber.
«___ tres opciones: ___ una y vámonos.»|Hay / haz|Ahí / haz|Hay / has|Ay / has|Hay de haber; haz de hacer.
¿Cuál está bien escrita?|excelente|exelente|ecselente|escelente|Con xc.
«Quizás ___ a visitarte.»|vaya|valla|baya|balla|Vaya de ir; valla es cerca; baya es fruto.
¿Cuál es correcta?|a través|através|a travez|atravez|Dos palabras y con s.
«Es la persona ___ libro leí.»|cuyo|que su|cual|quien su|Cuyo indica posesión.`));
U('e02', 'esp', 'Partes de la oración', 3, C('El sujeto hace o recibe; el predicado dice qué pasa. El verbo concuerda con el sujeto.', '«Los perros de Ana ladran»: núcleo del sujeto, perros', 'Objeto directo: cámbialo por lo/la. Indirecto: por le.'),
  P('¿Qué clase de palabra es «{x}»?', '¿Cuál es {x}?', `rápidamente|adverbio
casa|sustantivo
correr|verbo
azul|adjetivo
desde|preposición
ellos|pronombre
porque|conjunción`),
  M(`«María compró flores.» ¿Cuál es el objeto directo?|flores|María|compró|María compró|Las compró.
«Le di un regalo a mi mamá.» ¿Cuál es el objeto indirecto?|a mi mamá|un regalo|di|yo|Le di.
«Llueve mucho hoy.» La oración es…|impersonal|con sujeto tácito|pasiva|compuesta|Nadie llueve.
«Llegaremos tarde.» ¿Cuál es el sujeto?|nosotros (tácito)|tarde|llegaremos|no tiene|Lo dice la terminación del verbo.
¿Cuál es una oración compuesta?|Estudio porque quiero pasar.|El niño juega en el parque.|Mi hermana mayor canta.|Hoy hace calor.|Tiene dos verbos conjugados.
«Fue escrita por Juan Rulfo.» La voz es…|pasiva|activa|reflexiva|impersonal|El sujeto recibe la acción.
¿Cuál tiene bien la concordancia?|La mayoría de los alumnos aprobó.|Habían muchos alumnos.|Hubieron problemas.|La gente llegaron tarde.|Haber impersonal va en singular.
Modo del verbo en «ojalá llegue»|subjuntivo|indicativo|imperativo|infinitivo|Expresa deseo.
«Había comido» está en…|antepretérito (pluscuamperfecto)|pretérito|copretérito|futuro perfecto|Pasado antes de otro pasado.
«El niño que vino ayer es mi primo.» «que vino ayer» es una subordinada…|adjetiva|sustantiva|adverbial|coordinada|Describe al niño.
«Quiero que vengas.» «que vengas» es subordinada…|sustantiva|adjetiva|adverbial|yuxtapuesta|Se cambia por «eso».`));
U('e03', 'esp', 'Vocabulario: sinónimos y antónimos', 2, C('Si no conoces la palabra, busca su raíz, su prefijo o el contexto.', 'in- niega, bene- es bien, -cida es que mata', 'Prueba cada opción dentro de la oración.'),
  P('Sinónimo de «{x}»', '¿Qué palabra significa «{x}»?', `efímero|pasajero
perspicaz|agudo
inocuo|inofensivo
prolijo|extenso y detallado
ecuánime|imparcial
exiguo|escaso
conciso|breve
arduo|difícil
nocivo|dañino
lúcido|claro de mente`),
  P('Antónimo de «{x}»', null, `benévolo|malvado
diáfano|opaco
prodigalidad|tacañería
escéptico|crédulo
altruista|egoísta
locuaz|callado
apogeo|decadencia
vetusto|nuevo`),
  P('¿Qué significa la raíz o prefijo «{x}»?', '¿Qué raíz significa «{x}»?', `bio-|vida
hidro-|agua
cardio-|corazón
crono-|tiempo
geo-|tierra
filo-|amor o afición
hiper-|exceso
hemi-|mitad
poli-|muchos`));
U('e04', 'esp', 'Conectores y puntuación', 3, C('El conector dice la relación: sin embargo (contraste), por lo tanto (consecuencia), además (suma), aunque (concesión).', '«Estudió mucho; sin embargo, reprobó.»', 'Nunca pongas coma entre el sujeto y el verbo.'),
  P('¿Qué relación marca «{x}»?', '¿Qué conector marca {x}?', `sin embargo|contraste
por lo tanto|consecuencia
además|suma de ideas
porque|causa
por ejemplo|ejemplificación
en resumen|cierre o conclusión
siempre y cuando|condición`),
  M(`«Llovía a cántaros; ___, salimos a correr.»|no obstante|por lo tanto|es decir|además|Hay contraste.
«No estudió, ___ reprobó.»|así que|aunque|pero|sin embargo|Es consecuencia.
¿Cuál está bien puntuada?|Mi hermano, que vive en Puebla, vendrá mañana.|Mi hermano que vive en Puebla, vendrá mañana.|Mi hermano, vendrá mañana.|Mi hermano que, vive en Puebla vendrá mañana.|La aclaración va entre dos comas.
¿Cuál está bien puntuada?|Compré pan, leche, huevos y queso.|Compré, pan, leche, huevos y queso.|Compré pan, leche, huevos, y, queso.|Compré: pan leche huevos y queso.|Comas para enumerar, no antes de «y».
«Trajo todo lo necesario ___ agua, comida y ropa.» ¿Qué signo va?|dos puntos|punto y coma|coma|punto|Anuncian la enumeración.
¿Cuál tiene coma de vocativo bien puesta?|Ana, ven a comer.|Ana ven, a comer.|Ana ven a, comer.|Ana ven a comer,|Se separa a quien le hablas.
El punto y coma se usa para…|separar oraciones largas relacionadas|terminar un texto|preguntar|citar palabras textuales|Es pausa mayor que la coma.
¿Cuál redacción es más clara?|Vi a tu hermano cuando yo salía del cine.|Vi a tu hermano saliendo del cine.|Tu hermano saliendo del cine vi.|Vi saliendo a tu hermano del cine yo.|Las otras no dejan claro quién salía.
Elimina la redundancia: «Subió para arriba a su cuarto personal.»|Subió a su cuarto.|Subió arriba a su cuarto personal.|Subió para arriba a su cuarto.|Para arriba subió a su cuarto.|Subir ya es hacia arriba.`));
U('e05', 'esp', 'Comprensión de lectura', 3, C('Primero la idea principal: ¿de qué habla y qué dice de eso? Lo demás son apoyos.', 'Inferir es concluir algo que el texto no dice pero sí sostiene', 'La respuesta correcta se puede señalar con el dedo en el texto.'),
  M(`Las abejas no solo hacen miel. Al buscar néctar llevan polen de flor en flor y permiten que se formen frutos. Sin ellas, buena parte de los cultivos daría menos.¶¿Cuál es la idea principal?|Las abejas son clave para que haya frutos y cultivos|Las abejas hacen miel|El néctar es dulce|Los cultivos están desapareciendo|Lo de la miel es solo la entrada.
Las abejas no solo hacen miel. Al buscar néctar llevan polen de flor en flor y permiten que se formen frutos. Sin ellas, buena parte de los cultivos daría menos.¶¿Qué se infiere?|Proteger a las abejas ayuda a producir alimentos|La miel es el alimento principal|Las flores no necesitan polen|Todos los cultivos dependen solo de abejas|El texto dice «buena parte», no todos.
Tomás llegó, dejó la mochila sin decir nada y cerró la puerta despacio. Su mamá guardó el pastel en el refrigerador y apagó las velas.¶¿Qué se infiere?|Esperaban festejar algo y Tomás viene mal|A Tomás no le gusta el pastel|La mamá está enojada|Tomás cumple años mañana|Había velas y él no quiso hablar.
Tomás llegó, dejó la mochila sin decir nada y cerró la puerta despacio. Su mamá guardó el pastel en el refrigerador y apagó las velas.¶El tono del texto es…|melancólico|festivo|irónico|científico|Silencio y una celebración que no ocurre.
Durante años se creyó que el cerebro adulto no cambiaba. Hoy se sabe que forma conexiones nuevas al aprender, aunque más despacio que en la infancia.¶¿Qué relación marca «aunque»?|Limita lo que se acaba de decir|Da la causa|Da un ejemplo|Repite la idea|Es concesión: sí cambia, pero más lento.
Durante años se creyó que el cerebro adulto no cambiaba. Hoy se sabe que forma conexiones nuevas al aprender, aunque más despacio que en la infancia.¶¿Con qué enunciado estaría de acuerdo el autor?|Un adulto puede aprender cosas nuevas|Solo los niños aprenden|El cerebro adulto no cambia|Aprender daña las conexiones|Dice que forma conexiones nuevas.
La ciudad presume sus nuevas ciclovías. Lo que no presume es que tres de cada cuatro terminan de golpe en una avenida sin protección.¶La actitud del autor es…|crítica|entusiasta|neutral|nostálgica|Contrasta lo que se presume con la realidad.
La ciudad presume sus nuevas ciclovías. Lo que no presume es que tres de cada cuatro terminan de golpe en una avenida sin protección.¶«De golpe» significa aquí…|repentinamente|con violencia|poco a poco|por accidente|Se acaban sin aviso.
El vidrio parece sólido, y lo es, pero sus átomos están desordenados como los de un líquido. Por eso se le llama sólido amorfo.¶¿Por qué se le llama amorfo?|Porque sus átomos no tienen un orden regular|Porque fluye como agua|Porque no tiene forma|Porque es frágil|Lo explica la frase anterior.
El vidrio parece sólido, y lo es, pero sus átomos están desordenados como los de un líquido. Por eso se le llama sólido amorfo.¶El propósito del texto es…|explicar|convencer|entretener|dar instrucciones|Es expositivo.
Un estudio encontró que quienes desayunan sacan mejores notas. Eso no prueba que el desayuno las cause: tal vez quienes desayunan también duermen más.¶¿Qué error quiere evitar el autor?|Confundir correlación con causa|Usar pocos datos|Citar mal|Generalizar a otros países|Propone otra explicación posible.`));
U('e06', 'esp', 'Tipos de texto y funciones de la lengua', 2, C('Pregúntate qué quiere el texto: informar, convencer, contar, expresar o dar instrucciones.', '«¡Qué frío!» expresa: función emotiva. «Cierra la puerta» busca que hagas algo: apelativa.', 'Metalingüística: la lengua habla de la lengua.'),
  P('¿Qué función de la lengua hay en {x}?', '¿Dónde hay función {x}?', `«El agua hierve a 100 °C a nivel del mar.»|referencial
«¡Qué alegría verte!»|emotiva
«Compra hoy mismo.»|apelativa
«¿Bueno? ¿Me escuchas?»|fática
«Mesa es un sustantivo.»|metalingüística
«La luna vino a la fragua con su polisón.»|poética`),
  P('¿Qué texto tiene este propósito? {x}', '¿Para qué sirve {x}?', `convencer con argumentos|un artículo de opinión
decir cómo se hace algo|un instructivo
informar un hecho reciente|una nota periodística
defender una idea personal con reflexión|un ensayo
resumir y valorar un libro|una reseña
contar una historia breve inventada|un cuento`),
  M(`Parte del ensayo donde se presenta la tesis|introducción|desarrollo|conclusión|bibliografía|Ahí dices qué vas a defender.
Copiar ideas de otro sin decirlo es…|plagio|paráfrasis|cita|resumen|Aunque cambies palabras hay que dar crédito.
Decir lo mismo con tus palabras, dando crédito, es…|paráfrasis|plagio|cita textual|hipótesis|La cita textual va entre comillas.
Un resumen debe…|conservar solo las ideas principales|incluir tu opinión|agregar datos nuevos|copiar todos los ejemplos|La opinión va en la reseña.`));

/* ───────────── LITERATURA ───────────── */
U('t01', 'lit', 'Géneros y figuras retóricas', 3, C('Lírico expresa emociones, narrativo cuenta, dramático se representa.', '«Tus ojos son dos luceros» es metáfora; «como dos luceros» es símil', 'Si ves «como», casi seguro es símil.'),
  P('¿Qué figura hay en «{x}»?', '¿Dónde hay {x}?', `tus dientes son perlas|metáfora
fuerte como un roble|símil
el viento susurraba mi nombre|prosopopeya o personificación
te lo dije un millón de veces|hipérbole
un silencio ensordecedor|oxímoron
¡bum! cayó la puerta|onomatopeya
del monte en la ladera por mi mano plantado|hipérbaton`),
  P('¿Qué es {x}?', '¿Cómo se llama? {x}', `el soneto|poema de 14 versos
la novela|narración larga en prosa
la tragedia|obra dramática de final fatal
la fábula|relato corto con moraleja
la epopeya|poema largo de hazañas heroicas
la comedia|obra dramática de tono alegre
la elegía|poema que lamenta una muerte`),
  M(`Narrador que sabe todo, hasta lo que piensan los personajes|omnisciente|protagonista|testigo|lírico|Tercera persona.
Versos de 11 sílabas|endecasílabos|octosílabos|alejandrinos|heptasílabos|Los alejandrinos tienen 14.
Rima en que coinciden vocales y consonantes|consonante|asonante|libre|blanca|En la asonante solo coinciden vocales.
Momento de mayor tensión de un relato|clímax|planteamiento|desenlace|prólogo|Va antes del desenlace.`));
U('t02', 'lit', 'Corrientes literarias', 2, C('Cada corriente reacciona contra la anterior: orden (Neoclasicismo) → emoción (Romanticismo) → realidad (Realismo) → belleza (Modernismo) → ruptura (Vanguardias).', 'Don Quijote: Siglo de Oro', 'Palabras clave: razón, sentimiento, retrato social, musicalidad, experimento.'),
  P('¿Qué busca o qué caracteriza al {x}?', '¿Qué corriente es? {x}', `Romanticismo|emoción, libertad y naturaleza
Realismo|retrato fiel de la sociedad
Naturalismo|el ambiente y la herencia determinan a la persona
Modernismo|musicalidad, exotismo y belleza
Barroco|adorno, contraste y complejidad
Neoclasicismo|razón, orden y enseñanza
Surrealismo|los sueños y el inconsciente
Realismo mágico|lo fantástico contado como cotidiano`),
  P('¿Quién escribió {x}?', '¿Qué obra es de {x}?', `La Ilíada|Homero
Don Quijote de la Mancha|Miguel de Cervantes
Hamlet|William Shakespeare
La divina comedia|Dante Alighieri
Madame Bovary|Gustave Flaubert
Crimen y castigo|Fiódor Dostoievski
La metamorfosis|Franz Kafka
Fausto|Goethe
Edipo rey|Sófocles
Los miserables|Victor Hugo`));
U('t03', 'lit', 'Autores de México y Latinoamérica', 3, C('Une autor con obra: es lo que más preguntan.', 'Juan Rulfo: Pedro Páramo y El llano en llamas', 'Boom latinoamericano: García Márquez, Cortázar, Vargas Llosa y Fuentes.'),
  P('¿Quién escribió {x}?', '¿Qué obra es de {x}?', `Pedro Páramo|Juan Rulfo
El laberinto de la soledad|Octavio Paz
Los de abajo|Mariano Azuela
La muerte de Artemio Cruz|Carlos Fuentes
Primero sueño|Sor Juana Inés de la Cruz
Cien años de soledad|Gabriel García Márquez
Rayuela|Julio Cortázar
Ficciones|Jorge Luis Borges
Balún Canán|Rosario Castellanos
Azul…|Rubén Darío
La ciudad y los perros|Mario Vargas Llosa
Santa|Federico Gamboa
El Periquillo Sarniento|José Joaquín Fernández de Lizardi
Las batallas en el desierto|José Emilio Pacheco
La casa de los espíritus|Isabel Allende`),
  M(`Único mexicano con el Nobel de Literatura|Octavio Paz|Juan Rulfo|Carlos Fuentes|Alfonso Reyes|En 1990.
El pueblo de Pedro Páramo se llama…|Comala|Macondo|Santa María|Ixtepec|Macondo es de García Márquez.
Los de abajo pertenece a…|la novela de la Revolución|el Modernismo|el Barroco|la Onda|Azuela fue médico villista.
Nezahualcóyotl fue poeta de…|la literatura náhuatl|la Colonia|el Modernismo|la Independencia|Gobernó Texcoco.
Primera poeta latinoamericana con el Nobel (1945)|Gabriela Mistral|Alfonsina Storni|Sor Juana|Rosario Castellanos|Chilena.
Iniciador del Modernismo hispanoamericano|Rubén Darío|Pablo Neruda|César Vallejo|José Martí|Con Azul…, de 1888.`));

/* ───────────── HISTORIA ───────────── */
U('h01', 'his', 'México prehispánico', 3, C('Preclásico: olmecas. Clásico: Teotihuacan, mayas, zapotecas. Posclásico: toltecas, mexicas.', 'Los olmecas son la «cultura madre»: cabezas colosales en el Golfo', 'La Triple Alianza: Tenochtitlan, Texcoco y Tlacopan.'),
  P('¿Con qué se relaciona la cultura {x}?', '¿Qué cultura es? {x}', `olmeca|cabezas colosales
maya|Palenque y el uso del cero
zapoteca|Monte Albán
mexica|Tenochtitlan
tolteca|Atlantes de Tula
teotihuacana|Pirámide del Sol
totonaca|El Tajín
purépecha|Tzintzuntzan`),
  D(`Fundación de Tenochtitlan|1325
Cortés llega a Tenochtitlan|1519
Caída de Tenochtitlan|1521
Colón llega a América|1492`),
  M(`Las chinampas eran…|islotes para cultivar|templos|mercados|barcos de guerra|Todavía hay en Xochimilco.
Dios mexica de la guerra|Huitzilopochtli|Tláloc|Quetzalcóatl|Xipe Tótec|Tláloc es el de la lluvia.
Las guerras floridas servían para…|capturar prisioneros para sacrificio|sembrar flores|conquistar España|comerciar cacao|Eran pactadas.
Último tlatoani mexica|Cuauhtémoc|Moctezuma II|Cuitláhuac|Ahuízotl|Capturado en 1521.
Comerciantes mexicas de larga distancia|pochtecas|macehuales|calpullis|pipiltin|También eran espías.`));
U('h02', 'his', 'Nueva España e Independencia', 3, C('Colonia: 1521–1821. Causas: descontento criollo, reformas borbónicas e invasión de Napoleón a España.', 'Hidalgo inicia, Morelos organiza, Guerrero resiste, Iturbide consuma', 'Inicio 16 sep 1810; consumación 27 sep 1821.'),
  D(`Grito de Dolores|1810
Muerte de Hidalgo|1811
Sentimientos de la Nación|1813
Constitución de Apatzingán|1814
Muerte de Morelos|1815
Consumación de la Independencia|1821
Primera Constitución federal|1824
Expulsión de los jesuitas|1767`),
  P('¿Qué hizo {x}?', '¿Quién fue? {x}', `Miguel Hidalgo|inició la lucha y abolió la esclavitud en Guadalajara
José María Morelos|escribió los Sentimientos de la Nación
Vicente Guerrero|mantuvo la guerrilla en el sur
Agustín de Iturbide|firmó el Plan de Iguala y fue emperador
Josefa Ortiz de Domínguez|avisó que la conspiración había sido descubierta
Guadalupe Victoria|fue el primer presidente`),
  P('En la Colonia, ¿qué era {x}?', '¿Cómo se llamaba en la Colonia? {x}', `la encomienda|indígenas a cargo de un español a cambio de evangelizarlos
el virrey|representante del rey
la alhóndiga|almacén de granos
el diezmo|pago de la décima parte a la Iglesia
un criollo|hijo de españoles nacido en América
un peninsular|español nacido en España
la hacienda|gran propiedad agrícola`));
U('h03', 'his', 'México en el siglo XIX', 3, C('Pelea entre federalistas y centralistas, luego liberales y conservadores. Se pierde medio territorio en 1848.', 'Reforma: leyes Juárez, Lerdo e Iglesias quitan poder a la Iglesia y al ejército', 'Constitución de 1857 = liberal. Porfiriato = 1876–1911.'),
  D(`Independencia de Texas|1836
Guerra de los Pasteles|1838
Inicio de la guerra con Estados Unidos|1846
Tratado de Guadalupe Hidalgo|1848
Plan de Ayutla|1854
Constitución liberal|1857
Batalla de Puebla|1862
Maximiliano llega a México|1864
Fusilamiento de Maximiliano|1867
Muerte de Juárez|1872
Porfirio Díaz llega al poder|1876`),
  P('¿Qué ordenó la {x}?', '¿Qué ley fue? {x}', `Ley Juárez|quitó fueros a militares y clero
Ley Lerdo|obligó a vender bienes de la Iglesia
Ley Iglesias|reguló los cobros de las parroquias`),
  M(`Los federalistas querían…|estados con autonomía|todo el poder en la capital|un rey europeo|unirse a España|Los centralistas, lo contrario.
¿Qué país puso a Maximiliano en el trono?|Francia|España|Inglaterra|Estados Unidos|Con Napoleón III.
General mexicano en la Batalla de Puebla|Ignacio Zaragoza|Porfirio Díaz|Santa Anna|Mariano Escobedo|5 de mayo.
Lema del Porfiriato|Orden y progreso|Tierra y libertad|Sufragio efectivo|Religión y fueros|Ideas positivistas.
La guerra de Reforma enfrentó a…|liberales y conservadores|villistas y zapatistas|criollos y peninsulares|México y Francia|1858 a 1861.
Presidente más veces y muy ligado a la pérdida de Texas|Antonio López de Santa Anna|Benito Juárez|Valentín Gómez Farías|Ignacio Comonfort|Fue derrotado en San Jacinto.`));
U('h04', 'his', 'Revolución y México contemporáneo', 3, C('Madero contra Díaz (1910) → Huerta traiciona (1913) → Carranza y la Constitución (1917) → Cárdenas nacionaliza el petróleo (1938).', 'Artículo 3 educación, 27 tierra, 123 trabajo', 'Zapata = Plan de Ayala y tierra. Villa = División del Norte.'),
  D(`Inicia la Revolución mexicana|1910
Plan de Ayala|1911
Decena Trágica|1913
Constitución actual de México|1917
Muerte de Zapata|1919
Inicia la Guerra Cristera|1926
Fundación del PNR|1929
Expropiación petrolera|1938
Voto federal de las mujeres en México|1953
Matanza de Tlatelolco|1968
Entra en vigor el TLCAN|1994
Alternancia: gana el PAN la presidencia|2000`),
  P('¿Con qué se relaciona {x}?', '¿Quién se relaciona con esto? {x}', `Francisco I. Madero|Plan de San Luis
Emiliano Zapata|Plan de Ayala
Venustiano Carranza|Plan de Guadalupe
Francisco Villa|División del Norte
Victoriano Huerta|traición en la Decena Trágica
Lázaro Cárdenas|expropiación petrolera
Plutarco Elías Calles|Guerra Cristera y fundación del PNR
José Vasconcelos|creación de la SEP`),
  M(`Artículo de la Constitución de 1917 sobre educación|3|27|123|130|Laica, gratuita y obligatoria.
Artículo sobre derechos de los trabajadores|123|3|27|1|El 27 es sobre la tierra.
«Milagro mexicano» se refiere a…|crecimiento económico entre 1940 y 1970|la Independencia|el descubrimiento de plata|el fin de la Revolución|También llamado desarrollo estabilizador.
El EZLN se levantó el mismo día que entró…|el TLCAN|el Pacto por México|la expropiación|el Plan de Ayala|1 de enero de 1994, en Chiapas.`));
U('h05', 'his', 'Del mundo antiguo al Renacimiento', 2, C('Antigua → Media (desde la caída de Roma, 476) → Moderna (desde la caída de Constantinopla, 1453) → Contemporánea (desde 1789).', 'Feudalismo: rey, nobles, clero y siervos', 'Renacimiento: el ser humano al centro (humanismo).'),
  P('¿Qué aportó o distinguió a {x}?', '¿Qué civilización? {x}', `Mesopotamia|escritura cuneiforme y Código de Hammurabi
Egipto|papiro y pirámides a orillas del Nilo
Atenas|la democracia
Esparta|sociedad militar
Roma|derecho y acueductos
Fenicia|alfabeto y comercio marítimo
China|pólvora, brújula y papel`),
  D(`Caída del Imperio romano de Occidente|476
Inicia la primera cruzada|1096
Carta Magna inglesa|1215
Caída de Constantinopla|1453
Lutero publica sus 95 tesis|1517
Llega la peste negra a Europa|1347`),
  M(`Artista de la Mona Lisa|Leonardo da Vinci|Miguel Ángel|Rafael|Botticelli|También ingeniero.
Inventor de la imprenta de tipos móviles en Europa|Gutenberg|Galileo|Copérnico|Erasmo|Hacia 1450.
Propuso que la Tierra gira alrededor del Sol|Copérnico|Ptolomeo|Aristóteles|Santo Tomás|Teoría heliocéntrica.
La Reforma protestante la inició…|Martín Lutero|Ignacio de Loyola|Enrique VIII|Juan Calvino|Contra la venta de indulgencias.
En el feudalismo, el siervo…|trabajaba la tierra del señor|era dueño del castillo|elegía al rey|era comerciante libre|A cambio de protección.`));
U('h06', 'his', 'Revoluciones: siglos XVIII y XIX', 3, C('Ilustración (razón) → independencia de EE. UU. (1776) → Revolución francesa (1789) → Napoleón → Revolución industrial.', 'Montesquieu: división de poderes. Rousseau: soberanía del pueblo', 'Industrial: vapor, textiles, Inglaterra.'),
  D(`Independencia de Estados Unidos|1776
Inicia la Revolución francesa|1789
Napoleón se corona emperador|1804
Batalla de Waterloo|1815
Manifiesto comunista|1848
Inicia la guerra civil de EE. UU.|1861
Unificación alemana|1871
Conferencia de Berlín: reparto de África|1884`),
  P('¿Qué defendió {x}?', '¿Quién defendió esto? {x}', `Montesquieu|división de poderes
Rousseau|contrato social y soberanía popular
Voltaire|tolerancia y libertad de expresión
Adam Smith|libre mercado
Karl Marx|lucha de clases
John Locke|derechos naturales: vida, libertad y propiedad`),
  M(`¿Dónde empezó la Revolución industrial?|Inglaterra|Francia|Alemania|Estados Unidos|Tenía carbón, hierro y capital.
Máquina símbolo de la primera Revolución industrial|la de vapor|el motor eléctrico|la computadora|el avión|Mejorada por James Watt.
Toma que marca el inicio de la Revolución francesa|la Bastilla|Versalles|el Louvre|Notre Dame|14 de julio de 1789.
Lema de la Revolución francesa|Libertad, igualdad, fraternidad|Orden y progreso|Pan y paz|Tierra y libertad|Hoy es lema de Francia.
El imperialismo del siglo XIX buscaba…|materias primas y mercados|la independencia de colonias|la paz mundial|abolir la industria|África y Asia fueron repartidas.`));
U('h07', 'his', 'El mundo en el siglo XX', 3, C('1.ª Guerra (1914–18) → Revolución rusa (1917) → crisis de 1929 → fascismos → 2.ª Guerra (1939–45) → Guerra Fría → cae la URSS (1991).', 'Eje: Alemania, Italia y Japón. Aliados: Reino Unido, URSS, EE. UU., Francia', 'Guerra Fría: capitalismo contra comunismo sin choque directo.'),
  D(`Inicia la Primera Guerra Mundial|1914
Revolución rusa|1917
Tratado de Versalles|1919
Gran Depresión: cae la bolsa|1929
Hitler llega al poder|1933
Inicia la Segunda Guerra Mundial|1939
Bombas atómicas y fin de la guerra|1945
Revolución cubana triunfa|1959
Crisis de los misiles|1962
Llegada a la Luna|1969
Cae el Muro de Berlín|1989
Desaparece la URSS|1991`),
  M(`Detonante de la Primera Guerra Mundial|asesinato de Francisco Fernando|invasión a Polonia|ataque a Pearl Harbor|caída de la bolsa|En Sarajevo.
Detonante de la Segunda Guerra Mundial en Europa|invasión a Polonia|asesinato en Sarajevo|Pearl Harbor|Guerra civil española|1 de septiembre de 1939.
¿Qué hizo entrar a EE. UU. a la Segunda Guerra?|el ataque a Pearl Harbor|la caída de París|el Día D|Hiroshima|Diciembre de 1941.
Líder de la Revolución rusa de octubre|Lenin|Stalin|Trotski|el zar Nicolás II|Stalin gobernó después.
Alianza militar occidental en la Guerra Fría|OTAN|Pacto de Varsovia|ONU|Eje|El Pacto de Varsovia era el soviético.
Plan de EE. UU. para reconstruir Europa|Marshall|Schlieffen|Truman|Monroe|1948.
Reformas de Gorbachov|perestroika y glásnost|New Deal|Gran Salto Adelante|Solución Final|Apertura económica y política.
El apartheid ocurrió en…|Sudáfrica|India|Nigeria|Egipto|Mandela luchó contra él.`));

/* ───────────── GEOGRAFÍA ───────────── */
U('g01', 'geo', 'La Tierra y los mapas', 2, C('Latitud: norte–sur desde el ecuador. Longitud: este–oeste desde Greenwich. Cada 15° de longitud es 1 hora.', 'Escala 1:50 000: 1 cm en el mapa son 500 m', 'Rotación = día y noche. Traslación e inclinación = estaciones.'),
  () => { const e = pick([10000, 25000, 50000, 100000, 200000]), c = R(2, 12); return { q: `En un mapa a escala 1:${e.toLocaleString('en-US').replace(/,/g, ' ')}, dos pueblos están a ${c} cm. ¿Distancia real?`, a: dec(e * c / 1e5, 3) + ' km', w: [dec(e * c / 1e4, 3) + ' km', dec(e * c / 1e6, 4) + ' km', dec(e * c / 1e5 * 2, 3) + ' km'], why: `${c} × ${e} cm = ${e * c} cm = ${dec(e * c / 1e5, 3)} km.` } },
  () => { const h = R(1, 9), k = R(1, 6); return I(`Dos ciudades están separadas ${k * 15}° de longitud. ¿Cuántas horas de diferencia hay?`, k, `${k * 15} ÷ 15 = ${k}.`, k * 15) },
  P('¿Qué es {x}?', '¿Cómo se llama? {x}', `el manto|capa entre la corteza y el núcleo
la corteza|capa más externa y delgada de la Tierra
la litosfera|capa rígida dividida en placas
la troposfera|capa de aire donde ocurre el clima
el epicentro|punto de la superficie sobre el origen de un sismo
la estratosfera|capa donde está el ozono`),
  M(`Las estaciones del año se deben a…|la inclinación del eje y la traslación|la distancia al Sol|la rotación|la Luna|Por eso son opuestas en cada hemisferio.
Placas que chocan pueden formar…|montañas|dorsales oceánicas|desiertos|deltas|Como el Himalaya.
El trópico de Cáncer está en la latitud…|23.5° N|23.5° S|0°|66.5° N|Cruza México.`));
U('g02', 'geo', 'Geografía de México', 3, C('32 entidades. Limita con EE. UU., Guatemala y Belice. Sierras Madre Oriental, Occidental y del Sur, y el Eje Neovolcánico.', 'Pico de Orizaba (Citlaltépetl): la montaña más alta', 'Placa de Cocos bajo la Norteamericana: sismos en el Pacífico.'),
  P('¿Cuál es la capital de {x}?', '¿De qué estado es capital {x}?', `Jalisco|Guadalajara
Estado de México|Toluca
Quintana Roo|Chetumal
Guerrero|Chilpancingo
Veracruz|Xalapa
Coahuila|Saltillo
Baja California|Mexicali
Tamaulipas|Ciudad Victoria
Chiapas|Tuxtla Gutiérrez
Sinaloa|Culiacán
Morelos|Cuernavaca
Michoacán|Morelia
Hidalgo|Pachuca
Nuevo León|Monterrey`),
  M(`Montaña más alta de México|Pico de Orizaba|Popocatépetl|Nevado de Toluca|Iztaccíhuatl|Unos 5 600 m.
Río que es frontera con Estados Unidos|Bravo|Usumacinta|Lerma|Balsas|El Usumacinta y el Suchiate van con Guatemala.
Lago más grande de México|Chapala|Pátzcuaro|Xochimilco|Cuitzeo|En Jalisco y Michoacán.
Estado más grande por superficie|Chihuahua|Sonora|Coahuila|Durango|Unos 247 000 km².
Estado más pequeño|Tlaxcala|Morelos|Aguascalientes|Colima|Sin contar la CDMX.
Los sismos en la costa del Pacífico se deben a la placa…|de Cocos|del Caribe|Africana|de Nazca|Se mete bajo la Norteamericana.
Vegetación típica de la península de Yucatán y Chiapas|selva|matorral|bosque de coníferas|pradera|Clima cálido con lluvias.`));
U('g03', 'geo', 'Población, economía y mundo', 2, C('Primario: extrae (campo, minas, pesca). Secundario: transforma (industria). Terciario: servicios.', 'Densidad = habitantes ÷ km^2', 'IDH mide salud, educación e ingreso.'),
  () => { const d = R(2, 40) * 10, a = R(2, 20); return I(`Una región de ${a} km^2 tiene ${d * a} habitantes. ¿Densidad en hab/km^2?`, d, `${d * a} ÷ ${a} = ${d}.`, d * 10) },
  P('¿A qué sector pertenece {x}?', '¿Qué actividad es del sector {x}?', `la pesca|primario
armar autos|secundario
dar clases|terciario`),
  P('¿Cuál es la capital de {x}?', '¿De qué país es capital {x}?', `Australia|Canberra
Canadá|Ottawa
Brasil|Brasilia
Turquía|Ankara
Egipto|El Cairo
Japón|Tokio
Argentina|Buenos Aires
Marruecos|Rabat
Sudán|Jartum
Suiza|Berna`),
  M(`Río más caudaloso del mundo|Amazonas|Nilo|Misisipi|Yangtsé|El Nilo compite en longitud.
Desierto cálido más grande|Sahara|Gobi|Atacama|Sonora|En el norte de África.
Océano más grande|Pacífico|Atlántico|Índico|Ártico|Cubre cerca de un tercio del planeta.
País más poblado desde 2023, según la ONU|India|China|Estados Unidos|Indonesia|Superó a China.
Cuando nace mucha gente y muere poca, la pirámide de población tiene…|base ancha|base angosta|forma de urna|la punta más ancha|Población joven.
Un recurso renovable es…|la energía solar|el petróleo|el carbón|el uranio|No se agota al usarlo.
Dejar el campo para ir a la ciudad es migración…|rural-urbana|urbana-rural|internacional|pendular|Fue muy fuerte en el siglo XX.`));

/* ───────────── INGLÉS ───────────── */
U('i01', 'ing', 'Presente: to be, do y does', 3, C('He, she, it llevan -s en presente. Para preguntar o negar usa do / does y el verbo queda normal.', 'She works here. Does she work here? She doesn’t work here.', 'La -s solo va una vez: si está en does, ya no va en el verbo.'),
  M(`She ___ to school every day.|goes|go|going|gone|Tercera persona.
___ they like music?|Do|Does|Are|Is|They usa do.
He ___ like coffee.|doesn’t|don’t|isn’t|not|He + doesn’t.
Where ___ your brother live?|does|do|is|are|Your brother = he.
I ___ studying right now.|am|is|are|do|Presente continuo.
There ___ three books on the table.|are|is|be|has|Plural.
My parents ___ teachers.|are|is|am|be|Plural.
She doesn’t ___ meat.|eat|eats|eating|ate|Después de doesn’t, verbo normal.
___ is that man? He’s my uncle.|Who|What|Where|Which|Pregunta por persona.
This is my sister. ___ name is Ana.|Her|His|She|Their|Posesivo de she.
Look! It ___.|is raining|rains|rain|raining|Pasa ahora mismo.
How ___ apples do you want?|many|much|long|often|Apples se cuenta.`),
  P('¿Qué significa «{x}»?', '¿Cómo se dice «{x}» en inglés?', `to improve|mejorar
to achieve|lograr
to increase|aumentar
to avoid|evitar
to allow|permitir
to require|requerir
to develop|desarrollar
to find out|averiguar
to choose|elegir
to deal with|encargarse de`));
U('i02', 'ing', 'Pasado', 3, C('Regulares: -ed. Irregulares: hay que saberlos. Pregunta y negación con did y el verbo normal.', 'I went. Did you go? I didn’t go.', 'Was/were + -ing: lo que estaba pasando cuando algo ocurrió.'),
  P('¿Pasado de «{x}»?', '¿De qué verbo es pasado «{x}»?', `go|went
buy|bought
think|thought
take|took
write|wrote
teach|taught
bring|brought
choose|chose
begin|began
fall|fell
catch|caught
lose|lost`),
  M(`I ___ TV when you called.|was watching|watched|am watching|have watched|Acción en curso interrumpida.
Did you ___ the movie?|see|saw|seen|seeing|Después de did, verbo normal.
They ___ at home yesterday.|weren’t|wasn’t|didn’t|aren’t|Estar en pasado, plural.
We didn’t ___ any money.|have|had|has|having|Después de didn’t, normal.
What time ___ you wake up?|did|were|do|was|Pasado simple.
When I was a child, I ___ to play here.|used|use|was|would|Used to = solía.
She left two hours ___.|ago|before|since|for|Two hours ago = hace dos horas.`));
U('i03', 'ing', 'Futuro y modales', 2, C('Will: decisión o predicción. Going to: plan. Must: obligación. Should: consejo. Might: posibilidad.', 'You should rest. It might rain.', 'Después de un modal, el verbo va sin to.'),
  P('¿Qué expresa «{x}»?', '¿Qué modal expresa {x}?', `should|consejo
must|obligación fuerte
might|posibilidad
can|habilidad
mustn’t|prohibición
don’t have to|no es necesario`),
  M(`You ___ smoke in the hospital. It’s forbidden.|mustn’t|don’t have to|might|should|Prohibición.
Look at those clouds! It ___ rain.|is going to|will be|goes to|going to|Hay evidencia a la vista.
He must ___ tired.|be|is|to be|being|Modal + verbo sin to.
You ___ pay; it’s free.|don’t have to|mustn’t|can’t|shouldn’t to|No es necesario.
I’m thirsty. I ___ get some water.|will|am|would to|have|Decisión del momento.
She ___ speak French when she was five.|could|can|must|may|Habilidad en pasado.
You ___ have told me earlier!|should|must|can|will|Reproche sobre el pasado.
If you feel sick, you ___ see a doctor.|should|would|might to|are|Consejo.`));
U('i04', 'ing', 'Presente perfecto y tiempos', 3, C('Have/has + participio: algo del pasado que importa hoy. For = durante; since = desde.', 'I have lived here since 2020 / for six years.', 'Si hay fecha terminada (yesterday, in 2010), usa pasado simple.'),
  P('¿Participio de «{x}»?', '¿De qué verbo es participio «{x}»?', `see|seen
do|done
write|written
break|broken
speak|spoken
eat|eaten
know|known
drive|driven
give|given
forget|forgotten`),
  M(`I ___ here since 2020.|have lived|live|lived|am living|Empezó antes y sigue.
She has worked there ___ ten years.|for|since|during|from|Duración.
I ___ him yesterday.|saw|have seen|see|had seen|Fecha terminada.
Have you ever ___ sushi?|eaten|ate|eat|eating|Participio.
By the time we arrived, the film ___.|had started|has started|starts|was start|Pasado anterior a otro pasado.
He has ___ finished his homework.|already|yet|ever|since|Yet va en negativas y preguntas.
I haven’t seen it ___.|yet|already|just|ever|Aún no.
How long ___ English?|have you studied|do you study|are you studying|did you studied|Duración hasta hoy.
By next year, I ___ my degree.|will have finished|will finish have|have finished|finished|Futuro perfecto.`));
U('i05', 'ing', 'Condicionales, pasiva y relativos', 2, C('Real: If + presente, will. Irreal: If + pasado, would. Pasado irreal: If + had + participio, would have.', 'If I had time, I would help you.', 'Pasiva: be + participio. The book was written by her.'),
  M(`If it rains, we ___ at home.|will stay|would stay|stayed|had stayed|Condición real.
If I ___ you, I would apologize.|were|am|will be|have been|Irreal: were para todos.
If she had studied, she ___.|would have passed|would pass|will pass|passed|Irreal en pasado.
The bridge ___ in 1932.|was built|built|has built|was building|Pasiva en pasado.
The man ___ car was stolen called the police.|whose|who|which|whom|Posesión.
The book ___ I bought is great.|that|who|whose|where|Cosas: that o which.
English ___ all over the world.|is spoken|speaks|is speaking|spoken|Pasiva en presente.
Unless you hurry, you ___ the bus.|will miss|won’t miss|would miss|missed|Unless = si no.
I wish I ___ more time.|had|have|will have|would had|Deseo irreal: pasado.
She asked me where I ___.|lived|do live|did live|live I|Pregunta indirecta: orden normal.
I look forward to ___ from you.|hearing|hear|heard|be hearing|To es preposición: -ing.
He suggested ___ a break.|taking|to take|take|took|Suggest + -ing.
Neither Ana nor her brothers ___ here.|are|is|was|be|Concuerda con el más cercano.`));
U('i06', 'ing', 'Vocabulario académico', 3, C('Estas palabras salen una y otra vez en lecturas de examen. Apréndelas por parejas.', 'undermine = debilitar; bolster = reforzar', 'Clasifícalas: ¿apoya, contradice o suaviza una idea?'),
  P('¿Qué significa «{x}»?', '¿Qué palabra significa «{x}»?', `undermine|debilitar
bolster|reforzar
ambiguous|ambiguo, poco claro
scarce|escaso
thorough|minucioso
novel (adj.)|nuevo, original
subtle|sutil
advocate|defender una causa
reluctant|renuente
prevalent|muy común
mitigate|reducir un daño
arbitrary|sin una razón clara
notwithstanding|a pesar de
inherent|propio de algo
conjecture|suposición sin prueba
refute|demostrar que es falso
plausible|creíble
obsolete|en desuso`));
U('i07', 'ing', 'Transiciones', 3, C('Lee las dos frases y di su relación antes de ver las opciones: contraste, causa, ejemplo o suma.', 'However = contraste. Therefore = consecuencia. For instance = ejemplo.', 'Si dos opciones significan lo mismo, ninguna de las dos es.'),
  P('¿Qué relación marca «{x}»?', '¿Qué transición marca {x}?', `however|contraste
therefore|consecuencia
for instance|ejemplo
moreover|suma de ideas
meanwhile|al mismo tiempo
instead|reemplazo
in other words|reformulación
previously|tiempo anterior`),
  M(`Many expected the drug to fail. ___, it reduced symptoms in most patients.|Instead|Therefore|For example|Similarly|Pasó lo contrario de lo esperado.
Octopuses solve complex puzzles. ___, some species can open jars from the inside.|For example|However|Nevertheless|Otherwise|Da un caso.
The soil was dry for months. ___, the harvest was poor.|As a result|In contrast|For instance|Meanwhile|Consecuencia.
The theory is elegant. ___, no experiment has confirmed it.|Still|Thus|Likewise|In fact, therefore|Contraste.
Bats use echolocation. ___, dolphins find prey by sound.|Similarly|Conversely|Consequently|Instead|Compara algo parecido.
The first design was too heavy. ___, engineers switched to aluminum.|Accordingly|Nonetheless|By contrast|Similarly|Actuaron por esa razón.
Some critics praised the novel. ___, others called it dull.|By contrast|Therefore|In addition|For example|Opiniones opuestas.
She collected samples in the north; ___, her colleague worked in the south.|meanwhile|consequently|for instance|in short|Al mismo tiempo.
The river is shallow. ___, boats must be small to cross it.|Hence|However|Likewise|Previously|Consecuencia.`));
U('i08', 'ing', 'Puntuación y gramática de examen', 3, C('Dos oraciones completas se unen con punto, punto y coma, o coma + and/but/so. Una coma sola no alcanza.', 'The lab closed; the team kept working.', 'Dos puntos: lo de antes debe ser oración completa.'),
  M(`The experiment ___ it took three years.|succeeded, but|succeeded but,|succeeded,|succeeded it|Coma + but une dos oraciones completas.
The city built three ___ a library, a park, and a museum.|landmarks:|landmarks|landmarks;|landmarks,|Dos puntos antes de una lista.
Marie Curie, a physicist ___ won two Nobel Prizes.|and chemist,|and chemist|, and chemist|and chemist;|La aclaración se cierra con coma.
The collection of rare coins ___ on display.|is|are|were|have been|El sujeto es collection.
___ the museum, the paintings impressed us → versión correcta:|Visiting the museum, we were impressed by the paintings.|Visiting the museum, the paintings impressed us.|The paintings, visiting the museum, impressed us.|Visiting the museum the paintings impressed.|Quien visita debe ser el sujeto.
The team finished ___ project early.|its|it’s|their’s|its’|Its es posesivo; it’s = it is.
Each of the students ___ a laptop.|has|have|having|are having|Each es singular.
The storm ___ power lines fell across the region.|ended; still,|ended, still|ended still,|ended still|Dos oraciones completas: punto y coma.
The author enjoys hiking, reading, and ___.|swimming|to swim|she swims|swim|Estructura paralela.
The ___ results surprised everyone. (los resultados de un científico)|scientist’s|scientists|scientists’s|scientist|Posesivo singular.
Fewer ___ applied this year.|students|water|information|homework|Fewer va con contables.
The data ___ the researchers gathered were lost.|that|, that|who|what|Relativa necesaria, sin coma.`));
U('i09', 'ing', 'Lectura en inglés', 3, C('Lee la pregunta primero. Busca la frase que la contesta y descarta lo que el texto no dice.', 'Main idea = todo el texto, no un detalle', 'Cuidado con palabras extremas: always, never, only.'),
  M(`Coral reefs cover less than one percent of the ocean floor, yet they shelter about a quarter of all marine species.¶What is the main point?|Reefs are small but support great diversity|Reefs are disappearing|Most fish live in the deep sea|The ocean floor is mostly reef|«Yet» marca el contraste.
Coral reefs cover less than one percent of the ocean floor, yet they shelter about a quarter of all marine species.¶«Shelter» most nearly means|provide a home for|hide from|destroy|measure|Dar refugio.
Early critics dismissed the painter’s work as unfinished. Decades later, those same rough edges were praised as deliberate and bold.¶What changed?|How critics judged the same features|The painter’s technique|The size of the paintings|The number of critics|Los mismos trazos, otra opinión.
Early critics dismissed the painter’s work as unfinished. Decades later, those same rough edges were praised as deliberate and bold.¶«Deliberate» most nearly means|intentional|slow|careless|legal|Hecho a propósito.
A study found that plants exposed to recorded insect sounds produced more defensive chemicals. Plants exposed to wind noise did not.¶Which conclusion is best supported?|Plants may respond differently to certain sounds|Plants can hear as humans do|Wind harms plants|Insects avoid all plants|Es la conclusión prudente.
A study found that plants exposed to recorded insect sounds produced more defensive chemicals. Plants exposed to wind noise did not.¶Why was wind noise included?|To check that not just any sound caused the effect|To help plants grow|To scare the insects|To record the weather|Es el grupo de comparación.
The city’s free bus program raised ridership by 30 percent. Traffic, however, barely changed, suggesting that most new riders had previously walked.¶What can be inferred?|Few drivers switched to the bus|The program failed to gain riders|Walking became illegal|Traffic doubled|Si hubieran sido conductores, bajaría el tráfico.
Although the device is inexpensive, its accuracy rivals that of laboratory equipment costing a hundred times more.¶The author’s attitude toward the device is|favorable|skeptical|indifferent|mocking|Barato y preciso.
Although the device is inexpensive, its accuracy rivals that of laboratory equipment costing a hundred times more.¶«Rivals» most nearly means|is comparable to|competes against|dislikes|exceeds by far|Está a la par.
Languages with few speakers often vanish within two generations once children stop learning them at home.¶Which finding would most strengthen this claim?|A language whose children switched schools lost all speakers in 50 years|Some languages have millions of speakers|Children learn quickly|Grammar varies across languages|Es un caso directo de lo que afirma.
Languages with few speakers often vanish within two generations once children stop learning them at home.¶Which would most weaken this claim?|Many languages recovered through adult classes alone|Parents teach children|Two generations is about fifty years|Some languages have no writing|Muestra que se salvan sin los niños.`));

if (typeof module !== 'undefined') module.exports = { UNIDADES, MATERIAS, setRnd: f => { rnd = f } };

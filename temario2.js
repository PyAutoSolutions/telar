/* Temas agregados al comparar Telar con los temarios de los ocho exámenes (22 dic 2026).
   V(después de qué tema va, id, materia, nombre, importancia, tarjeta, fuentes...) */
const V = (tras, ...a) => { U(...a); const u = UNIDADES.pop(), i = tras ? UNIDADES.findIndex(x => x.id === tras) + 1 : UNIDADES.findIndex(x => x.m === u.m); UNIDADES.splice(i, 0, u) };
const g4 = (q, a, w, why) => ({ q, a: '' + a, w: w.map(String), why }), lcm = (a, b) => a * b / gcd(a, b), TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];

/* ───── Matemáticas ───── */
V('m04', 'm24', 'mat', 'Primos, MCD, mcm y estimación', 2, C('MCD: los factores comunes con el menor exponente. mcm: todos los factores con el mayor exponente. Notación científica: un número entre 1 y 10 por una potencia de 10.', '12 = 2^2·3 y 18 = 2·3^2: MCD = 2·3 = 6 y mcm = 2^2·3^2 = 36', 'Repartir en partes iguales pide MCD. Volver a coincidir pide mcm.'),
  () => { const g = R(2, 9), [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7]]); return I(`¿Máximo común divisor de ${g * a} y ${g * b}?`, g, `${g * a} = ${g}·${a} y ${g * b} = ${g}·${b}; ${a} y ${b} no comparten factores.`, g * a * b, g * 2) },
  () => { const [a, b] = pick([[6, 8], [4, 10], [6, 15], [9, 12], [8, 12], [10, 15], [6, 14], [12, 15]]), n = lcm(a, b); return I(`Un camión pasa cada ${a} min y otro cada ${b} min. Salen juntos. ¿En cuántos minutos vuelven a coincidir?`, n, `mcm(${a}, ${b}) = ${n}.`, a * b, a + b) },
  () => { const a = R(11, 98) / 10, e = R(4, 8); return g4(`Escribe en notación científica: ${Math.round(a * 10 ** e)}`, `${a} × 10^${e}`, [`${a} × 10^${e + 1}`, `${a} × 10^{−${e}}`, `${a} × 10^${e - 1}`], `El punto se recorre ${e} lugares.`) },
  () => { const x = R(12, 90); return g4(`Una longitud medida como ${x} cm está redondeada al centímetro. ¿Entre qué valores está?`, `${x - .5} ≤ L < ${x + .5}`, [`${x - 1} ≤ L < ${x + 1}`, `${x} ≤ L < ${x + 1}`, `${x - .1} ≤ L < ${x + .1}`], 'Al redondear a la unidad, el error es de media unidad para cada lado.') },
  M(`¿Cuál es primo?|53|51|57|91|51 = 3·17, 57 = 3·19 y 91 = 7·13.
¿Cuántos divisores positivos tiene 36?|9|6|8|12|36 = 2^2·3^2, y (2+1)(2+1) = 9.
0.454545… como fracción|5/11|45/100|9/20|4/9|Si x = 0.4545…, 100x − x = 45, así que x = 45/99 = 5/11.
¿Cuál es la mejor estimación de 19.8 × 5.1 ÷ 0.49?|200|100|50|20|20 × 5 ÷ 0.5 = 200.
(3 × 10^5)(4 × 10^{−2}) =|1.2 × 10^4|1.2 × 10^3|12 × 10^{−10}|7 × 10^3|3·4 = 12 y 10^{5−2} = 10^3; 12 × 10^3 = 1.2 × 10^4.
La suma de tres enteros consecutivos siempre es divisible entre…|3|2|4|6|(n − 1) + n + (n + 1) = 3n.`));
V('m05', 'm25', 'mat', 'Fracciones algebraicas y despejes', 2, C('Factoriza arriba y abajo y cancela factores, nunca sumandos. Para despejar, junta lo que tiene la letra y saca factor común.', '(x^2 − 9)/(x + 3) = (x − 3)(x + 3)/(x + 3) = x − 3', 'Solo se cancela lo que multiplica a todo.'),
  () => { const a = R(2, 9); return g4(`Simplifica (x^2 − ${a * a})/(x + ${a}) con x ≠ −${a}`, `x − ${a}`, [`x + ${a}`, `x − ${a * a}`, `x^2 − ${a}`], `x^2 − ${a * a} = (x − ${a})(x + ${a}).`) },
  () => { const a = R(2, 7), b = R(2, 7); return g4(`${a}/x + ${b}/(2x) =`, `${2 * a + b}/(2x)`, [`${a + b}/(3x)`, `${a + b}/(2x)`, `${a * b}/(2x^2)`], `Común denominador 2x: (${2 * a} + ${b})/(2x).`) },
  M(`Despeja h de V = πr^2h/3|h = 3V/(πr^2)|h = V/(3πr^2)|h = 3V − πr^2|h = πr^2/(3V)|Multiplica por 3 y divide entre πr^2.
Despeja a de v^2 = u^2 + 2ad|a = (v^2 − u^2)/(2d)|a = (v − u)/(2d)|a = v^2/(2d) − u|a = 2d(v^2 − u^2)|Resta u^2 y divide entre 2d.
Despeja x de y = (x + 1)/(x − 2)|x = (2y + 1)/(y − 1)|x = (y + 1)/(y − 2)|x = (2y − 1)/(y + 1)|x = 2y + 1|y(x − 2) = x + 1; xy − x = 2y + 1; x(y − 1) = 2y + 1.
1/(x − 1) − 1/(x + 1) =|2/(x^2 − 1)|0|−2/(x^2 − 1)|2x/(x^2 − 1)|[(x + 1) − (x − 1)]/(x^2 − 1) = 2/(x^2 − 1).
(6x + 9)/3 =|2x + 3|2x + 9|6x + 3|2x|El 3 divide a los dos términos.
Resuelve 3/(x − 2) = 1|x = 5|x = 1|x = 3|x = −1|x − 2 = 3.`));
V('m08', 'm32', 'mat', 'Números complejos', 2, C('i^2 = −1. Se suman por partes. Para dividir, multiplica arriba y abajo por el conjugado.', '(2 + 3i)(1 − i) = 2 − 2i + 3i − 3i^2 = 5 + i', 'Las potencias de i se repiten cada 4: i, −1, −i, 1.'),
  () => { const a = R(1, 6), b = R(1, 6), c = R(1, 6), d = R(1, 6), x = a * c - b * d, y = a * d + b * c, f = (p, q) => `${p}${sg(q)}i`; return g4(`(${a} + ${b}i)(${c} + ${d}i) =`, f(x, y), [f(a * c + b * d, y), f(a * c, b * d), f(x, a * d - b * c || 1)], `${a * c} + ${a * d}i + ${b * c}i + ${b * d}i^2, con i^2 = −1.`) },
  () => { const n = R(5, 40), v = ['1', 'i', '−1', '−i']; return g4(`i^{${n}} =`, v[n % 4], v.filter((_, k) => k !== n % 4), `${n} entre 4 deja residuo ${n % 4}.`) },
  () => { const [a, b, c] = pick(TRI); return I(`¿Cuál es el módulo de ${a} + ${b}i?`, c, `√(${a}^2 + ${b}^2) = ${c}.`, a + b, b - a) },
  M(`El conjugado de 4 − 7i es|4 + 7i|−4 + 7i|−4 − 7i|7 − 4i|Solo cambia el signo de la parte imaginaria.
√(−25) =|5i|−5|5|25i|√25·√(−1).
Las soluciones de x^2 + 4 = 0 son|±2i|±2|±4i|2 y −2i|x^2 = −4.
(1 + i)/(1 − i) =|i|1|−i|2i|Por el conjugado: (1 + i)^2/2 = 2i/2 = i.
Las soluciones de x^2 − 2x + 5 = 0 son|1 ± 2i|2 ± i|−1 ± 2i|1 ± 4i|x = (2 ± √(4 − 20))/2 = 1 ± 2i.
Si una ecuación con coeficientes reales tiene la raíz 3 + i, también tiene|3 − i|−3 + i|1 + 3i|−3 − i|Las raíces complejas vienen en pares conjugados.`));
V('m10', 'm26', 'mat', 'Ángulos, semejanza y círculo', 3, C('Paralelas cortadas: alternos internos iguales. Triángulos semejantes: lados proporcionales. En el círculo, el ángulo central mide el doble del inscrito en el mismo arco.', 'Si dos triángulos semejantes tienen razón 2, sus áreas tienen razón 4', 'Longitud × k, área × k^2, volumen × k^3.'),
  () => { const a = R(20, 80); return I(`Un ángulo inscrito mide ${a}°. ¿Cuánto mide el ángulo central del mismo arco?`, 2 * a, 'El central es el doble del inscrito.', a, 180 - a) },
  () => { const k = R(2, 5), s = R(3, 12); return I(`Dos figuras semejantes tienen razón de lados ${k}. El área chica es ${s} cm^2. ¿Cuánto mide la grande?`, s * k * k, `El área crece con ${k}^2 = ${k * k}.`, s * k, s * k ** 3) },
  () => { const h = R(12, 20) / 10, s = R(2, 4), S = s * R(3, 8); return g4(`Una persona de ${h} m da una sombra de ${s} m. A la misma hora un poste da ${S} m. ¿Altura del poste?`, `${dec(h * S / s)} m`, [`${dec(S / h)} m`, `${dec(h * S)} m`, `${dec(S - h)} m`], `Triángulos semejantes: ${h}/${s} = x/${S}.`) },
  () => { const a = R(35, 80), b = R(35, 80); return I(`En un triángulo, dos ángulos miden ${a}° y ${b}°. ¿Cuánto mide el ángulo exterior del tercero?`, a + b, 'El exterior es la suma de los dos interiores no adyacentes.', 180 - a - b, 180 - a) },
  M(`Un ángulo inscrito en una semicircunferencia mide|90°|180°|45°|60°|El arco es de 180° y el inscrito mide la mitad.
Una tangente y el radio al punto de contacto forman|90°|60°|45°|180°|Siempre son perpendiculares.
Los ángulos opuestos de un cuadrilátero inscrito en un círculo suman|180°|90°|360°|270°|Cada uno mide la mitad de su arco y los arcos suman 360°.
¿Cuál NO es criterio de congruencia de triángulos?|Ángulo, ángulo, ángulo|Lado, lado, lado|Lado, ángulo, lado|Ángulo, lado, ángulo|Tres ángulos iguales solo aseguran semejanza.
La perpendicular del centro a una cuerda|la parte a la mitad|la triplica|es tangente|mide lo mismo que la cuerda|Forma dos triángulos iguales con los radios.
Cada ángulo interior de un hexágono regular mide|120°|108°|135°|60°|(6 − 2)·180/6 = 120.`));
V('m26', 'm27', 'mat', 'Transformaciones y vectores', 2, C('Traslación: suma el vector. Reflexión en el eje y: cambia el signo de x. Rotar 90° a la izquierda: (x, y) → (−y, x).', 'El punto (3, 1) reflejado en y = x es (1, 3)', 'Homotecia con factor negativo: cambia de tamaño y pasa al otro lado del centro.'),
  () => { const x = nz(-6, 6), y = nz(-6, 6), [n, a, b] = pick([['se refleja en el eje x', x, -y], ['se refleja en el eje y', -x, y], ['se gira 180° alrededor del origen', -x, -y], ['se gira 90° a la izquierda alrededor del origen', -y, x]]), p = (u, v) => `(${u}, ${v})`; return g4(`El punto (${x}, ${y}) ${n}. ¿Dónde queda?`, p(a, b), [p(x, -y), p(-x, y), p(-x, -y), p(-y, x), p(y, x), p(y, -x)].filter(t => t !== p(a, b)), 'Dibuja el punto y sigue el movimiento.') },
  () => { const a = R(-5, 5), b = R(-5, 5), c = R(-5, 5), d = R(-5, 5); return g4(`u = (${a}, ${b}) y v = (${c}, ${d}). ¿2u − v?`, `(${2 * a - c}, ${2 * b - d})`, [`(${2 * a + c}, ${2 * b + d})`, `(${a - c}, ${b - d})`, `(${2 * (a - c)}, ${2 * (b - d) + 1})`], 'Se opera componente por componente.') },
  () => { const [a, b, c] = pick(TRI); return I(`¿Magnitud del vector (${a}, −${b})?`, c, `√(${a}^2 + ${b}^2) = ${c}.`, b - a, a + b) },
  M(`Los vectores (2, 3) y (4, 6) son|paralelos|perpendiculares|iguales|opuestos|El segundo es el doble del primero.
¿Qué transformación NO conserva las longitudes?|Homotecia de factor 3|Rotación|Reflexión|Traslación|Las otras tres son movimientos rígidos.
Si M es el punto medio de AB, AM es|AB/2|2AB|BA/2|AB|Va a la mitad del camino, en el mismo sentido.
Un rumbo de 090° apunta al|este|norte|sur|oeste|Los rumbos se miden desde el norte, como el reloj.
La vista desde arriba de un cono parado es|un círculo con un punto al centro|un triángulo|un cuadrado|una línea|En dibujo técnico se llama planta; de frente se ve un triángulo.
¿Cuántos ejes de simetría tiene un pentágono regular?|5|1|10|2|Uno por cada vértice.`));
V('m11', 'm28', 'mat', 'Ley de senos, cosenos y radianes', 3, C('Senos: a/sen A = b/sen B. Cosenos: c^2 = a^2 + b^2 − 2ab·cos C. Radianes: 180° = π. Arco = rθ y sector = ½r^2θ, con θ en radianes.', 'Lados 5 y 8 con 60° entre ellos: c^2 = 25 + 64 − 40 = 49, c = 7', 'Dos lados y el ángulo entre ellos: cosenos. Un lado con su ángulo opuesto: senos.'),
  () => { const [a, b, c] = pick([[5, 8, 7], [3, 8, 7], [7, 15, 13], [8, 15, 13], [5, 21, 19]]); return I(`Dos lados miden ${a} y ${b}, y el ángulo entre ellos es de 60°. ¿Cuánto mide el tercer lado?`, c, `${a}^2 + ${b}^2 − ${a}·${b} = ${c * c}.`, a + b - 1, b - a) },
  () => { const [g, r] = pick([[30, 'π/6'], [45, 'π/4'], [60, 'π/3'], [120, '2π/3'], [135, '3π/4'], [150, '5π/6'], [210, '7π/6'], [240, '4π/3'], [270, '3π/2'], [300, '5π/3']]); return g4(`${g}° en radianes`, r, mix(['π/6', 'π/4', 'π/3', '2π/3', '3π/4', '5π/6', '7π/6', '3π/2']).filter(x => x !== r).slice(0, 3), `${g}·π/180.`) },
  () => { const r = R(2, 12), t = pick([2, 3, .5, 1.5]); return g4(`¿Longitud del arco de radio ${r} y ángulo ${t} rad?`, dec(r * t), [dec(r * r * t / 2), dec(r * t * 2), dec(r + t)], `s = rθ = ${r}·${t}.`) },
  () => { const a = 4 * R(1, 5), b = R(3, 9); return I(`Dos lados miden ${a} y ${b} y forman 30°. ¿Área del triángulo?`, a * b / 4, `½·${a}·${b}·sen 30° = ${a * b / 4}.`, a * b, a * b / 2) },
  M(`En un triángulo, a = 10, A = 30° y B = 90°. ¿Cuánto mide b?|20|5|10|10√3|10/sen 30° = b/sen 90°.
Área de un sector de radio 6 y ángulo π/3|6π|12π|2π|18π|½·36·π/3 = 6π.
Periodo de y = sen(2x)|π|2π|4π|π/2|2π entre 2.
cos 120° =|−1/2|1/2|−√3/2|√3/2|Está en el segundo cuadrante y su referencia es 60°.
Si c^2 > a^2 + b^2, el ángulo C es|obtuso|recto|agudo|de 60°|El coseno sale negativo.`));
V('m13', 'm29', 'mat', 'Elipse, hipérbola y ecuación general', 2, C('Elipse: x^2/a^2 + y^2/b^2 = 1, con c^2 = a^2 − b^2. Hipérbola: signo menos y c^2 = a^2 + b^2. Parábola: x^2 = 4py.', 'x^2/25 + y^2/9 = 1: a = 5, b = 3, c = 4, focos (±4, 0)', 'En Ax^2 + Cy^2 + … : A = C círculo, mismo signo elipse, signo contrario hipérbola, falta uno parábola.'),
  () => { const [b, c, a] = pick([[3, 4, 5], [12, 5, 13], [8, 6, 10], [5, 12, 13]]); return g4(`¿Focos de x^2/${a * a} + y^2/${b * b} = 1?`, `(±${c}, 0)`, [`(0, ±${c})`, `(±${a}, 0)`, `(±${b}, 0)`], `c^2 = ${a * a} − ${b * b} = ${c * c}.`) },
  () => { const [a, b, c] = pick(TRI); return g4(`¿Focos de la hipérbola x^2/${a * a} − y^2/${b * b} = 1?`, `(±${c}, 0)`, [`(±${a}, 0)`, `(0, ±${c})`, `(±${b}, 0)`], `c^2 = ${a * a} + ${b * b} = ${c * c}.`) },
  () => { const p = R(1, 6); return g4(`¿Foco de x^2 = ${4 * p}y?`, `(0, ${p})`, [`(${p}, 0)`, `(0, ${4 * p})`, `(0, −${p})`], `4p = ${4 * p}.`) },
  M(`3x^2 + 3y^2 − 6x = 0 es|un círculo|una elipse que no es círculo|una parábola|una hipérbola|Los coeficientes de x^2 y y^2 son iguales.
4x^2 − 9y^2 = 36 es|una hipérbola|una elipse|un círculo|una parábola|Los signos son contrarios.
y^2 − 8x + 4 = 0 es|una parábola|una elipse|una recta|una hipérbola|Solo una variable está al cuadrado.
La excentricidad de una elipse está|entre 0 y 1|entre 1 y 2|siempre en 1|arriba de 2|e = c/a y c < a.
Asíntotas de x^2/4 − y^2/9 = 1|y = ±(3/2)x|y = ±(2/3)x|y = ±(9/4)x|y = ±6x|y = ±(b/a)x.
¿Longitud del eje mayor de x^2/49 + y^2/16 = 1?|14|7|8|49|2a = 2·7.
En una elipse, la suma de distancias de un punto a los focos es|2a|2b|2c|a + b|Es la definición de elipse.`));
V('m14', 'm33', 'mat', 'Gráficas y transformaciones de funciones', 3, C('f(x) + a sube a. f(x + a) va a la izquierda a. a·f(x) estira en y. f(ax) comprime en x. −f(x) refleja en el eje x y f(−x) en el eje y.', 'y = (x − 3)^2 + 2 es y = x^2 movida 3 a la derecha y 2 arriba', 'Lo de adentro del paréntesis hace lo contrario de lo que parece.'),
  () => { const a = R(1, 8), b = nz(-7, 7); return g4(`¿Vértice de y = (x + ${a})^2${sg(b)}?`, `(−${a}, ${b})`, [`(${a}, ${b})`, `(−${a}, ${-b})`, `(${a}, ${-b})`], 'El paréntesis se hace cero en el vértice.') },
  () => { const a = R(2, 7), x = R(1, 6), y = R(1, 9); return g4(`La gráfica de f pasa por (${x}, ${y}). ¿Por qué punto pasa y = f(x − ${a})?`, `(${x + a}, ${y})`, [`(${x - a}, ${y})`, `(${x}, ${y + a})`, `(${x}, ${y - a})`], `Se mueve ${a} a la derecha.`) },
  () => { const r = mix([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]).slice(0, 3), p = r[0] * r[1] * r[2]; return I(`¿Dónde corta al eje y la gráfica de y = (x${sg(-r[0])})(x${sg(-r[1])})(x${sg(-r[2])})?  y =`, -p, `Pon x = 0: ${-r[0]}·(${-r[1]})·(${-r[2]}) = ${-p}.`, p, r[0] + r[1] + r[2]) },
  M(`El valor absoluto de (x − 2) tiene su punto más bajo en|(2, 0)|(−2, 0)|(0, 2)|(0, −2)|El valor absoluto es cero cuando x = 2.
¿Cuántas veces puede cortar como máximo al eje x un polinomio de grado 4?|4|3|5|2|Tantas como raíces reales, hasta su grado.
La gráfica de y = 2^x corta al eje y en|1|0|2|no lo corta|2^0 = 1.
La gráfica de y = log x|pasa por (1, 0)|pasa por (0, 1)|pasa por (0, 0)|es una recta|log 1 = 0.
¿Cuántas soluciones tiene cos x = x/10? Las gráficas se cortan…|un número finito de veces, más de una|nunca|infinitas veces|exactamente una vez|La recta sale de la banda entre −1 y 1 cuando x pasa de 10 o baja de −10.
y = f(2x) hace que la gráfica|se comprima a la mitad en x|se estire al doble en x|suba 2|se estire al doble en y|Cada punto llega en la mitad de x.
y = 1/x tiene asíntotas en|x = 0 y y = 0|x = 1 y y = 1|solo x = 0|no tiene|No se puede dividir entre cero y nunca vale cero.`));
V('m33', 'm36', 'mat', 'Interés, crecimiento y decaimiento', 2, C('Lineal: suma lo mismo cada vez. Exponencial: multiplica por lo mismo. Compuesto: C(1 + r)^n.', '$1000 al 10 % anual en 2 años: 1000·1.1^2 = $1210', 'Si dice «cada año aumenta 5 %», es exponencial; si dice «cada año aumenta $5», es lineal.'),
  () => { const c = R(1, 9) * 1000, r = pick([10, 20, 50]), n = Math.round(c * (1 + r / 100) ** 2); return I(`Inviertes $${c} al ${r} % anual compuesto. ¿Cuánto tienes en 2 años, en pesos?`, n, `${c}·${1 + r / 100}^2 = ${n}.`, c + 2 * c * r / 100, c * (1 + r / 100)) },
  () => { const c = R(1, 9) * 1000, r = R(2, 9), t = R(2, 6), n = c * r * t / 100; return I(`¿Cuánto interés simple dan $${c} al ${r} % anual en ${t} años?`, n, `${c}·${r / 100}·${t}.`, c + n, n / t) },
  () => { const a = R(2, 9) * 32, k = R(2, 4); return I(`Quedan ${a} g de una sustancia y su vida media es de 5 años. ¿Cuántos gramos quedan en ${5 * k} años?`, a / 2 ** k, `${k} vidas medias: ${a}/2^${k}.`, a / (2 * k), a - 5 * k) },
  () => { const p = pick([20, 25, 40, 50]), o = R(2, 12) * 100, f = o * (100 - p) / 100; return I(`Con ${p} % de descuento pagaste $${f}. ¿Cuánto costaba?`, o, `${f} ÷ ${(100 - p) / 100} = ${o}.`, f * (100 + p) / 100, f + p) },
  M(`P(t) = 500(1.03)^t. ¿Qué significa 1.03?|Crece 3 % por periodo|Crece 103 % por periodo|Suma 3 por periodo|Empieza en 1.03|1.03 = 1 + 0.03.
¿Qué modelo describe «pierde 12 % de su valor al año»?|V = V_0(0.88)^t|V = V_0(0.12)^t|V = V_0 − 0.12t|V = V_0(1.12)^t|Queda el 88 %.
Sube 10 % y luego baja 10 %. El resultado es|1 % menor|igual|1 % mayor|10 % menor|1.1·0.9 = 0.99.
Una población se duplica cada 3 años. En 12 años se multiplica por|16|8|12|4|2^{12/3} = 2^4.`));
V('m15', 'm30', 'mat', 'Tablas, gráficas y dispersión', 3, C('Rango = mayor − menor. Rango intercuartil = Q3 − Q1. La desviación estándar mide qué tan lejos están de la media. Correlación no es causa.', '2, 4, 6, 8, 10: rango 8, mediana 6', 'Un dato muy raro mueve la media y casi nada la mediana.'),
  () => { const l = Array.from({ length: 5 }, () => R(2, 40)), mx = Math.max(...l), mn = Math.min(...l); return I(`¿Rango de ${l.join(', ')}?`, mx - mn, `${mx} − ${mn}.`, mx, mx + mn) },
  () => { const f = [R(2, 6), R(2, 6), R(2, 6)], n = f[0] + f[1] + f[2], s = f[0] + 2 * f[1] + 3 * f[2]; return g4(`Hijos por familia: 1 hijo en ${f[0]} familias, 2 en ${f[1]}, 3 en ${f[2]}. ¿Media?`, dec(s / n), [dec(2 + .01 * n), dec(n / 3), dec(s / 3)], `(${f[0]} + ${2 * f[1]} + ${3 * f[2]})/${n}.`) },
  () => { const m = R(2, 6), b = R(1, 20), x = R(5, 12); return I(`La recta de ajuste es y = ${m}x + ${b}. ¿Qué valor predice para x = ${x}?`, m * x + b, `${m}·${x} + ${b}.`, m * x, m + x + b) },
  M(`A = {5, 5, 5, 5} y B = {1, 4, 6, 9}. ¿Cuál tiene mayor desviación estándar?|B|A|Son iguales|No se puede saber|A no varía: su desviación es 0.
Si a todos los datos les sumas 10, la desviación estándar|no cambia|sube 10|se multiplica por 10|baja|Todos se mueven igual, la separación es la misma.
En un diagrama de caja, la caja abarca|la mitad central de los datos|todos los datos|solo la media|el 25 % de los datos|Va de Q1 a Q3.
Ventas de helado y ahogados suben juntos en verano. Lo más razonable es|que el calor influye en los dos|que el helado causa ahogos|que los ahogos causan ventas|que no hay relación alguna|Hay una tercera variable.
En un histograma con clases de distinto ancho, la frecuencia es|el área de la barra|la altura de la barra|el ancho de la barra|la suma de alturas|Densidad por ancho.
Usar la recta de ajuste muy lejos de los datos se llama|extrapolar|interpolar|promediar|muestrear|Es menos confiable que interpolar.
¿Qué gráfica conviene para partes de un total?|Circular|De dispersión|De caja|De líneas|Muestra proporciones que suman 100 %.`));
V('m30', 'm31', 'mat', 'Probabilidad condicional y muestras', 2, C('P(A y B) = P(A)·P(B dado A). P(A o B) = P(A) + P(B) − P(A y B). Una muestra sirve si es al azar.', 'P(B dado A) = P(A y B)/P(A)', '«Al menos uno» casi siempre sale más fácil como 1 − ninguno.'),
  () => { const a = R(5, 20), b = R(5, 20), c = R(5, 20), d = R(5, 20); return g4(`Tabla: ${a} mujeres y ${b} hombres prefieren té; ${c} mujeres y ${d} hombres, café. Si eliges una mujer, ¿probabilidad de que prefiera té?`, fr(a, a + c), [fr(a, a + b), fr(a, a + b + c + d), fr(c, a + c)].filter(x => x !== fr(a, a + c)), `De ${a + c} mujeres, ${a} prefieren té.`) },
  () => { const n = R(2, 4); return g4(`Lanzas una moneda ${n} veces. ¿Probabilidad de al menos un águila?`, fr(2 ** n - 1, 2 ** n), [fr(1, 2 ** n), fr(n, 2 ** n), '1/2', '1/3', '2/3'].filter(x => x !== fr(2 ** n - 1, 2 ** n)), `1 − (1/2)^${n}.`) },
  () => { const a = R(20, 50), b = R(20, 50), c = R(5, 15); return I(`${a} alumnos juegan futbol, ${b} básquet y ${c} los dos. ¿Cuántos juegan al menos uno?`, a + b - c, `${a} + ${b} − ${c}: los que juegan ambos se contaron dos veces.`, a + b, a + b + c) },
  M(`Dos eventos son independientes si|que pase uno no cambia la probabilidad del otro|no pueden pasar juntos|suman 1|son iguales|Mutuamente excluyentes es otra cosa.
P(A) = 0.5, P(B) = 0.4 e independientes. P(A y B) =|0.2|0.9|0.1|0.7|0.5·0.4.
Una encuesta da 60 % con margen de 3 puntos. Lo razonable es que el valor real esté|entre 57 % y 63 %|exactamente en 60 %|entre 60 % y 63 %|arriba de 63 %|Se suma y se resta el margen.
¿Cómo baja el margen de error?|Con una muestra al azar más grande|Con una muestra más chica|Repitiendo la misma pregunta|Eligiendo a tus amigos|Más datos al azar, menos error.
Para concluir que un tratamiento CAUSA el efecto hace falta|asignar a las personas al azar|una muestra enorme|una correlación fuerte|una encuesta en línea|Sin asignación al azar puede haber otra causa.
Un evento con probabilidad 0.25 se repite 200 veces. ¿Cuántas se esperan?|50|25|80|100|200·0.25.`));
V('m19', 'm34', 'mat', 'Aplicaciones de la derivada', 3, C('Producto: u′v + uv′. Cociente: (u′v − uv′)/v^2. Cadena: deriva lo de afuera y multiplica por lo de adentro. f′ > 0 crece; f′ = 0 y f″ < 0 es máximo.', 'x + y = 10, producto máximo: P = 10x − x^2, P′ = 0 en x = 5', 'Posición → derivada → velocidad → derivada → aceleración.'),
  () => { const a = R(1, 4), b = R(2, 9), t = R(1, 5); return I(`La posición es s = ${a}t^2 + ${b}t (m). ¿Velocidad en t = ${t} s, en m/s?`, 2 * a * t + b, `s′ = ${2 * a}t + ${b}.`, a * t * t + b * t, 2 * a) },
  () => { const s = 2 * R(4, 20); return I(`Dos números suman ${s}. ¿Cuál es el producto máximo?`, s * s / 4, `Cada uno vale ${s / 2}.`, s * s / 2, s - 1) },
  () => { const x = nz(-4, 4), b = nz(-5, 5), m = 2 * x + b, n = x * x + b * x - m * x; return g4(`Recta tangente a y = x^2${sx(b, 'x')} en x = ${x}`, `y = ${m === 0 ? '' : cx(m, 'x')}${m === 0 ? n : n === 0 ? '' : sg(n)}`.replace('= +', '='), [`y = ${m + 1}x${sg(n)}`, `y = ${m || 2}x${sg(n + 2)}`, `y = ${-m || 3}x${sg(n)}`], `Pendiente 2(${x})${sg(b)} = ${m}.`) },
  () => { const a = R(1, 4); return g4(`¿Dónde decrece f(x) = x^3 − ${3 * a * a}x?`, `−${a} < x < ${a}`, [`x > ${a}`, `x < −${a}`, 'en ningún lado'], `f′ = 3(x^2 − ${a * a}) es negativa entre las raíces.`) },
  M(`Derivada de x^2·sen x|2x·sen x + x^2·cos x|2x·cos x|x^2·cos x|2x + cos x|Regla del producto.
Derivada de x/(x + 1)|1/(x + 1)^2|1|−1/(x + 1)^2|x/(x + 1)^2|[(x + 1) − x]/(x + 1)^2.
Derivada de √(x^2 + 1)|x/√(x^2 + 1)|1/(2√(x^2 + 1))|2x√(x^2 + 1)|x√(x^2 + 1)|Cadena: 2x entre 2√.
Derivada de sen(3x)|3cos(3x)|cos(3x)|−3cos(3x)|3sen(x)|Cadena.
Si f″ > 0 en un intervalo, la gráfica|abre hacia arriba|abre hacia abajo|es una recta|siempre crece|La pendiente va en aumento.
La pendiente de la normal cuando la tangente tiene pendiente 2 es|−1/2|1/2|−2|2|Son perpendiculares.`));
V('m20', 'm35', 'mat', 'Áreas, técnicas de integración y trapecio', 2, C('Área entre curvas: ∫(la de arriba − la de abajo). Sustitución: busca una función con su derivada al lado. Partes: ∫u dv = uv − ∫v du.', '∫ 2x(x^2 + 1)^3 dx = (x^2 + 1)^4/4 + C', 'Si la curva abre hacia arriba, el trapecio se pasa; si abre hacia abajo, se queda corto.'),
  () => { const a = R(2, 6); return g4(`¿Área entre y = ${a}x y y = x^2?`, fr(a ** 3, 6), [fr(a ** 3, 3), fr(a ** 2, 2), fr(a ** 3, 2), fr(a ** 3, 4), fr(a ** 2, 3)].filter(x => x !== fr(a ** 3, 6)), `Se cortan en 0 y ${a}: ${a}^3/2 − ${a}^3/3.`) },
  () => { const h = R(1, 3), y = [R(1, 9), R(1, 9), R(1, 9)], n = h * (y[0] + 2 * y[1] + y[2]) / 2; return g4(`Regla del trapecio con ancho ${h} y alturas ${y.join(', ')}`, dec(n), [dec(h * (y[0] + y[1] + y[2])), dec(n * 2), dec(n + h)], `${h}/2·(${y[0]} + 2·${y[1]} + ${y[2]}).`) },
  () => { const a = R(5, 20), b = R(1, 4); return I(`Si ∫ de 1 a 5 de f = ${a} y ∫ de 1 a 3 de f = ${b}, ¿cuánto vale ∫ de 3 a 5 de f?`, a - b, `${a} − ${b}.`, a + b, b - a) },
  M(`∫ x·e^x dx =|x·e^x − e^x + C|x·e^x + C|x^2·e^x/2 + C|e^x + C|Por partes con u = x.
∫ cos(2x) dx =|sen(2x)/2 + C|2sen(2x) + C|−sen(2x)/2 + C|sen(2x) + C|Divide entre la derivada de adentro.
∫ 2x/(x^2 + 1) dx =|ln(x^2 + 1) + C|1/(x^2 + 1) + C|(x^2 + 1)^2 + C|2ln x + C|Arriba está la derivada de abajo.
Si dy/dx = 6x y y(0) = 2, entonces y =|3x^2 + 2|6x^2 + 2|3x^2|6x + 2|Integra y usa el dato para C.
∫ de −2 a 2 de x^3 dx =|0|8|4|16|Función impar en un intervalo simétrico.
Si la gráfica de f está abajo del eje x, su integral definida es|negativa|positiva|cero|imposible|El área se toma con valor absoluto.`));
V('l06', 'l07', 'log', 'Cuantificadores, conjeturas y orden de una prueba', 2, C('«Para todo» cae con un contraejemplo. «Existe» se prueba con un ejemplo. Contradicción: supón lo contrario y llega a algo imposible.', 'Negar «para todo x hay un y mayor» da «hay un x tal que ningún y es mayor»', 'Al negar, «para todo» y «existe» se cambian entre sí.'),
  M(`Negación de «para todo x existe y tal que x + y = 0»|Existe x tal que para todo y, x + y ≠ 0|Para todo x existe y tal que x + y ≠ 0|Existe x y existe y tal que x + y ≠ 0|Para todo x y todo y, x + y ≠ 0|Se cambian los cuantificadores y se niega el final.
«P solo si Q» significa|si P, entonces Q|si Q, entonces P|P y Q son equivalentes|Q nunca pasa|Q es necesaria para P.
La recíproca de «si n es par, n^2 es par» es|si n^2 es par, n es par|si n es impar, n^2 es impar|si n^2 es impar, n es impar|n es par y n^2 es impar|Se intercambian las dos partes.
1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9. La conjetura es que la suma de los primeros n impares es|n^2|2n|n(n + 1)|2^n|1, 4, 9 son cuadrados.
Para probar que √2 es irracional por contradicción, primero supones que|√2 = a/b en su mínima expresión|√2 es irracional|a y b son pares|2 es primo|Supones lo contrario de lo que quieres probar.
Prueba: n^2 es par, entonces n es par. ¿Qué método usa «si n es impar, n = 2k + 1 y n^2 = 2(2k^2 + 2k) + 1»?|Contrapositiva|Contraejemplo|Casos|Ejemplo|Prueba «no Q → no P».
Pasos: (I) n = 2k (II) n^2 = 4k^2 (III) n es par (IV) 4 divide a n^2. El orden correcto es|III, I, II, IV|I, III, IV, II|II, I, III, IV|IV, II, I, III|Parte del dato y llega a la conclusión.
De sen A = sen B alguien concluye A = B. El error es que|también puede ser A = 180° − B|el seno no es función|falta dividir entre sen|los ángulos deben ser agudos siempre|El seno no es uno a uno.
De ab = ac alguien concluye b = c. Falta pedir que|a ≠ 0|b ≠ 0|a > 0|b y c sean enteros|Si a = 0, b y c pueden ser cualquiera.
«Algún alumno reprobó» se prueba con|un alumno que reprobó|revisar a todos|que nadie sacó 10|la mayoría de los alumnos|«Algún» significa al menos uno.
Un polígono es cuadrado si y solo si|tiene cuatro lados iguales y cuatro ángulos rectos|tiene cuatro lados iguales|tiene cuatro ángulos rectos|tiene diagonales iguales|Las otras son necesarias, no suficientes.`));

/* ───── Física ───── */
V('f01', 'f09', 'fis', 'Equilibrio, torsión y resortes', 2, C('En equilibrio, la suma de fuerzas es cero y la de momentos también. Momento = fuerza × brazo. Ley de Hooke: F = kx.', 'Un niño de 300 N a 2 m equilibra a otro de 200 N a 3 m: 600 = 600', 'Más lejos del apoyo, menos fuerza hace falta.'),
  () => { const d = R(1, 4), f = R(2, 9) * 60, e = pick([1, 2, 3, 4, 5, 6]); return I(`Una fuerza de ${f} N está a ${d} m del apoyo. ¿Qué fuerza en N la equilibra a ${e} m del otro lado?`, f * d / e, `${f}·${d} = F·${e}.`, f * e / d, f) },
  () => { const k = R(2, 20) * 10, x = R(1, 9); return I(`Un resorte tiene k = ${k} N/m y se estira ${x * 10} cm. ¿Fuerza en N?`, k * x / 10, `F = ${k}·${x / 10}.`, k * x, k * x * 10) },
  M(`Las condiciones de equilibrio de un cuerpo rígido son|ΣF = 0 y Στ = 0|solo ΣF = 0|solo Στ = 0|v = 0 y m = 0|No debe acelerar ni girar más rápido.
La energía de un resorte estirado es|½kx^2|kx|kx^2|½kx|Es el área bajo la recta F = kx.
¿Dónde conviene empujar una puerta?|Lejos de las bisagras|Cerca de las bisagras|En el centro|Da igual|Mayor brazo, mayor momento.
Un cuadro cuelga de dos cuerdas iguales y verticales. Cada una soporta|la mitad del peso|todo el peso|el doble del peso|un cuarto del peso|Las dos tensiones suman el peso.
Si duplicas el estiramiento de un resorte, su energía|se multiplica por 4|se duplica|no cambia|se reduce a la mitad|Depende de x^2.
El centro de masa de una regla uniforme está|a la mitad|en un extremo|a un tercio|fuera de ella|La masa está repartida igual.
Una palanca con el apoyo entre la fuerza y la carga es de|primer género|segundo género|tercer género|cuarto género|Como un sube y baja.`));
V('f03', 'f10', 'fis', 'Tiro parabólico, giro y gravitación', 2, C('Tiro parabólico: en x la velocidad es constante; en y cae con g. Giro: a = v^2/r hacia el centro. Gravitación: F = Gm_1m_2/r^2.', 'Desde 20 m de alto a 15 m/s horizontal: cae en 2 s y avanza 30 m (g = 10)', 'Separa siempre x y y; solo comparten el tiempo.'),
  () => { const t = R(1, 5), v = R(3, 20); return I(`Lanzas una piedra horizontalmente a ${v} m/s desde ${5 * t * t} m de alto (g = 10). ¿A cuántos metros cae?`, v * t, `Cae en ${t} s; ${v}·${t}.`, v * 5 * t, 5 * t * t) },
  () => { const r = R(1, 5), k = R(1, 4), v = r * k; return I(`Un auto toma una curva de radio ${r} m a ${v} m/s. ¿Aceleración centrípeta en m/s^2?`, v * v / r, `${v}^2/${r}.`, v / r, v * r) },
  () => { const f = pick([10, 20, 50]), n = f * 6; return I(`Una rueda da ${n} vueltas por minuto. ¿Cuál es su frecuencia en Hz?`, n / 60, `${n}/60.`, n, n * 60) },
  M(`La fuerza centrípeta apunta|al centro|hacia afuera|en la dirección de la velocidad|hacia abajo siempre|Cambia la dirección de la velocidad.
¿Con qué ángulo se llega más lejos en suelo plano y sin aire?|45°|30°|60°|90°|El alcance depende de sen 2θ.
Si te alejas al doble del centro de la Tierra, tu peso|baja a la cuarta parte|baja a la mitad|se duplica|no cambia|Inverso del cuadrado de la distancia.
Tu masa en la Luna es|la misma que en la Tierra|la sexta parte|cero|seis veces mayor|Lo que cambia es el peso.
La primera ley de Kepler dice que las órbitas son|elipses con el Sol en un foco|círculos perfectos|parábolas|rectas|Tycho midió, Kepler lo dedujo.
Un planeta se mueve más rápido cuando está|más cerca del Sol|más lejos del Sol|siempre va igual|en su equinoccio|Barre áreas iguales en tiempos iguales.
Si se corta la cuerda de una piedra que gira, sale|en línea recta, tangente al círculo|hacia el centro|directamente hacia afuera|girando igual|Por inercia.`));
V('f06', 'f11', 'fis', 'Gases, dilatación y máquinas térmicas', 2, C('Gas ideal: PV/T es constante, con T en kelvin. Dilatación: ΔL = αL_0ΔT. Primera ley: ΔU = Q − W. Eficiencia = W/Q caliente.', 'Un gas a 300 K y 2 atm se calienta a 600 K sin cambiar de volumen: 4 atm', 'Pasa siempre a kelvin antes de dividir temperaturas.'),
  () => { const p = R(1, 6), k = pick([2, 3]); return I(`Un gas a ${p} atm y 300 K se calienta a ${300 * k} K sin cambiar de volumen. ¿Presión final en atm?`, p * k, `P/T constante: ${p}·${k}.`, p, p + k) },
  () => { const q = R(3, 9) * 100, w = R(1, 2) * 100; return I(`Un gas recibe ${q} J de calor y hace ${w} J de trabajo. ¿Cuánto cambia su energía interna, en J?`, q - w, `ΔU = ${q} − ${w}.`, q + w, w - q) },
  () => { const e = pick([20, 25, 30, 40, 50]), q = 2000; return I(`Una máquina recibe ${q} J y hace ${q * e / 100} J de trabajo. ¿Eficiencia en %?`, e, `${q * e / 100}/${q}.`, 100 - e, e * 2) },
  M(`La temperatura de un gas mide|la energía cinética media de sus moléculas|cuántas moléculas hay|su peso|su volumen|Es la idea central de la teoría cinética.
Si T de un gas ideal se duplica a presión constante, el volumen|se duplica|baja a la mitad|no cambia|se cuadruplica|Ley de Charles.
Dejan espacio entre los rieles del tren por|la dilatación térmica|la fricción|la gravedad|el sonido|El metal crece con el calor.
¿Qué pasa con la temperatura mientras hierve el agua a presión constante?|No cambia|Sube|Baja|Oscila|El calor se usa para cambiar de estado.
Ninguna máquina térmica tiene 100 % de eficiencia por|la segunda ley de la termodinámica|la ley de Hooke|la ley de Ohm|la ley de Boyle|Siempre se cede calor al foco frío.
En un proceso isotérmico de un gas ideal|ΔU = 0|Q = 0|W = 0|P no cambia|La energía interna depende solo de T.
Un refrigerador|usa trabajo para sacar calor de lo frío|crea frío|no gasta energía|enfría el cuarto si dejas la puerta abierta|El calor sale por atrás.`));
V('f07', 'f12', 'fis', 'Cargas, campo eléctrico y capacitores', 2, C('Coulomb: F = kq_1q_2/r^2. Campo: E = F/q. Voltaje: V = W/q. Capacitor: Q = CV; en paralelo se suman, en serie se suman los inversos.', 'Dos capacitores de 6 μF en serie equivalen a 3 μF', 'Los capacitores se suman al revés que las resistencias.'),
  () => { const f = R(2, 9) * 10, q = pick([2, 5, 10]); return I(`Una carga de ${q} C siente una fuerza de ${f} N. ¿Campo eléctrico en N/C?`, f / q, `E = ${f}/${q}.`, f * q, f - q) },
  () => { const c = R(2, 12), v = R(2, 12); return I(`Un capacitor de ${c} μF se conecta a ${v} V. ¿Carga en μC?`, c * v, `Q = ${c}·${v}.`, c + v, c * v * v / 2) },
  () => { const a = R(2, 9), b = R(2, 9); return I(`Capacitores de ${a} μF y ${b} μF en paralelo. ¿Capacitancia total en μF?`, a + b, 'En paralelo se suman.', a * b, Math.abs(a - b)) },
  () => { const [a, b, r] = pick([[3, 6, 2], [6, 12, 4], [10, 15, 6], [4, 12, 3], [20, 30, 12]]); return I(`Capacitores de ${a} μF y ${b} μF en serie. ¿Total en μF?`, r, `${a}·${b}/(${a} + ${b}).`, a + b, b - a) },
  M(`Las líneas de campo eléctrico salen de|las cargas positivas|las cargas negativas|los neutrones|los imanes|Y llegan a las negativas.
Si la distancia entre dos cargas se triplica, la fuerza|baja a la novena parte|baja a la tercera parte|sube 3 veces|no cambia|Inverso del cuadrado.
Cargar un cuerpo acercando otro sin tocarlo es por|inducción|contacto|frotamiento|convección|Las cargas se separan dentro del cuerpo.
El campo eléctrico dentro de un conductor en equilibrio es|cero|máximo|igual al de afuera|infinito|Por eso protege una jaula de Faraday.
En un circuito, la suma de voltajes en una malla cerrada es|cero|la corriente total|la resistencia|infinita|Segunda ley de Kirchhoff: conserva la energía.
En un nodo, la corriente que entra es|igual a la que sale|mayor que la que sale|menor que la que sale|cero siempre|Primera ley de Kirchhoff: conserva la carga.
Una pila convierte energía|química en eléctrica|eléctrica en química|mecánica en eléctrica|solar en eléctrica|Con una reacción de óxido-reducción.`));
V('f12', 'f13', 'fis', 'Magnetismo e inducción', 2, C('Una carga en movimiento crea campo magnético. Sobre un cable: F = BIL. Faraday: un flujo que cambia produce voltaje. Transformador: V_1/V_2 = N_1/N_2.', '100 vueltas a 120 V y 50 vueltas al otro lado: 60 V', 'Si nada cambia, no hay inducción.'),
  () => { const n1 = R(2, 9) * 100, k = pick([2, 4, 5, 10]), v = R(1, 6) * 20 * k; return I(`Un transformador tiene ${n1 * k} vueltas de entrada y ${n1} de salida. Entran ${v} V. ¿Cuántos salen?`, v / k, `${v}/${k}.`, v * k, v) },
  () => { const b = R(1, 5), i = R(2, 9), l = R(1, 4); return I(`Un cable de ${l} m con ${i} A está perpendicular a un campo de ${b} T. ¿Fuerza en N?`, b * i * l, 'F = BIL.', b * i, b + i + l) },
  M(`El experimento de Oersted mostró que|una corriente desvía una brújula|la luz es una onda|los imanes tienen un solo polo|la Tierra gira|Unió electricidad y magnetismo.
Una carga en reposo en un campo magnético siente|fuerza cero|fuerza máxima|un giro|una atracción al norte|Necesita moverse.
La ley de Lenz dice que la corriente inducida|se opone al cambio que la produce|aumenta el cambio|siempre va a la derecha|es cero|Por conservación de la energía.
Los transformadores funcionan con corriente|alterna|directa constante|ninguna|solo de pilas|El flujo debe cambiar.
El campo dentro de un solenoide largo es|casi uniforme|cero|máximo solo en las puntas|perpendicular a su eje|Va a lo largo del eje.
Las ecuaciones de Maxwell predijeron|las ondas electromagnéticas|los electrones|la gravedad|los neutrones|Y que viajan a la velocidad de la luz.
Los polos geográfico y magnético de la Tierra|no coinciden exactamente|coinciden siempre|no existen|están en el ecuador|Se llama declinación magnética.`));
V('f08', 'f14', 'fis', 'Espejos, lentes y luz', 2, C('Reflexión: ángulo de entrada = ángulo de salida. Snell: n_1sen θ_1 = n_2sen θ_2. Lentes: 1/f = 1/d_o + 1/d_i.', 'Objeto a 30 cm de una lente de f = 10 cm: 1/10 = 1/30 + 1/d, d = 15 cm', 'Convergente junta los rayos; divergente los separa y siempre da imagen virtual y chica.'),
  () => { const [o, i, f] = pick([[30, 15, 10], [60, 30, 20], [20, 20, 10], [12, 6, 4], [15, 30, 10], [40, 40, 20]]); return I(`Un objeto está a ${o} cm de una lente convergente de foco ${f} cm. ¿A cuántos cm se forma la imagen?`, i, `1/${f} − 1/${o} = 1/${i}.`, o - f, o + f) },
  () => { const n = pick([[1.5, 200000], [2, 150000], [1.2, 250000]]); return g4(`¿A qué velocidad va la luz en un material con índice ${n[0]}? (c = 300 000 km/s)`, `${n[1]} km/s`, [`${300000 * n[0]} km/s`, '300000 km/s', `${n[1] / 2} km/s`], 'v = c/n.') },
  M(`Al pasar del aire al vidrio, el rayo|se acerca a la normal|se aleja de la normal|no cambia nunca|se detiene|Va más lento.
Para corregir la miopía se usan lentes|divergentes|convergentes|planas|cilíndricas siempre|La imagen se formaba antes de la retina.
La reflexión total interna se aprovecha en|la fibra óptica|los espejos planos|los imanes|las pilas|El ángulo supera el crítico.
La imagen en un espejo plano es|virtual, derecha y del mismo tamaño|real e invertida|virtual y más grande|real y más chica|Está a la misma distancia, atrás.
El orden del espectro visible de menor a mayor frecuencia es|rojo, amarillo, verde, azul, violeta|violeta, azul, verde, amarillo, rojo|verde, rojo, azul, violeta, amarillo|azul, rojo, verde, amarillo, violeta|El violeta tiene más energía.
El experimento de la doble rendija muestra que la luz|se comporta como onda|solo es partícula|no se mueve|es sonido|Aparecen franjas de interferencia.
Los retrovisores laterales suelen ser espejos|convexos|cóncavos|planos y dobles|parabólicos|Dan más campo de visión.
La polarización demuestra que la luz es una onda|transversal|longitudinal|mecánica|estacionaria|Solo las transversales se polarizan.`));
V('f14', 'f15', 'fis', 'Átomo, núcleo y relatividad', 2, C('Fotón: E = hf. Alfa: núcleo de helio (−2 protones, −2 neutrones). Beta: un neutrón pasa a protón. Gamma: solo energía. Vida media: queda la mitad.', '^{238}U emite alfa: queda ^{234}Th', 'En toda reacción nuclear se conservan la suma de masas (A) y la de cargas (Z).'),
  () => { const z = R(84, 92), a = R(210, 238); return g4(`Un núcleo con Z = ${z} y A = ${a} emite una partícula alfa. ¿Qué queda?`, `Z = ${z - 2}, A = ${a - 4}`, [`Z = ${z + 1}, A = ${a}`, `Z = ${z - 2}, A = ${a - 2}`, `Z = ${z - 4}, A = ${a - 2}`], 'Alfa se lleva 2 protones y 2 neutrones.') },
  () => { const k = R(2, 5), t = R(2, 9); return g4(`La vida media es de ${t} días. ¿Qué fracción queda a los ${k * t} días?`, `1/${2 ** k}`, [`1/${2 * k}`, `1/${2 ** (k + 1)}`, `1/${k}`, `1/${k + 1}`].filter(x => x !== `1/${2 ** k}`), `${k} vidas medias.`) },
  P('¿Quién propuso el modelo de {x}?', '¿Cómo era el modelo atómico de {x}?', `esferas macizas indivisibles|Dalton
una masa positiva con electrones incrustados|Thomson
un núcleo pequeño con electrones alrededor|Rutherford
órbitas con energía fija|Bohr
orbitales de probabilidad|Schrödinger`),
  M(`Unir núcleos ligeros, como en el Sol, es|fusión|fisión|ionización|sublimación|Fisión es partir núcleos pesados.
En la emisión beta, el número de protones|sube 1|baja 1|baja 2|no cambia|Un neutrón se vuelve protón.
El experimento de la lámina de oro descubrió|el núcleo|el electrón|el neutrón|el fotón|Rutherford vio que algunas alfa rebotaban.
Según la relatividad especial, para quien ve un reloj en movimiento rápido, este|va más lento|va más rápido|va igual|se detiene siempre|Dilatación del tiempo.
La velocidad de la luz en el vacío|es igual para todos los observadores|depende de la fuente|es infinita|cambia con el color|Postulado de Einstein.
Si aumentas la intensidad de la luz sin cambiar su frecuencia, en el efecto fotoeléctrico salen|más electrones con la misma energía|electrones con más energía|menos electrones|protones|La energía depende de la frecuencia.
Las partículas también se comportan como ondas. Lo propuso|De Broglie|Newton|Faraday|Dalton|λ = h/p.`));

/* ───── Química ───── */
V('q01', 'q11', 'qui', 'Materia, mezclas y separación', 2, C('Elemento: un solo tipo de átomo. Compuesto: átomos unidos en proporción fija. Mezcla: se separa por medios físicos.', 'El agua es compuesto; el agua de mar es mezcla homogénea; la ensalada es mezcla heterogénea', 'Cambio físico: sigue siendo lo mismo. Químico: aparece otra sustancia.'),
  P('¿Con qué método separas {x}?', '¿Para qué sirve: {x}?', `arena y agua|filtración
alcohol y agua, por su punto de ebullición|destilación
limadura de hierro y arena|imantación
agua y aceite|decantación
los pigmentos de una tinta|cromatografía
sal disuelta en agua, dejando la sal|evaporación
las células de la sangre|centrifugación`),
  () => { const m = R(2, 9), v = R(2, 9), r = m * v; return I(`Un objeto pesa ${r} g y ocupa ${v} cm^3. ¿Densidad en g/cm^3?`, m, `${r}/${v}.`, r * v, r - v) },
  M(`¿Cuál es un cambio químico?|Quemar papel|Derretir hielo|Romper vidrio|Disolver azúcar|Aparecen sustancias nuevas.
¿Cuál es un compuesto?|CO_2|O_2|Aire|Bronce|Dos elementos unidos en proporción fija.
¿Cuál es una mezcla homogénea?|Aire filtrado|Granito|Agua con arena|Sopa con verduras|Se ve igual en todas partes.
¿Cuál es una propiedad intensiva?|Densidad|Masa|Volumen|Longitud|No depende de cuánta materia hay.
Paso de gas a líquido|Condensación|Fusión|Sublimación|Evaporación|Como en un vidrio frío.
En una reacción química en un frasco cerrado, la masa total|no cambia|aumenta|disminuye|se duplica|Ley de Lavoisier.
Hacia arriba y a la derecha en la tabla periódica, la electronegatividad|aumenta|disminuye|no cambia|se vuelve cero|El flúor es el máximo.
Al bajar en un grupo, el radio atómico|aumenta|disminuye|no cambia|desaparece|Hay más niveles de energía.`));
V('q04', 'q06', 'qui', 'Agua y disoluciones', 3, C('Molaridad = moles de soluto ÷ litros de disolución. % en masa = masa de soluto ÷ masa total × 100. Diluir: C_1V_1 = C_2V_2.', '20 g de sal en 180 g de agua: 20/200 = 10 %', 'Lo parecido disuelve lo parecido: polar con polar.'),
  () => { const s = R(1, 9) * 5, t = 100 * R(1, 3), a = t - s; return g4(`Disuelves ${s} g de azúcar en ${a} g de agua. ¿Porcentaje en masa?`, `${dec(s / t * 100)} %`, [`${dec(s / a * 100, 1)} %`, `${dec(s / t * 10)} %`, `${dec(a / t * 100)} %`], `${s}/${t}·100. La masa total es ${t} g.`) },
  () => { const c = pick([2, 3, 4, 6]), k = pick([2, 5, 10]), v = R(1, 5) * 10; return g4(`Tienes ${v} mL de una disolución ${c} M y agregas agua hasta ${v * k} mL. ¿Nueva concentración?`, `${dec(c / k)} M`, [`${c * k} M`, `${c} M`, `${dec(c / (k - 1 || 3), 2)} M`, `${dec(c / k / 2, 2)} M`].filter(x => x !== `${dec(c / k)} M`), `${c}·${v} = C·${v * k}.`) },
  () => { const m = pick([[40, 'NaOH'], [58.5, 'NaCl'], [180, 'glucosa']]), n = R(1, 4); return I(`¿Cuántos gramos de ${m[1]} necesitas para 1 L de disolución ${n} M? (masa molar ${m[0]} g/mol)`, m[0] * n, `${m[0]}·${n}.`, m[0], m[0] + n) },
  M(`El agua es buen disolvente de sales porque|es polar|es ligera|no tiene carga ni polos|hierve a 100 °C|Rodea a los iones.
El hielo flota porque|es menos denso que el agua líquida|es más denso|tiene más masa|no tiene moléculas|Los puentes de hidrógeno forman una red abierta.
Una disolución que ya no acepta más soluto está|saturada|diluida|neutra|insaturada|A esa temperatura.
La electrólisis del agua produce|H_2 y O_2, en proporción 2 a 1|H_2 y O_2, en proporción 1 a 2|solo O_2|CO_2 y H_2|2H_2O → 2H_2 + O_2.
¿Qué efecto hace visible un rayo de luz dentro de un coloide?|El efecto Tyndall|El efecto Doppler|La electrólisis|La combustión|Las partículas dispersan la luz.
¿Qué contamina un lago con exceso de algas (eutrofización)?|Fertilizantes con nitrógeno y fósforo|Sal de mesa|Oxígeno|Arena|Las algas acaban con el oxígeno.
El agua dura contiene muchos iones de|calcio y magnesio|sodio y potasio|cloro y flúor|hierro y oro|Forma sarro.
Ácido fuerte es el que en agua|se ioniza casi por completo|no se ioniza|es muy concentrado siempre|tiene pH 7|Fuerza no es lo mismo que concentración.
Una sal disuelta conduce electricidad porque tiene|iones que se mueven|electrones libres del agua|neutrones|átomos neutros|Es un electrolito.`));
V('q06', 'q07', 'qui', 'Aire, combustión y contaminación', 2, C('El aire seco tiene cerca de 78 % de nitrógeno, 21 % de oxígeno y 1 % de argón y otros. Combustión completa: da CO_2 y agua. Incompleta: CO y hollín.', 'CH_4 + 2O_2 → CO_2 + 2H_2O', 'Metal + oxígeno = óxido básico. No metal + oxígeno = óxido ácido.'),
  () => { const n = R(1, 6), h = 2 * n + 2; return I(`Al quemar por completo 1 mol de C_${n}H_{${h}}, ¿cuántos moles de agua se forman?`, h / 2, `Tiene ${h} hidrógenos y cada agua lleva 2.`, n, h) },
  P('¿Qué daño causa principalmente {x}?', '¿Qué contaminante se relaciona con: {x}?', `el SO_2|lluvia ácida
el CO_2|calentamiento global
los CFC|adelgazamiento de la capa de ozono
el CO|impide que la sangre lleve oxígeno
las partículas PM2.5|entran hasta los pulmones
el plomo|daño al sistema nervioso`),
  M(`El gas más abundante del aire es|N_2|O_2|CO_2|Ar|Cerca de 78 %.
El ozono de la estratosfera|filtra los rayos ultravioleta|calienta el suelo|produce lluvia|alimenta a las plantas|A nivel del suelo es contaminante.
SO_3 + H_2O →|H_2SO_4|H_2S|H_2SO_3|SO_2 + H_2O_2|Así se forma la lluvia ácida.
Oxidarse es|perder electrones|ganar electrones|ganar protones|perder neutrones|Reducirse es ganarlos.
En CO_2, el número de oxidación del carbono es|+4|−4|+2|0|Dos oxígenos de −2 suman −4.
¿Cuál es un óxido básico?|CaO|CO_2|SO_2|NO_2|Metal con oxígeno.
La inversión térmica empeora la contaminación porque|el aire frío queda atrapado abajo|sube la lluvia|se va el viento a la estratosfera|baja el oxígeno a cero|Los contaminantes no se dispersan.
¿Por qué es peligroso un calentador en un cuarto cerrado?|Puede producir CO|Produce ozono|Consume nitrógeno|Enfría el aire|El monóxido no se ve ni se huele. Ventila siempre.`));
V('q05', 'q08', 'qui', 'Química de los alimentos', 2, C('Carbohidratos: energía rápida (4 kcal/g). Proteínas: aminoácidos (4 kcal/g). Lípidos: 9 kcal/g. Vitaminas: regulan.', '10 g de grasa dan 90 kcal; 10 g de azúcar, 40', 'Proteína = cadena de aminoácidos unidos por enlace peptídico.'),
  () => { const c = R(5, 30), g = R(2, 15), p = R(2, 15); return I(`Un alimento tiene ${c} g de carbohidratos, ${p} g de proteína y ${g} g de grasa. ¿Cuántas kcal aporta?`, 4 * c + 4 * p + 9 * g, `4·${c} + 4·${p} + 9·${g}.`, 4 * (c + p + g), 9 * (c + p + g)) },
  P('La falta de {x} causa…', '¿Qué falta cuando hay {x}?', `vitamina C|escorbuto
vitamina D|raquitismo
hierro|anemia
yodo|bocio
vitamina A|ceguera nocturna
vitamina B1|beriberi`),
  M(`¿Cuál es un monosacárido?|Glucosa|Sacarosa|Almidón|Celulosa|No se puede partir en azúcares más simples.
La sacarosa está formada por|glucosa y fructosa|dos glucosas|glucosa y galactosa|dos fructosas|Es el azúcar de mesa.
Las grasas saturadas|no tienen dobles enlaces|tienen dobles enlaces|son proteínas|son vitaminas|Por eso suelen ser sólidas.
El enlace entre aminoácidos se llama|peptídico|iónico|glucosídico|metálico|Se libera agua al formarlo.
¿Cuál vitamina es soluble en agua?|C|A|D|K|A, D, E y K son solubles en grasa.
Cocer un huevo cambia la forma de sus proteínas. Eso es|desnaturalización|hidrólisis completa|combustión|fotosíntesis|Pierde su estructura, no sus aminoácidos.
¿Qué método conserva alimentos quitándoles agua?|Deshidratación|Refrigeración|Pasteurización|Enlatado al vacío|Las bacterias necesitan agua.
La celulosa no nos da energía porque|no tenemos la enzima para digerirla|no tiene glucosa|es una grasa|es un mineral|Sirve como fibra.`));
V('q08', 'q09', 'qui', 'Energía, velocidad y equilibrio', 2, C('ΔH < 0: exotérmica. ΔH > 0: endotérmica. Una reacción va más rápido con más temperatura, concentración, superficie o catalizador. En equilibrio, ida y vuelta van igual de rápido.', 'N_2 + 3H_2 ⇌ 2NH_3: subir la presión favorece el lado con menos moles de gas, el NH_3', 'Le Châtelier: el sistema se va hacia donde deshace tu cambio.'),
  () => { const a = R(2, 9) * 100, b = R(2, 9) * 100 + 50; return I(`Romper enlaces cuesta ${a} kJ y formar los nuevos libera ${b} kJ. ¿ΔH en kJ?`, a - b, `${a} − ${b}.`, b - a, a + b) },
  () => { const h = R(1, 9) * 100, n = R(2, 5); return I(`C + O_2 → CO_2 libera ${h} kJ por mol. ¿Cuántos kJ libera quemar ${n} mol?`, h * n, `${h}·${n}.`, h, h / n) },
  M(`Un catalizador baja|la energía de activación|el ΔH|la cantidad de producto|la temperatura final|Y no se gasta.
Para A ⇌ B, la constante de equilibrio es|[B]/[A]|[A]/[B]|[A][B]|[A] + [B]|Productos entre reactivos.
Si K es mucho mayor que 1, en el equilibrio hay sobre todo|productos|reactivos|catalizador|nada|K compara productos con reactivos.
En una reacción exotérmica en equilibrio, calentar favorece|los reactivos|los productos|a ninguno|al catalizador|Trata el calor como un producto más.
¿Por qué el aserrín arde más rápido que un tronco?|Tiene más superficie|Tiene más masa|Es otra sustancia|Tiene más ΔH|Más contacto con el oxígeno.
La entropía mide|el desorden|la masa|la velocidad|la acidez|Crece al pasar de sólido a gas.
Una reacción es espontánea cuando|ΔG < 0|ΔG > 0|ΔG = 0|ΔH > 0 siempre|ΔG = ΔH − TΔS.
La ley de Hess permite|sumar ΔH de varios pasos|medir el pH|balancear por tanteo|calcular la masa molar|El ΔH no depende del camino.`));
V('q09', 'q10', 'qui', 'Electroquímica y pH a fondo', 2, C('Celda galvánica: la reacción da electricidad. Celda electrolítica: gasta electricidad. Ánodo: oxidación. Cátodo: reducción. pH + pOH = 14.', 'En la pila de Daniell el zinc se oxida y el cobre se reduce', 'Ánodo y oxidación empiezan con vocal; cátodo y reducción, con consonante.'),
  () => { const p = R(1, 13); return I(`Una disolución a 25 °C tiene pH ${p}. ¿Cuál es su pOH?`, 14 - p, `14 − ${p}.`, p, 7) },
  () => { const c = pick([[-.76, .34, 'Zn y Cu'], [-.44, .80, 'Fe y Ag'], [-.76, .80, 'Zn y Ag'], [-.44, .34, 'Fe y Cu']]), v = c[1] - c[0]; return g4(`Potenciales de reducción: ${c[0]} V y ${c[1]} V (${c[2]}). ¿Voltaje de la pila?`, `${dec(v)} V`, [`${dec(c[1] + c[0])} V`, `${dec(v / 2)} V`, `${dec(-v)} V`], `Cátodo − ánodo = ${c[1]} − (${c[0]}).`) },
  M(`Cubrir una llave con plata usando corriente es|galvanoplastia|galvanizado en frío|destilación|fusión|La llave es el cátodo.
Los electrones en una pila van por el cable|del ánodo al cátodo|del cátodo al ánodo|en los dos sentidos|por el puente salino|El ánodo los suelta.
El puente salino sirve para|mantener neutras las disoluciones|dar electrones|calentar la pila|acelerar el metal|Deja pasar iones.
El hierro se protege con zinc porque el zinc|se oxida primero|no se oxida|es más duro|repele el agua|Es un ánodo de sacrificio.
Una disolución amortiguadora|resiste cambios de pH|siempre es ácida|no conduce|solo tiene agua|Ácido débil con su base conjugada.
HCl + NaOH →|NaCl + H_2O|NaH + ClOH|Na + Cl + H_2O|NaClO + H_2|Neutralización.
Según Brønsted-Lowry, un ácido|dona un protón|acepta un protón|dona un electrón|acepta neutrones|H^+ es un protón.
¿Cuántos mL de NaOH 1 M neutralizan 50 mL de HCl 2 M?|100|50|25|200|50·2 = 1·V.`));

/* ───── Biología ───── */
V(null, 'b08', 'bio', 'Seres vivos, ciencia y organización', 2, C('De menor a mayor: átomo, molécula, organelo, célula, tejido, órgano, sistema, organismo, población, comunidad, ecosistema, biosfera.', 'Corazón es un órgano; el conjunto de venados de un bosque es una población', 'Una hipótesis se puede poner a prueba; una ley describe; una teoría explica.'),
  M(`Conjunto de individuos de la misma especie en un lugar|Población|Comunidad|Ecosistema|Bioma|La comunidad junta varias especies.
Mantener estable el medio interno es|homeostasis|metabolismo|irritabilidad|adaptación|Como regular la temperatura.
En un experimento, el grupo control|no recibe el cambio que se prueba|recibe más dosis|es siempre más grande|se elige al final|Sirve para comparar.
La variable que cambia el investigador es la|independiente|dependiente|controlada|extraña|La dependiente es la que mide.
Molécula que forma la mayor parte de una célula|Agua|ADN|Proteína|Glucosa|Alrededor de 70 %.
Elementos más abundantes en los seres vivos|C, H, O, N|Fe, Cu, Zn, Mg|Na, Cl, K, Ca|Si, Al, Fe, O|Más fósforo y azufre.
¿Quién vio y nombró las primeras «células» en corcho?|Robert Hooke|Louis Pasteur|Charles Darwin|Gregor Mendel|En 1665.
Un tejido es un conjunto de|células parecidas con una función|órganos|sistemas|organismos|Como el tejido nervioso.
¿Qué biomolécula guarda la información genética?|Ácido nucleico|Lípido|Carbohidrato|Vitamina|ADN y ARN.
Responder a un estímulo del ambiente se llama|irritabilidad|homeostasis|anabolismo|nutrición|Como una planta que busca la luz.`));
V('b02', 'b06', 'bio', 'Reproducción', 3, C('Asexual: un progenitor, hijos iguales. Sexual: dos gametos, hijos distintos. Mitosis: profase, metafase, anafase, telofase. Meiosis: dos divisiones, mitad de cromosomas.', 'Una célula humana de 46 da dos de 46 por mitosis, o cuatro de 23 por meiosis', 'PMAT: profase, metafase, anafase, telofase.'),
  () => { const n = 2 * R(3, 24); return I(`Una célula tiene ${n} cromosomas. ¿Cuántos tiene cada célula que sale de la meiosis?`, n / 2, 'La meiosis deja la mitad.', n, 2 * n) },
  () => { const n = 2 * R(3, 24); return I(`Una célula tiene ${n} cromosomas. ¿Cuántos tiene cada célula hija de la mitosis?`, n, 'La mitosis conserva el número.', n / 2, 2 * n) },
  P('¿Qué pasa en {x}?', '¿En qué fase pasa esto: {x}?', `la profase|se condensan los cromosomas
la metafase|los cromosomas se alinean en el centro
la anafase|las cromátidas se separan
la telofase|se forman dos núcleos
la fase S|se copia el ADN
la citocinesis|se divide el citoplasma`),
  P('¿Qué organismo se reproduce por {x}?', '¿Cómo se reproduce {x}?', `gemación|la levadura
bipartición|la bacteria
esporas|el helecho
fragmentación|la planaria
polinización|la planta con flores`),
  M(`El intercambio de pedazos entre cromosomas homólogos ocurre en|la profase I de la meiosis|la mitosis|la telofase II|la interfase|Es el entrecruzamiento y da variabilidad.
Ventaja de la reproducción sexual|Más variabilidad genética|Es más rápida|No necesita pareja|Hijos idénticos|Ayuda a adaptarse.
La fecundación humana ocurre normalmente en|las trompas de Falopio|el útero|el ovario|la vagina|Después el embrión baja al útero.
La hormona que mantiene el endometrio después de la ovulación es|la progesterona|la insulina|la testosterona|la adrenalina|La produce el cuerpo lúteo.
El óvulo y el espermatozoide forman|el cigoto|la placenta|el blastocisto|el folículo|Es la primera célula.
¿Qué método protege del embarazo y también de infecciones de transmisión sexual?|El condón|La pastilla|El DIU|El parche|Es el único de la lista que hace las dos cosas.`));
V('b03', 'b09', 'bio', 'Herencia avanzada y ADN', 2, C('Codominancia: se ven los dos rasgos. Dominancia incompleta: sale una mezcla. Ligado al sexo: el gen está en el X. Un codón son 3 bases y da un aminoácido.', 'Flor roja × blanca con dominancia incompleta: todas rosas', 'Un hombre recibe su X de la mamá: por eso el daltonismo le llega por ella.'),
  () => { const n = 3 * R(5, 90); return I(`Un ARN mensajero codificante tiene ${n} bases. ¿Cuántos codones son?`, n / 3, `${n}/3.`, n, n * 3) },
  () => { const a = R(10, 40); return I(`En un ADN, ${a} % de las bases son adenina. ¿Qué porcentaje es guanina?`, 50 - a, `A = T = ${a}; G = C = (100 − ${2 * a})/2.`, a, 100 - a) },
  M(`Cruza AaBb × AaBb con dominancia completa. La proporción es|9:3:3:1|3:1|1:1:1:1|1:2:1|Segunda ley de Mendel.
Rr × Rr con dominancia incompleta da fenotipos|1:2:1|3:1|1:1|9:3:3:1|El intermedio es el doble.
Mamá portadora de daltonismo y papá sano. ¿Qué parte de los hijos hombres se espera daltónica?|1/2|0|1/4|todos|Recibe uno de los dos X de la mamá.
Una persona con sangre AB tiene los alelos|I^A e I^B|I^A e i|i e i|I^B e i|Son codominantes.
Papá O y mamá AB. Los hijos pueden ser|A o B|O o AB|solo O|solo AB|Reciben i del papá y A o B de la mamá.
La trisomía 21 causa|el síndrome de Down|la hemofilia|el albinismo|el daltonismo|Hay tres cromosomas 21.
La replicación del ADN es semiconservativa porque cada copia|tiene una hebra vieja y una nueva|es toda nueva|es toda vieja|pierde una hebra|Meselson y Stahl lo probaron.
La técnica que copia muchas veces un pedazo de ADN es|la PCR|la electroforesis|la cromatografía|la centrifugación|Reacción en cadena de la polimerasa.
CRISPR-Cas9 sirve para|cortar y editar ADN en un lugar elegido|teñir células|contar cromosomas|medir pH|La guía es un ARN.
El fenotipo es|lo que se ve o se mide|los genes que tienes|la suma de cromosomas|el ambiente|Depende del genotipo y del ambiente.`));
V('b05', 'b07', 'bio', 'Sistemas del cuerpo humano', 2, C('Circulatorio: transporta. Respiratorio: cambia gases. Digestivo: absorbe. Excretor: limpia la sangre. Nervioso y endocrino: coordinan. Inmune: defiende.', 'Aurícula derecha → ventrículo derecho → pulmones → aurícula izquierda → ventrículo izquierdo → cuerpo', 'Las arterias salen del corazón; las venas regresan.'),
  P('¿Qué hace {x}?', '¿Qué parte hace esto: {x}?', `el cerebelo|coordina el equilibrio y los movimientos
el bulbo raquídeo|controla la respiración y el latido
el hígado|produce bilis y limpia toxinas
el páncreas|produce insulina y enzimas digestivas
las plaquetas|ayudan a coagular
los glóbulos blancos|defienden de infecciones
el estómago|empieza a digerir proteínas con ácido
el intestino grueso|absorbe agua`),
  M(`La sangre con más oxígeno sale del corazón por|la aorta|la vena cava|la arteria pulmonar|la vena yugular|Del ventrículo izquierdo.
El espacio entre dos neuronas se llama|sinapsis|axón|dendrita|mielina|Ahí pasan los neurotransmisores.
Al inhalar, el diafragma|baja y se contrae|sube y se relaja|no se mueve|se divide|Aumenta el espacio del tórax.
Las vacunas funcionan porque|preparan células de memoria|matan bacterias directamente|suben la temperatura|cambian tu ADN|El cuerpo responde más rápido la siguiente vez.
¿Dónde empieza la digestión del almidón?|En la boca|En el estómago|En el intestino grueso|En el esófago|Con la amilasa de la saliva.
La hormona que baja el azúcar en la sangre es|la insulina|el glucagón|la adrenalina|la tiroxina|La hace el páncreas.
La glándula que dirige a muchas otras es|la hipófisis|la tiroides|el timo|el páncreas|Está en la base del cerebro.
Los antibióticos no sirven contra|virus|bacterias|ninguna infección|bacterias resistentes ni sensibles|Un virus no tiene lo que atacan.
La unidad de contracción del músculo es|el sarcómero|la neurona|el nefrón|el alvéolo|Con actina y miosina.`));

/* ───── Geografía ───── */
V('g01', 'g04', 'geo', 'Relieve, clima y agua', 2, C('Placas que chocan: montañas, volcanes, fosas. Que se separan: dorsales. Que se deslizan: fallas. Tiempo es hoy; clima es el promedio de muchos años.', 'La placa de Cocos se mete debajo de la Norteamericana: por eso tiembla en Guerrero', 'Más altitud o más latitud: más frío.'),
  P('¿Qué clima de Köppen corresponde a {x}?', '¿Dónde esperas un clima {x}?', `la selva lluviosa cerca del ecuador|A, tropical
el desierto de Sonora|B, seco
la costa del Mediterráneo|C, templado
Siberia|D, frío
la Antártida|E, polar`),
  M(`Teoría que propuso Wegener en 1912|Deriva continental|Expansión del universo|Big Bang|Selección natural|Los continentes encajan.
La falla de San Andrés es un límite de placas|transformante|divergente|convergente|de subducción|Se deslizan de lado.
¿Qué mueve las placas tectónicas?|La convección del manto|Los vientos|Las mareas|La rotación de la Luna|El material caliente sube y el frío baja.
¿Qué porcentaje aproximado del agua de la Tierra es dulce?|2.5 a 3 %|10 %|30 %|50 %|Y la mayor parte está en glaciares.
La corriente del Golfo|calienta el noroeste de Europa|enfría México|recorre el Pacífico|va de norte a sur|Lleva agua tibia del Caribe.
El fenómeno de El Niño calienta el agua del|Pacífico ecuatorial|Atlántico norte|Índico|Ártico|Cambia lluvias en todo el mundo.
Desgaste y transporte de roca por agua o viento|Erosión|Sedimentación|Vulcanismo|Fusión|Intemperismo es romperla sin moverla.
Una roca formada al enfriarse el magma es|ígnea|sedimentaria|metamórfica|orgánica|Como el basalto.
Un huracán necesita|mar por encima de unos 26 °C|mar helado|desierto|montañas|Saca su energía del agua tibia.
Las isotermas unen puntos con igual|temperatura|presión|altitud|lluvia|Isobaras: presión. Curvas de nivel: altitud.
La capa de la atmósfera donde ocurre el clima es|la troposfera|la estratosfera|la mesosfera|la termosfera|La más baja.`));
V('g03', 'g05', 'geo', 'Ambiente y organización del mundo', 2, C('Estado: territorio, población y gobierno. Huella ecológica: cuánta tierra y agua gastas. Desarrollo sostenible: cubrir lo de hoy sin quitarle a los de mañana.', 'La ONU nació en 1945; el Mercosur y la Unión Europea son bloques regionales', 'IDH = vida larga, educación e ingreso.'),
  P('¿Para qué existe {x}?', '¿Qué organismo se dedica a: {x}?', `la ONU|mantener la paz y la cooperación
la OMS|la salud mundial
la FAO|la alimentación y la agricultura
la UNESCO|la educación, la ciencia y la cultura
el FMI|la estabilidad de las monedas
la OPEP|coordinar la venta de petróleo
la OMC|las reglas del comercio`),
  M(`El tratado comercial vigente entre México, EE. UU. y Canadá es|el T-MEC|el Mercosur|la ALADI|la Unión Europea|Sustituyó al TLCAN en 2020.
El Índice de Desarrollo Humano mide|salud, educación e ingreso|solo ingreso|solo población|territorio y clima|Va de 0 a 1.
Una maquiladora|arma productos con piezas importadas|siembra maíz|extrae petróleo|da crédito|Son comunes en la frontera norte.
Tala sin control causa sobre todo|erosión y pérdida de especies|más lluvia|más suelo fértil|menos CO_2|El suelo queda sin protección.
¿Cuál es una energía renovable?|Geotérmica|Carbón|Gas natural|Petróleo|México es de los que más la usa.
Una megalópolis es|varias ciudades grandes unidas|una ciudad de un millón|un pueblo turístico|una capital|Como la del Valle de México.
Un país con pirámide de población ancha arriba tiene|muchos adultos mayores|muchos niños|mucha migración infantil|poca salud|Está envejeciendo.
El Acuerdo de París de 2015 busca|limitar el calentamiento global|prohibir los plásticos|repartir el agua|cerrar fronteras|Muy por debajo de 2 °C.
Un paraíso para muchas especies que no viven en otro lugar tiene muchas especies|endémicas|exóticas|domésticas|extintas|México es megadiverso.
La globalización es|más conexión económica y cultural entre países|el fin de los países|una sola moneda|un clima único|Con ventajas y desigualdades.`));

/* ───── Español ───── */
V('e02', 'e07', 'esp', 'Verbos, pronombres y clases de palabras', 3, C('Indicativo: hechos. Subjuntivo: deseos o dudas. Imperativo: órdenes. El pronombre reemplaza a un nombre y debe quedar claro a cuál.', '«Cantaba» es pretérito imperfecto; «canté», pretérito; «cantaría», pospretérito', 'Si puedes poner «ojalá» antes, es subjuntivo.'),
  P('¿En qué tiempo y modo está «{x}»?', '¿Qué verbo está en {x}?', `canté|pretérito de indicativo
cantaba|copretérito de indicativo
cantaré|futuro de indicativo
cantaría|pospretérito de indicativo
he cantado|antepresente de indicativo
había cantado|antecopretérito de indicativo
cante|presente de subjuntivo
cantara|pretérito de subjuntivo`),
  M(`¿Cuál es un verboide?|corriendo|corro|corrí|correría|Infinitivo, gerundio y participio no tienen persona.
«Aquel libro es mío.» «Aquel» es|adjetivo demostrativo|pronombre personal|adverbio|preposición|Acompaña a un sustantivo.
«El mío es aquel.» «Aquel» es|pronombre|artículo|adjetivo|conjunción|Va en lugar del nombre.
¿Cuál usa bien el gerundio?|Llegó corriendo|Hubo un choque, resultando dos heridos|Caja conteniendo libros|Se fue, regresando al otro día|Indica cómo llegó, al mismo tiempo.
«Si yo ___ rico, viajaría.»|fuera|sería|seré|soy|Condición irreal: subjuntivo.
¿Cuál es un sustantivo colectivo?|jauría|perro|mesas|alegría|Un nombre singular para un grupo.
«Bien» en «canta bien» es|adverbio|adjetivo|sustantivo|preposición|Modifica al verbo.
¿Cuál verbo es irregular?|caber|cantar|comer|vivir|Yo quepo.
«Ana le dijo a Luisa que su perro escapó.» El problema es que|no se sabe de quién es el perro|falta el verbo|sobra «que»|«escapó» lleva otra tilde|«Su» es ambiguo.
¿Cuál es la forma correcta?|haya|haiga|hayga|aiga|Del verbo haber: ojalá haya.
Pasado correcto de «conducir»|condujo|conducí|condució|conduzo|Verbo irregular.`));
V('e07', 'e08', 'esp', 'Oraciones simples y compuestas', 2, C('Coordinadas: valen por sí solas y las une y, pero, o, así que. Subordinadas: dependen de la principal. Sustantiva = «eso»; adjetiva = «el cual»; adverbial = cuándo, por qué, cómo.', '«Dijo que vendría»: subordinada sustantiva, porque es «dijo eso»', 'Cambia la parte dudosa por «eso». Si suena bien, es sustantiva.'),
  P('¿Qué tipo de oración une: «{x}»?', '¿Cuál es un ejemplo de {x}?', `Estudió y pasó|coordinada copulativa
Estudió, pero no pasó|coordinada adversativa
Estudias o trabajas|coordinada disyuntiva
Estudió, así que pasó|coordinada consecutiva
Me fui cuando llegaste|subordinada adverbial de tiempo
Me fui porque llovía|subordinada adverbial de causa
La casa que compré es azul|subordinada adjetiva
Sé que vendrás|subordinada sustantiva`),
  M(`¿Cuántos verbos conjugados tiene una oración simple?|Uno|Dos|Ninguno|Tres o más|Con dos o más es compuesta.
El predicado de «María está cansada» es|nominal|verbal|compuesto|impersonal|Verbo copulativo más atributo.
«Se venden casas.» La concordancia es correcta porque|«casas» es el sujeto|«se» es el sujeto|es impersonal|«casas» es objeto indirecto|Es pasiva refleja.
¿Cuál es impersonal?|Hay tres problemas|Llegaron tres problemas|Tres problemas son|Existen tres problemas|«Haber» no tiene sujeto: nunca «habían problemas».
«Aunque llueva, iré.» «Aunque llueva» es|concesiva|causal|final|condicional|Pone un obstáculo que no impide.
«Estudio para que me admitan.» La subordinada indica|finalidad|causa|tiempo|modo|Para qué.
El núcleo de «los tres primos de mi amiga» es|primos|tres|amiga|los|Es el sustantivo principal.
¿Cuál tiene complemento circunstancial de lugar?|Comimos en el parque|Comimos pozole|Comimos rápido|Comimos todos|Responde dónde.`));
V('e03', 'e09', 'esp', 'Significado y vicios del lenguaje', 2, C('Homófonas: suenan igual, se escriben distinto. Pleonasmo: repite de más. Cacofonía: suena feo. Anfibología: doble sentido. Barbarismo: palabra mal usada.', '«Vendo cuna para niño de madera» tiene doble sentido: anfibología', 'Lee en voz alta: el oído encuentra los errores.'),
  P('«{x}» es un ejemplo de…', '¿Cuál es un ejemplo de {x}?', `Salir para afuera|pleonasmo
Haiga|barbarismo
Vendo zapatos para niños de piel|anfibología
Juana nada, no traje nada de nada|cacofonía
Dijo de que venía|dequeísmo
OK, nos vemos en el meeting|extranjerismo`),
  P('¿Qué significa «{x}»?', '¿Qué palabra significa: {x}?', `cegar|quitar la vista
segar|cortar la hierba
cocer|cocinar con calor
coser|unir con hilo
abrasar|quemar
abrazar|rodear con los brazos
sabia|que tiene mucho conocimiento
savia|líquido de las plantas
basto|tosco, sin pulir
vasto|muy extenso`),
  M(`«Tubo» y «tuvo» son|homófonas|sinónimas|antónimas|parónimas|Suenan igual y se escriben distinto.
«Actitud» y «aptitud» son|parónimas|homófonas|sinónimas|antónimas|Se parecen, no son iguales.
«Banco» (asiento) y «banco» (de dinero) son|homónimas|parónimas|antónimas|hipónimas|Misma forma, otro significado.
«Rosa» respecto a «flor» es|hipónimo|hiperónimo|antónimo|parónimo|La rosa es un tipo de flor.
«Fue a la caza del venado» habla de|cazar|una casa|casarse|un cazo|Con z, de cazar.
«Él hizo ___ del partido.»|caso omiso|caso omizo|cazo omiso|caso ómiso|Ignorar algo.
«___ a tiempo si sales ya.»|Vas a llegar|Bas a llegar|Vaz a llegar|Vas a yegar|Del verbo ir.
«Sino» se usa en|No fue Ana, sino Luis|___ vienes, me enojo|Dime ___ puedes|Come ___ quieres|En condiciones va separado: «si no».
¿Cuál significa «dar por cierto»?|asumir como verdad|desmentir|dudar|ignorar|Aceptar sin comprobar.`));
V('e04', 'e10', 'esp', 'Redacción: mejorar un párrafo', 3, C('Quitar lo que sobra, agregar lo que falta, juntar ideas repetidas y poner la frase general antes de los detalles. Son las tareas de Redacción de la PAA.', '«El perro ladra. El perro es grande.» → «El perro grande ladra.»', 'Elige la opción más corta que diga lo mismo y no quede ambigua.'),
  M(`(1) El café llegó a México en el siglo XVIII. (2) Veracruz fue de los primeros lugares donde se sembró. (3) A mi tía le gusta con leche. (4) Hoy Chiapas es el mayor productor.¶¶¿Qué oración sobra?|La 3|La 1|La 2|La 4|Rompe el tema del párrafo.
Une sin repetir: «La ballena respira aire. La ballena es un mamífero.»|La ballena, que es un mamífero, respira aire.|La ballena respira aire, la ballena es un mamífero.|La ballena respira siendo mamífero aire.|Respira aire y es, la ballena, mamífero ella.|Integra las dos ideas en una.
¿Qué frase generaliza: «Ana corre, Luis nada y Eva escala»?|Los tres hacen deporte.|Ana es la más rápida.|Luis vive cerca del mar.|Eva tiene cuerdas.|Reúne lo común.
«Los volcanes pueden ser peligrosos. ___» ¿Qué oración da un ejemplo concreto?|En 1982, El Chichón destruyó varios pueblos de Chiapas.|Los volcanes son interesantes.|También hay montañas.|Esto es verdad.|Particulariza con un hecho.
Mejor primera oración para un párrafo que habla del origen, los usos y el precio del cacao|El cacao ha sido alimento, moneda y mercancía.|El cacao cuesta caro.|Me gusta el chocolate.|El cacao se tuesta.|Anuncia todo lo que sigue.
«Debido al hecho de que llovía, no fuimos.» Más conciso:|Como llovía, no fuimos.|Debido a que el hecho es que llovía, no fuimos.|No fuimos por el hecho debido de llover.|Llovía de hecho y debido a eso no fuimos.|Dice lo mismo con menos.
¿Dónde va mejor «Sin embargo, pocas sobreviven»? (1) La tortuga pone unos 100 huevos. (2) Las crías corren al mar. (3) Aves y cangrejos las esperan.|Después de la 2|Antes de la 1|Entre la 1 y la 2|En ningún lado|Contrasta con las crías que corren y prepara la 3.
«Me gusta leer, nadar y que me visiten.» Mejor:|Me gusta leer, nadar y recibir visitas.|Me gusta leer, el nado y que me visiten.|Me gusta la lectura, nadar y visitas.|Me gusta leer, nadar, y las visitas que me visitan.|Los elementos de una lista van en la misma forma.
«Al llegar a casa, el teléfono sonó.» El problema es que|parece que el teléfono llegó a casa|falta un verbo|«sonó» no lleva tilde|la coma sobra|Di quién llegó: «Al llegar yo a casa, sonó el teléfono».
¿Qué tono conviene en una solicitud a una universidad?|Formal y directo|Coloquial con apodos|Irónico|Con muchas exclamaciones|Depende del lector y del propósito.
(1) Por eso su población cayó. (2) El lobo mexicano fue cazado durante décadas. (3) Hoy se cría en reservas.¶¶Orden correcto|2, 1, 3|1, 2, 3|3, 2, 1|2, 3, 1|«Por eso» necesita una causa antes.
Para cerrar un párrafo sobre los daños del ruido en las ciudades conviene|Reducir el ruido, entonces, es cuidar la salud.|El ruido se mide en decibeles.|Hay muchas ciudades.|Además, los coches gastan gasolina.|Concluye con la idea principal.`));
V('e05', 'e11', 'esp', 'Textos dobles, gráficas y crítica literaria', 3, C('Dos textos: di en una frase qué opina cada uno y luego compara. Gráfica: lee título, ejes y unidades antes de la pregunta. Literatura: narrador, tono y qué se sugiere sin decirlo.', 'Texto 1 a favor por ahorro, texto 2 en contra por salud: coinciden en el tema, no en la razón', 'Una inferencia se apoya en una frase del texto que puedas señalar con el dedo.'),
  M(`Texto 1: Los zoológicos salvan especies: varias hoy existen gracias a su cría.¶Texto 2: Pocas especies criadas vuelven a la naturaleza; el dinero serviría más para proteger bosques.¶¶El autor del texto 2 respondería al 1 que|la cría rara vez resuelve el problema de fondo|los zoológicos no crían animales|los bosques no importan|todas las especies ya se salvaron|Acepta la cría, pero duda de su efecto.
Texto 1: Los zoológicos salvan especies: varias hoy existen gracias a su cría.¶Texto 2: Pocas especies criadas vuelven a la naturaleza; el dinero serviría más para proteger bosques.¶¶¿En qué coinciden?|En que importa conservar especies|En que hay que cerrar los zoológicos|En que la cría siempre funciona|En que los bosques están perdidos|Difieren en el cómo.
Tabla de lectores al mes: 2021, 40; 2022, 55; 2023, 50; 2024, 80.¶¶¿Entre qué años fue mayor el aumento?|2023 y 2024|2021 y 2022|2022 y 2023|Fue igual siempre|80 − 50 = 30.
Tabla de lectores al mes: 2021, 40; 2022, 55; 2023, 50; 2024, 80.¶¶¿Qué afirmación NO se puede sostener?|Los lectores aumentaron por la nueva biblioteca|En 2024 hubo el doble que en 2021|En 2023 bajaron|El máximo fue en 2024|La tabla no dice la causa.
«La abuela guardó el vestido sin mirarlo. Luego cerró el baúl con llave y, por primera vez en años, tarareó.»¶¶Lo más probable es que la abuela|se quitó un peso de encima|esté enojada con el vestido|haya perdido la llave|quiera vender el baúl|El tarareo «por primera vez en años» lo sugiere.
«La abuela guardó el vestido sin mirarlo. Luego cerró el baúl con llave y, por primera vez en años, tarareó.»¶¶El narrador es|externo, en tercera persona|la abuela|un personaje que habla de sí mismo|el vestido|No participa en la historia.
«Qué puntual», dijo Marta viendo el reloj: Raúl llegó dos horas tarde.¶¶El tono de Marta es|irónico|agradecido|neutral|alegre|Dice lo contrario de lo que piensa.
Un ensayo dice: «Aunque el estudio solo siguió a 20 personas, sus resultados invitan a investigar más».¶¶La actitud del autor es|cautelosa e interesada|de rechazo total|de certeza absoluta|burlona|Reconoce el límite y ve valor.
En una gráfica, el eje vertical empieza en 95 y no en 0. Eso puede|hacer ver más grande la diferencia|ocultar los datos|cambiar los números|hacerla más exacta|Fíjate siempre en la escala.
«El tiempo, ese ladrón paciente…» La figura es|personificación|hipérbole|onomatopeya|comparación con nexo|Le da un acto humano al tiempo.
¿Qué función tiene un ejemplo dentro de un texto que argumenta?|Apoyar una afirmación|Presentar el tema contrario|Cerrar el texto|Definir una palabra siempre|Es evidencia.
«Los datos son claros; lo que falta es voluntad.» El autor quiere|que se actúe|más investigación|que se corrijan los datos|que se espere|Dice que saber ya no es el problema.`));

/* ───── Literatura ───── */
V('t03', 't04', 'lit', 'Texto periodístico, dramático y poético', 3, C('Informativos: noticia, reportaje, entrevista. De opinión: artículo, editorial, columna. Mixtos: crónica. Drama: actos, escenas, diálogos, acotaciones. Poema: verso, estrofa, rima.', 'La noticia contesta qué, quién, cuándo, dónde, cómo y por qué', 'Si opina el periódico completo y sin firma, es editorial.'),
  P('¿Qué texto periodístico es: {x}?', '¿Cómo es {x}?', `cuenta un hecho reciente sin opinar|la noticia
investiga a fondo un tema con varias fuentes|el reportaje
relata un hecho en orden, con la mirada de quien lo vivió|la crónica
da la postura del periódico, sin firma|el editorial
son preguntas y respuestas con una persona|la entrevista
valora una obra o espectáculo|la reseña crítica
opina un autor que firma|el artículo de opinión`),
  M(`Las indicaciones entre paréntesis en una obra de teatro son|acotaciones|estrofas|epígrafes|diálogos|Dicen qué hace o cómo se ve.
Lo que dice un personaje solo en escena es|un monólogo|un diálogo|un coro|una acotación|También se llama soliloquio.
Un conjunto de versos es|una estrofa|un acto|un párrafo|una rima|Como un cuarteto.
El soneto tiene|14 versos endecasílabos|10 versos octosílabos|4 versos|20 versos alejandrinos|Dos cuartetos y dos tercetos.
Cuando solo coinciden las vocales, la rima es|asonante|consonante|libre|blanca|casa / cama.
«Mi hermosa amiga» tiene sinalefa. Eso quiere decir que|se juntan vocales de dos palabras en una sílaba|sobra una palabra|rima|falta un verso|mi-her / mo-sa a-mi-ga.
En la tragedia clásica, el protagonista|cae por el destino o un error|siempre se casa|es un animal|narra en verso libre|En la comedia el final es feliz.
Contar la historia empezando por el final o a la mitad es una narración|no lineal|lineal|circular siempre|omnisciente|Por ejemplo, in medias res.
El clímax es|el momento de mayor tensión|el inicio|el desenlace|la descripción|Después llega el desenlace.
Obra teatral de Rodolfo Usigli|El gesticulador|La casa de Bernarda Alba|Hamlet|Casa de muñecas|Teatro mexicano del siglo XX.
La casa de Bernarda Alba es de|Federico García Lorca|Lope de Vega|Juan Rulfo|Octavio Paz|Drama español de 1936.`));
V('t04', 't05', 'lit', 'Investigación documental', 2, C('Orden: tema, delimitar, buscar fuentes, fichas, esquema, borrador, revisión. Cita textual entre comillas; paráfrasis con tus palabras; las dos llevan fuente.', 'Rulfo, J. (1955). Pedro Páramo. Fondo de Cultura Económica.', 'Primero delimita: qué, dónde y cuándo.'),
  P('¿Qué ficha sirve para {x}?', '¿Para qué sirve {x}?', `anotar autor, título, editorial y año de un libro|la ficha bibliográfica
copiar una frase tal cual, entre comillas|la ficha textual
decir la idea del autor con tus palabras|la ficha de paráfrasis
juntar lo esencial de un capítulo|la ficha de resumen
anotar tu opinión sobre lo leído|la ficha de comentario`),
  M(`¿Cuál tema está mejor delimitado?|El voto femenino en México, 1937 a 1953|La historia|Las mujeres|México|Dice qué, dónde y cuándo.
¿Cuál es una fuente primaria?|Una carta de Benito Juárez|Una biografía de Juárez|Una enciclopedia|Un libro de texto|Viene de la época o del autor.
La hipótesis es|una respuesta provisional que se pondrá a prueba|la conclusión final|un resumen|la bibliografía|Se confirma o se rechaza.
¿Qué parte plantea el tema, el objetivo y la importancia?|La introducción|El desarrollo|Las conclusiones|El índice|Abre el trabajo.
¿Qué señal da confianza en una página web?|Autor, fecha y fuentes claras|Muchos anuncios|Que salga primero en el buscador|Letras grandes|Y que otra fuente lo confirme.
Copiar un párrafo sin comillas ni autor es|plagio|paráfrasis|cita textual|síntesis|Aunque cambies dos palabras.
Un esquema sirve para|ordenar las ideas antes de escribir|corregir la ortografía|citar autores|contar palabras|Es el plano del texto.
Las referencias al final van en orden|alfabético por autor|de tamaño|de aparición en la vida|al azar|Es lo habitual en APA.
En APA, una cita dentro del texto lleva|autor y año|solo el título|la editorial|el precio|(Rulfo, 1955).
Una síntesis se distingue del resumen porque|reorganiza con tus propias palabras|copia frases|es más larga|no menciona al autor|El resumen sigue el orden del original.`));

/* ───── Historia ───── */
V('h03', 'h08', 'his', 'Reforma y Porfiriato', 3, C('Plan de Ayutla (1854) → Leyes de Reforma y Constitución de 1857 → Guerra de Reforma → intervención francesa → Juárez → Díaz (1876 a 1911): paz, ferrocarriles y mucha desigualdad.', 'Cananea (1906) y Río Blanco (1907) fueron huelgas reprimidas', '«Orden y progreso», pero sin democracia ni reparto.'),
  D(`Se promulga la Constitución liberal|1857
Batalla de Puebla contra los franceses|1862
Fusilan a Maximiliano|1867
Muere Benito Juárez|1872
Plan de Tuxtepec de Porfirio Díaz|1876
Huelga de Cananea|1906
Huelga de Río Blanco|1907
Entrevista de Díaz con Creelman|1908`),
  M(`Los asesores positivistas de Díaz se llamaban|los científicos|los polkos|los cristeros|los yorkinos|Limantour era de ellos.
El Plan de Ayutla buscaba|quitar a Santa Anna|traer un emperador|apoyar a Díaz|anexarse a EE. UU.|Lo encabezó Juan Álvarez.
La Ley Lerdo obligó a|vender las tierras de la Iglesia y de comunidades|cerrar escuelas|pagar diezmo|formar ejércitos|Era sobre bienes de corporaciones.
Las compañías deslindadoras provocaron|concentración de tierras en pocas manos|reparto a los campesinos|industrialización del sur|fin de las haciendas|Muchos pueblos perdieron sus tierras.
Las tiendas de raya|endeudaban a los trabajadores|vendían barato|eran del gobierno|pagaban en oro|Pagaban con vales.
¿Quién escribió La sucesión presidencial en 1910?|Francisco I. Madero|Ricardo Flores Magón|Emiliano Zapata|Justo Sierra|Pedía elecciones libres.
Regeneración, periódico contra Díaz, lo publicaron|los hermanos Flores Magón|los científicos|los cristeros|los Serdán|Del Partido Liberal Mexicano.
El Tratado McLane-Ocampo daba a EE. UU.|paso por el istmo de Tehuantepec|Baja California|Yucatán|el petróleo|El Senado de EE. UU. no lo aprobó.
¿Quién fue el primer ministro de Justicia que limitó los fueros con su ley?|Benito Juárez|Miguel Lerdo|José María Iglesias|Melchor Ocampo|Ley Juárez, 1855.
El segundo Imperio lo apoyaron|los conservadores mexicanos y Napoleón III|los liberales|Estados Unidos|España y Rusia|Maximiliano resultó más liberal de lo que esperaban.`));
V('h04', 'h09', 'his', 'México de 1940 a hoy', 3, C('Milagro mexicano → crisis de 1982 → neoliberalismo: privatizaciones y TLCAN (1994) → alternancia en 2000.', '1968: Tlatelolco. 1985: sismo. 1994: TLCAN, EZLN y crisis en diciembre', 'Sustitución de importaciones: producir aquí lo que antes se compraba afuera.'),
  D(`Las mujeres votan por primera vez para presidente|1958
Matanza de Tlatelolco|1968
Reforma electoral que abre diputaciones de partido y legaliza al Partido Comunista|1977
Se nacionaliza la banca|1982
Sismo de la Ciudad de México|1985
Entra en vigor el TLCAN|1994
Alternancia: gana la presidencia un partido distinto al PRI|2000
Entra en vigor el T-MEC|2020`),
  M(`El desarrollo estabilizador buscaba|crecer con precios y peso estables|devaluar cada año|cerrar la industria|repartir toda la tierra|Entre los años cincuenta y 1970.
El modelo de sustitución de importaciones consistía en|producir en México lo que se compraba afuera|importar todo|exportar solo petróleo|eliminar aranceles|Protegía a la industria nacional.
La crisis de 1982 estalló por|la deuda externa y la caída del petróleo|un terremoto|una guerra|la falta de bancos|México no pudo pagar.
¿Qué hizo el neoliberalismo en México?|Vender empresas públicas y abrir el comercio|Nacionalizar minas|Cerrar fronteras|Subir aranceles|Desde los años ochenta.
La reforma al artículo 27 en 1992 permitió|vender o rentar tierras ejidales|expropiar el petróleo|votar a las mujeres|crear el IMSS|Se dio por terminado el reparto.
El IMSS nació en 1943 en el gobierno de|Manuel Ávila Camacho|Lázaro Cárdenas|Miguel Alemán|Adolfo López Mateos|De la «unidad nacional».
El programa Bracero llevó a mexicanos a|trabajar al campo de EE. UU.|estudiar a Europa|poblar el norte|la guerra de Corea|De 1942 a 1964.
El partido que hoy se llama PRI nació en 1929 como|PNR|PAN|PRD|PRM|Lo fundó Calles. PRM fue su segundo nombre.
¿Qué instituto organizó las elecciones con ciudadanos desde 1990?|IFE|IMSS|INBA|IPN|Hoy es el INE.
La caída económica de diciembre de 1994 se conoce como|el error de diciembre|el milagro mexicano|la Decena Trágica|el Maximato|El peso se devaluó de golpe.`));
V('h06', 'h10', 'his', 'Ideas del siglo XIX e imperialismo', 2, C('Liberalismo: libertades y mercado. Socialismo: propiedad común. Nacionalismo: un pueblo, un Estado. Imperialismo: buscar materias primas y mercados en África y Asia.', 'Italia se unificó en 1870 y Alemania en 1871', 'La industria necesitaba tres cosas: carbón, mercados y colonias.'),
  P('¿Qué defendía {x}?', '¿Qué corriente defendía: {x}?', `el liberalismo|libertades individuales y poco control del Estado
el socialismo científico|la lucha de clases y la propiedad colectiva
el anarquismo|eliminar el Estado
el nacionalismo|que cada nación tenga su propio Estado
el conservadurismo|mantener el orden y la tradición
el positivismo|la ciencia como único conocimiento válido`),
  M(`El canciller que unificó Alemania fue|Otto von Bismarck|Garibaldi|Metternich|Napoleón III|Con «sangre y hierro».
¿Quién luchó por la unidad de Italia con sus camisas rojas?|Giuseppe Garibaldi|Cavour|Mazzini|Víctor Manuel II|Tomó el sur en 1860.
En la Conferencia de Berlín (1884 y 1885) se|repartieron África|firmó la paz con Francia|creó la ONU|prohibió la esclavitud mundial|Sin invitar a africanos.
La doctrina Monroe decía|América para los americanos|un imperio donde no se pone el sol|paz, tierra y pan|divide y vencerás|1823, contra Europa.
El Congreso de Viena de 1815 quería|regresar a las monarquías de antes|repartir América|crear repúblicas|unificar Alemania|Después de Napoleón.
La Comuna de París (1871) fue|un gobierno obrero que duró poco|una feria|un tratado|una colonia|Terminó en represión.
La Restauración Meiji|modernizó Japón|cerró Japón|unió China|liberó la India|Desde 1868.
Las guerras del Opio abrieron al comercio británico a|China|Japón|Rusia|Egipto|Hong Kong pasó a los ingleses.
La Guerra Civil de EE. UU. (1861 a 1865) terminó con|la abolición de la esclavitud|la independencia del sur|la compra de Alaska|la caída de Lincoln en elecciones|Enmienda 13.
La segunda Revolución industrial se movió con|electricidad y petróleo|vapor y agua|energía nuclear|viento|Desde 1870, más o menos.`));
V('h07', 'h11', 'his', 'Entreguerras y mundo actual', 2, C('Versalles humilla a Alemania → crisis del 29 → fascismo y nazismo. Después de 1991: un mundo globalizado, con bloques económicos y nuevos conflictos.', 'El New Deal fue la respuesta de Roosevelt a la Gran Depresión', 'Fascismo: Italia, Mussolini. Nazismo: Alemania, Hitler. Franquismo: España, Franco.'),
  D(`Mussolini toma el poder en Italia|1922
Inicia la Guerra Civil española|1936
Se funda la ONU|1945
Se crea el Estado de Israel|1948
Crisis del petróleo por el embargo de la OPEP|1973
Se firma el Tratado de Maastricht, base de la Unión Europea|1992
Atentados a las Torres Gemelas|2001
Crisis financiera que empezó con las hipotecas en EE. UU.|2008
La OMS declara la pandemia de covid-19|2020`),
  M(`El New Deal consistió en|gasto público y empleo del Estado|cerrar bancos para siempre|entrar a la guerra|bajar los salarios|Contra la Gran Depresión.
La Sociedad de Naciones fracasó porque|no pudo detener las invasiones|nunca se creó|la dirigía Hitler|solo tenía dos países|EE. UU. ni siquiera entró.
La descolonización de Asia y África ocurrió sobre todo|después de 1945|antes de 1800|en 1914|en la Edad Media|India se independizó en 1947.
¿Quién dirigió la resistencia no violenta en la India?|Gandhi|Jinnah|Mandela|Ho Chi Minh|Con desobediencia civil.
La Revolución china de 1949 la ganó|Mao Zedong|Chiang Kai-shek|Sun Yat-sen|Deng Xiaoping|Nació la República Popular.
El conflicto en que se dividió Corea terminó en 1953 con|un armisticio|una victoria del norte|la reunificación|una anexión a China|Sigue dividida por el paralelo 38.
La Primavera Árabe empezó en|Túnez|Irán|Turquía|Arabia Saudita|A finales de 2010.
La Perestroika fue|una reforma económica en la URSS|un plan militar|un partido|una moneda|De Gorbachov, junto con la Glásnost.
¿Qué moneda usan muchos países de la Unión Europea desde 2002?|El euro|El marco|El franco|La libra|En billetes y monedas.
Nelson Mandela fue presidente de|Sudáfrica|Kenia|Nigeria|Egipto|Desde 1994, tras el apartheid.`));
V('h11', 'h12', 'his', 'Economía y sociedad', 2, C('Modos de producción: comunidad primitiva, esclavismo, feudalismo, capitalismo, socialismo. Oferta y demanda fijan el precio en el mercado. PIB: valor de todo lo que se produce en un año.', 'Si sube la demanda y la oferta sigue igual, el precio sube', 'Keynes: que el Estado gaste. Friedman: que el Estado no estorbe.'),
  P('¿Quién trabaja en {x}?', '¿En qué modo de producción la base son {x}?', `el esclavismo|personas que son propiedad de otras
el feudalismo|siervos atados a la tierra
el capitalismo|asalariados que venden su trabajo
la comunidad primitiva|todos, y reparten lo que consiguen`),
  M(`La inflación es|la subida general de precios|la caída del empleo|el aumento del PIB|la baja del dólar|El dinero compra menos.
El PIB mide|lo que se produce en un país en un periodo|la deuda|la población|las exportaciones solas|En valor de mercado.
Un monopolio es|un solo vendedor|muchos vendedores|un solo comprador|un impuesto|Puede fijar el precio.
El modelo neoliberal propone|menos Estado y más mercado|más empresas públicas|cerrar el comercio|precios fijos|Privatizar y abrir fronteras.
La plusvalía, según Marx, es|el valor que crea el obrero y no se le paga|el impuesto|el precio de la tierra|el ahorro|Base de la ganancia.
El GATT y luego la OMC buscaron|facilitar el comercio entre países|crear una moneda|dar armas|regular el clima|México entró al GATT en 1986.
Un sindicato sirve para|defender en grupo a los trabajadores|vender productos|cobrar impuestos|dirigir la empresa|Negocia el contrato colectivo.
Una ONG es|una organización sin fines de lucro y fuera del gobierno|una secretaría|un partido|un banco|Atiende causas sociales.
¿Cuál es un derecho político de los ciudadanos mexicanos?|Votar y ser votado|Tener casa propia|Trabajar en el gobierno sin examen|No pagar impuestos|A partir de los 18 años.
En México, ¿quién hace las leyes federales?|El Poder Legislativo|El Poder Ejecutivo|El Poder Judicial|El INE|Diputados y senadores.
El Estado benefactor se caracteriza por|dar salud, educación y seguridad social|no cobrar impuestos|vender todo|no tener leyes|Tuvo su auge a mediados del siglo XX.`));
V(null, 'h13', 'his', 'Qué estudia la Historia', 1, C('Fuente primaria: de la época. Secundaria: escrita después. El historiador compara fuentes, ubica el contexto y explica causas y consecuencias.', 'Un códice es fuente primaria; un libro de texto, secundaria', 'Siglo = años entre 100, y sube uno: 1810 es siglo XIX.'),
  () => { const a = R(501, 1999), s = Math.ceil(a / 100), ro = n => { let r = ''; for (const [v, t] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { r += t; n -= v } return r }; return g4(`¿A qué siglo pertenece el año ${a}?`, ro(s), [ro(s - 1), ro(s + 1), ro(s + 2)], a % 100 ? `${a}/100 = ${a / 100}: se sube al siguiente.` : 'Termina en 00: es el último año de ese siglo.') },
  M(`¿Cuál es una fuente primaria sobre la Conquista?|Las cartas de Hernán Cortés|Un documental de 2019|Tu libro de secundaria|Una novela actual|Las escribió un testigo.
La ciencia que estudia restos materiales es|la arqueología|la etimología|la cartografía|la filología|Trabaja con objetos y ruinas.
Interpretar la historia como lucha de clases es del|materialismo histórico|positivismo|historicismo|providencialismo|Marx y Engels.
El positivismo en historia buscaba|hechos comprobables con documentos|leyendas|opiniones|profecías|Leopold von Ranke es el nombre clave.
Dos sucesos simultáneos son|sincrónicos|diacrónicos|anacrónicos|cíclicos|Pasan al mismo tiempo.
Juzgar a los mexicas con las leyes de hoy es un|anacronismo|dato|contexto|método|Mezcla épocas.
¿Qué fue primero?|El Paleolítico|El Neolítico|La Edad de Bronce|La Edad de Hierro|Piedra antigua.
La historia ayuda sobre todo a|entender por qué el presente es como es|predecir fechas exactas|memorizar nombres|probar que siempre se repite|Causas y consecuencias.`));

/* ───── Inglés ───── */
V('i04', 'i10', 'ing', 'Everyday English', 2, C('Inglés de situaciones: familia, compras, trabajo, viajes, cine y noticias. Es lo que pide el IPN.', '— Can I help you? — Yes, I’m looking for a jacket.', 'La respuesta correcta contesta exactamente lo que preguntan.'),
  M(`— How much is this shirt? — ___|It’s twenty dollars.|It’s on Monday.|I’m fine, thanks.|Yes, it is.|«How much» pregunta precio.
— What do you do? — ___|I’m a nurse.|I’m doing homework.|I’m fine.|I do it.|Pregunta a qué te dedicas.
— Would you like to come to the movies? — ___|I’d love to!|Yes, I like movies yesterday.|I go.|No, I didn’t.|Aceptar una invitación.
— Where can I try this on? — The ___ is over there.|fitting room|checkout|parking lot|waiting room|Probador.
My mother’s sister is my ___.|aunt|niece|cousin|grandmother|Tía.
«The show was sold out» means|there were no tickets left|the show was cheap|the show was canceled|the show was boring|Agotado.
«I’m broke» means|I have no money|I am injured|I am tired|I am late|Coloquial.
— How often do you exercise? — ___|Twice a week.|Two years ago.|For an hour ago.|At the gym.|Pregunta frecuencia.
She applied ___ a job at a bank.|for|to|in|at|Apply for a job.
The headline says «Storm hits coast.» The storm|already reached the coast|will never arrive|was invented|left the country|Los titulares usan presente para algo que ya pasó.
— I have a terrible headache. — ___|You should get some rest.|You should to rest.|You must had rest.|You rest should.|Should + verbo base.
We usually ___ fireworks on New Year’s Eve.|set off|set up|put on|turn in|Lanzar cohetes.`),
  P('What is «{x}»?', '¿Cómo se dice {x}?', `a receipt|recibo
a neighbor|vecino
a deadline|fecha límite
a flight|vuelo
a salary|sueldo
a holiday|día festivo
a trailer|avance de película
a refund|reembolso
a coworker|compañero de trabajo
a hobby|pasatiempo`));
V('i08', 'i16', 'ing', 'Agreement, modifiers and possessives', 3, C('El verbo concuerda con el núcleo, no con lo de en medio. La frase del inicio describe a lo primero después de la coma. its = de ello; it’s = it is.', 'The box of old letters IS on the table', 'Tacha todo lo que va entre comas y vuelve a leer.'),
  M(`The results of the experiment, conducted over two years, ___ surprising.|were|was|is|has been|El núcleo es «results».
Neither the teacher nor the students ___ ready.|were|was|is|has been|Concuerda con el más cercano: students.
Running down the street, ___|she lost her hat.|her hat fell off.|the hat was lost.|it was her hat that fell.|Quien corre debe ir justo después de la coma.
The ___ offices are on the third floor. (varios abogados)|lawyers’|lawyer’s|lawyers|lawyers’s|Plural terminado en s: solo apóstrofo.
The committee announced ___ decision.|its|it’s|their’s|its’|Posesivo sin apóstrofo.
Every one of the paintings ___ been restored.|has|have|are|were|«Every one» es singular.
In 1905, Einstein ___ four groundbreaking papers.|published|publishes|has published|had been publishing|Fecha cerrada: pasado simple.
The scientist, along with her assistants, ___ the data now.|is reviewing|are reviewing|review|have reviewed|«Along with» no cambia el sujeto.
Each student must bring ___ own calculator.|his or her|its|there|they’re|«Each» es singular.
The novel is longer than ___|any other book by the author.|any other author.|the author.|other authors book.|Se compara libro con libro.
The telescope, ___ in 1990, still sends images.|launched|which launching|it launched|was launched|Participio que describe, sin verbo extra.
There ___ a pen and two notebooks on the desk.|is|are|were|have|En examen concuerda con el primero: a pen.
Between you and ___, the test was hard.|me|I|myself|mine|Después de preposición.
By the time the rescue team arrived, the storm ___.|had ended|has ended|ends|will end|Terminó antes de otra acción pasada.`));
V('i07', 'i11', 'ing', 'SAT: Words in Context', 3, C('Tapa las opciones, lee la frase completa y pon tu propia palabra. Luego busca la opción que más se le parezca.', 'The evidence was scant: only two fossils. → «scant» = muy poca', 'La palabra elegante no gana; gana la que encaja con la pista de la frase.'),
  M(`The desert appears lifeless, but this impression is ___: hundreds of species live just below the sand.¶¶Which choice completes the text with the most logical and precise word?|misleading|accurate|inspiring|widespread|El «but» dice que la impresión es falsa.
Because the manuscript was so fragile, curators handled it with ___ care, turning each page with a small paddle.¶¶Which word fits best?|meticulous|casual|excessive|reluctant|El detalle de la paleta muestra cuidado extremo.
Early reviewers found the symphony ___; it was only decades later that listeners came to admire its strange harmonies.¶¶Which word fits best?|off-putting|enchanting|predictable|celebrated|Contrasta con admirarla después.
The two studies seem to conflict, but Dr. Osei argues they can be ___ if we consider the age of the participants.¶¶Which word fits best?|reconciled|dismissed|repeated|published|Hacer que dos cosas dejen de chocar.
The governor’s speech was deliberately ___, allowing supporters on both sides to hear what they wanted.¶¶Which word fits best?|ambiguous|brief|passionate|factual|Que se puede entender de dos formas.
Far from being ___, the discovery resulted from fifteen years of planned work.¶¶Which word fits best?|accidental|important|methodical|expensive|«Far from» niega la opción.
As used in «the theory has gained currency among biologists», «currency» most nearly means|acceptance|money|speed|electricity|Que cada vez más la aceptan.
The new bridge design ___ the need for central supports, freeing the river for ships.¶¶Which word fits best?|eliminates|illustrates|increases|describes|El río queda libre.
Although the painter was ___ in public, her letters reveal a lively sense of humor.¶¶Which word fits best?|reserved|famous|talkative|generous|Opuesto a lo que muestran las cartas.
The fossil record is incomplete, so any claim about the species’ behavior must remain ___.¶¶Which word fits best?|tentative|definitive|popular|obsolete|Provisional, por falta de pruebas.
Critics called the policy shortsighted because it ___ immediate savings over lasting benefits.¶¶Which word fits best?|prioritized|combined|rejected|postponed|Puso primero el ahorro inmediato.
The enzyme does not start the reaction; it merely ___ it, making it a thousand times faster.¶¶Which word fits best?|accelerates|prevents|resembles|reverses|La misma frase lo explica.`));
V('i09', 'i12', 'ing', 'SAT: Main Ideas and Inferences', 3, C('Main idea: cubre todo el texto, ni más ni menos. Inference: lo que TIENE que ser cierto según el texto.', 'Si el texto dice «no había hierro ahí», se infiere que vino de otro lado', 'Descarta opciones con always, never o all, si el texto no lo dice.'),
  M(`Mangrove forests grow where rivers meet the sea. Their tangled roots slow the waves, trap mud and shelter young fish. When mangroves are cut, coastlines erode faster and fish catches decline.¶¶What is the main idea?|Mangroves protect coasts and support fisheries.|Mangrove roots are tangled.|Fish catches are declining everywhere.|Rivers erode coastlines.|Abarca raíces, costas y peces.
Mangrove forests grow where rivers meet the sea. Their tangled roots slow the waves, trap mud and shelter young fish. When mangroves are cut, coastlines erode faster and fish catches decline.¶¶What can be inferred?|Replanting mangroves could help local fishers.|All fish live in mangroves.|Waves are caused by mangroves.|Mangroves grow in deserts.|Si dan refugio a los peces, recuperarlos ayudaría.
Archaeologists found obsidian blades at a village in Oaxaca. Chemical tests matched them to a volcano 400 kilometers away; no obsidian exists near the village. This suggests that ___|the villagers took part in long-distance trade or travel.|the volcano erupted near the village.|the blades were modern copies.|obsidian forms in rivers.|El material tuvo que llegar de lejos.
In 1912 the astronomer Henrietta Leavitt noticed that certain stars pulse, and that brighter ones pulse more slowly. The pattern let others measure distances to galaxies, though she received little credit in her lifetime.¶¶What does the text say about Leavitt?|Her finding was useful to later astronomers.|She measured the distance to every galaxy.|She was famous in 1912.|She discovered the first star.|Otros la usaron para medir distancias.
Some birds learn songs from adults of their species. Birds raised in silence produce only simple, abnormal songs. Therefore, for these birds, singing normally ___|depends on hearing others.|is fully inherited.|happens only in winter.|requires silence.|Sin oír, no aprenden bien.
A library removed late fees. In one year, returned books rose 18 percent and new memberships doubled.¶¶Which statement is best supported?|Ending fees was followed by more returns and members.|Fees are illegal.|Every library should close.|People read less.|Solo repite lo que dicen los datos.
Octopus arms contain two-thirds of the animal’s neurons. An arm can explore a hole and grab food before the brain receives any signal. In this way, octopus arms ___|act with some independence from the brain.|control the ocean floor.|have no neurons.|are weaker than fins.|Actúan antes de que llegue la señal.
Though marketed as a health drink, the tea contains as much sugar as a soda.¶¶The author implies that the marketing is|misleading|generous|scientific|outdated|Contraste entre lo que dice y lo que tiene.
The chef sources vegetables within fifty kilometers. The menu, as a result, changes almost weekly.¶¶Why does the menu change?|Local crops vary with the season.|The chef dislikes repetition.|Customers demand cheaper food.|Vegetables are imported.|«As a result» une cercanía y cambio.
Glass was once so costly in Europe that nobles took their windows with them when they moved.¶¶This detail mainly shows|how valuable glass was.|that nobles liked travel.|how windows are made.|that houses were small.|Es un ejemplo del costo.`));
V('i12', 'i13', 'ing', 'SAT: Evidence and Data', 3, C('Primero subraya la afirmación. Luego busca el dato que habla de lo MISMO: mismo grupo, misma medida.', 'Afirmación: el abono ayudó a crecer. Evidencia: con abono, 30 cm; sin abono, 19 cm', 'Una opción puede ser cierta según la tabla y no servir para la afirmación.'),
  M(`Table: average height after 6 weeks. With compost: 30 cm. Without compost: 19 cm. With compost and shade: 21 cm.¶¶Which finding best supports the claim that shade limits growth even in good soil?|Plants with compost reached 30 cm, but only 21 cm when shaded.|Plants without compost reached 19 cm.|Compost plants grew more than plants without it.|All plants grew for six weeks.|Compara abono con y sin sombra.
Table: average height after 6 weeks. With compost: 30 cm. Without compost: 19 cm. With compost and shade: 21 cm.¶¶Which statement is accurate?|Compost plants without shade grew the most.|Shade doubled the growth.|Plants without compost were tallest.|Shaded plants did not grow.|30 es el mayor.
A researcher claims that crows remember human faces. Which finding would most directly support the claim?|Crows scolded people wearing the mask of someone who had trapped them years before.|Crows live in cities.|Crows eat many kinds of food.|Crows are larger than sparrows.|Reconocen el rostro mucho después.
A student claims that a poet describes winter as peaceful. Which invented line best illustrates the claim?|«The quiet snow laid its soft hands upon the roofs.»|«The wind broke every branch it could find.»|«We counted the days until spring.»|«The road was four miles long.»|«Quiet» y «soft» dan paz.
Survey of 200 commuters: bus 90, bike 50, car 40, walking 20.¶¶Which choice completes the sentence? «Commuters were more likely to bike than to drive: ___»|50 of the 200 biked, while 40 drove.|90 of the 200 took the bus.|20 of the 200 walked.|the survey had 200 people.|Es la única que compara bici y coche.
A biologist hypothesizes that frogs call less when traffic is loud. Which result would weaken the hypothesis?|Frogs near highways called as often as frogs in quiet areas.|Frogs near highways called half as often.|Traffic is louder at noon.|Frogs live near ponds.|Contradice lo que predice.
Two groups learned a list of words. Group A slept afterward and recalled 14 words; Group B stayed awake and recalled 9.¶¶The data best support the conclusion that|sleep may help memory.|sleep is unnecessary.|Group B was younger.|words are easy to learn.|El grupo que durmió recordó más.
A historian argues that the port grew because of the railway. Which fact best supports this?|Cargo tripled in the two years after the railway opened.|The port was founded in 1720.|The town had a famous theater.|Ships were made of wood.|Liga el crecimiento con la apertura.
Graph: a species’ population was 500 in 2000, 300 in 2010 and 450 in 2020, after protections began in 2011.¶¶Which statement is best supported?|The population recovered in part after protections began.|The population has never changed.|Protections caused the decline.|The population is larger than in 2000.|Subió de 300 a 450, sin llegar a 500.
To test whether music affects typing speed, which comparison is needed?|The same people typing with and without music|People who like music and people who don’t|Fast typists and slow typists|Typing in the morning and singing at night|Solo debe cambiar la música.`));
V('i13', 'i14', 'ing', 'SAT: Structure, Purpose and Paired Texts', 3, C('Function: ¿qué HACE la frase? Presenta, contrasta, da ejemplo, concluye. Textos dobles: resume cada uno en 5 palabras.', '«However, new data tell another story» → introduce un contraste', 'Busca verbos en la opción: introduces, challenges, illustrates.'),
  M(`Many people picture deserts as hot. Yet Antarctica, the largest desert on Earth, is frozen. What defines a desert is not heat but lack of rain.¶¶What is the function of the second sentence?|It gives an example that challenges a common belief.|It defines the word «desert».|It repeats the first sentence.|It describes a personal experience.|Antártida contradice la idea común.
Many people picture deserts as hot. Yet Antarctica, the largest desert on Earth, is frozen. What defines a desert is not heat but lack of rain.¶¶Which choice best describes the overall structure?|It presents a misconception, counters it and gives the correct definition.|It lists causes of climate change.|It compares two scientists.|It tells a story in order.|Idea común, contraejemplo, definición.
Text 1: Handwriting notes improves memory because it forces students to summarize.¶Text 2: In a recent replication, typists remembered as much as those who wrote by hand, once both groups reviewed their notes.¶¶How would the author of Text 2 most likely respond to Text 1?|Reviewing notes may matter more than how they are taken.|Handwriting should be banned.|Summarizing harms memory.|Students never review notes.|Con repaso, los dos quedaron iguales.
Text 1: Handwriting notes improves memory because it forces students to summarize.¶Text 2: In a recent replication, typists remembered as much as those who wrote by hand, once both groups reviewed their notes.¶¶Both authors would agree that|how students handle notes affects learning.|typing is always better.|notes are useless.|memory cannot be measured.|A los dos les importa el efecto de las notas.
«The inventor did not set out to change medicine; she wanted a quieter fan.»¶¶The sentence mainly serves to|show that a result was unplanned.|criticize medicine.|explain how fans work.|praise quiet rooms.|Quería otra cosa.
A paragraph describes a problem, then says «One town found an answer.» What will most likely follow?|A description of the town’s solution|A list of other problems|A definition of «town»|The author’s biography|Anuncia la solución.
The author writes: «To be sure, the method is slow.» The phrase «to be sure» signals|a concession|a conclusion|an example|a cause|Acepta un punto en contra.
The main purpose of a text that explains how tides form, using a bathtub as comparison, is to|clarify a process with a familiar image.|sell bathtubs.|argue that tides are harmful.|narrate a trip.|La comparación ayuda a entender.
Text 1 says a painting is by Rivera because of its style. Text 2 says chemical dating shows the paint was made after Rivera died.¶¶Text 2’s evidence|undermines the claim in Text 1.|supports the claim in Text 1.|is unrelated to Text 1.|proves the style is original.|Si es posterior, no pudo pintarlo.
Which verb best completes this summary? «The final sentence ___ the earlier claim by adding a limit: it is true only for adults.»|qualifies|repeats|rejects|illustrates|Qualify = matizar.`));
V('i14', 'i15', 'ing', 'SAT: Rhetorical Synthesis', 2, C('Te dan apuntes y una meta. No importa cuál frase es más bonita: gana la que cumple EXACTO la meta.', 'Meta: destacar una diferencia. La frase correcta menciona a los dos y en qué no se parecen', 'Lee la meta primero. Casi ni necesitas los apuntes.'),
  M(`Notes: • Axolotls live in Lake Xochimilco. • They regrow lost limbs. • Salamanders like the tiger salamander lose this ability as adults.¶¶Goal: emphasize a difference between the two animals.|Unlike adult tiger salamanders, axolotls can regrow lost limbs.|Axolotls live in Lake Xochimilco.|Both animals are salamanders.|Axolotls are famous in Mexico.|Nombra a los dos y su diferencia.
Notes: • Axolotls live in Lake Xochimilco. • They regrow lost limbs. • Scientists study them to heal human wounds.¶¶Goal: explain why scientists study axolotls.|Because axolotls regrow limbs, scientists study them for clues about healing wounds.|Axolotls live in one lake.|Scientists work in Mexico.|Axolotls have lost limbs.|Da la razón.
Notes: • The Eiffel Tower opened in 1889. • It was meant to stand 20 years. • Its use as a radio antenna saved it.¶¶Goal: introduce the tower to readers who do not know it.|The Eiffel Tower, a Paris landmark opened in 1889, was first planned to stand only 20 years.|Radio saved it.|It was saved in the end, as everyone knows.|Twenty years is a short time.|Explica qué es y dónde está.
Notes: • Kiln A fires at 900 °C. • Kiln B fires at 1200 °C. • Stoneware needs at least 1150 °C.¶¶Goal: recommend a kiln for stoneware.|Kiln B, which reaches 1200 °C, is hot enough for stoneware.|Both kilns are hot.|Kiln A fires at 900 °C.|Stoneware is a type of clay.|Une la necesidad con el horno.
Notes: • Study 1 (2010): 40 people. • Study 2 (2022): 4,000 people. • Both found that walking improves mood.¶¶Goal: emphasize a similarity.|Though very different in size, both studies found that walking improves mood.|Study 2 had 4,000 people.|Study 1 was done in 2010.|Study 2 was larger than Study 1.|Lo común es el resultado.
Notes: • Murals were painted on public walls. • Rivera, Orozco and Siqueiros led the movement. • Its aim was to teach history to people who could not read.¶¶Goal: state the aim of the movement.|Mexican muralism sought to teach history to people who could not read.|Rivera, Orozco and Siqueiros were painters.|Murals are large.|The walls were public.|Solo esa dice el propósito.
Notes: • Bees pollinate 35 % of crops. • Pesticides harm bees. • A 2018 rule limited three pesticides.¶¶Goal: present a cause and its effect.|Pesticides harm bees, which threatens the crops they pollinate.|A rule was passed in 2018.|Bees pollinate crops.|There are three pesticides.|Une causa y consecuencia.
Notes: • The Mpemba effect: hot water sometimes freezes before cold water. • It is named after Erasto Mpemba, a Tanzanian student.¶¶Goal: explain the origin of the name.|The effect is named after Erasto Mpemba, a Tanzanian student.|Hot water sometimes freezes first.|Cold water freezes.|Tanzania is in Africa.|Responde de dónde viene el nombre.`));

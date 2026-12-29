/**
 * Geometria da cena de abertura. O build usa para desenhar o primeiro quadro,
 * e o navegador usa para animar os seguintes.
 */
import { criarIso } from './iso';

const escala = 38;
export const iso = criarIso(escala, 400, 95);

const { ponto } = iso;
const n = (v: number) => v.toFixed(1);

export const posicaoTanque = { centro: [1.4, 1.5] as const, raio: 0.85, altura: 1.5 };
export const alvo = ponto(2.75, 3.5, 0.95);

/** Formas da água para um nível de 0 a 100. */
export function agua(nivel: number) {
  const [x, base] = ponto(...posicaoTanque.centro);
  const [, topo] = ponto(...posicaoTanque.centro, posicaoTanque.altura);
  const rx = +n(posicaoTanque.raio * 1.2247 * escala);
  const ry = +n(posicaoTanque.raio * 0.7071 * escala);
  const y = n(base - ((base - topo) * nivel) / 100);
  const curva = `A${rx} ${ry} 0 0 0 ${n(x + rx)} ${base}V${y}Z`;
  return {
    frente: `M${n(x - rx)} ${y}V${base}${curva}`,
    sombra: `M${x} ${y}V${n(base + ry)}${curva}`,
    topo: { cx: x, cy: y, rx, ry },
  };
}

/** Câmera: 0 mostra a planta inteira, e 1 chega perto da bomba. */
export function camera(zoom: number) {
  const suave = zoom * zoom * (3 - 2 * zoom);
  const entre = (a: number, b: number) => a + (b - a) * suave;
  const largura = entre(938, 440);
  return {
    viewBox: [entre(30, 135), entre(0, 18), largura, entre(640, 300)]
      .map((v) => v.toFixed(2))
      .join(' '),
    zoom: suave.toFixed(3),
    /** Mantém a etiqueta do mesmo tamanho enquanto a câmera se move. */
    etiqueta: largura / 938,
  };
}

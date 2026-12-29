/** Projeção isométrica: transforma caixas e cilindros em SVG, sem biblioteca 3D. */
type Ponto = [x: number, y: number, z?: number];
export interface Peca {
  /** Ordem de desenho: do fundo para a frente. */
  fundo: number;
  svg: string;
}

export function criarIso(escala: number, origemX: number, origemY: number) {
  const ponto = (x: number, y: number, z = 0): [number, number] => [
    +(origemX + (x - y) * 0.866 * escala).toFixed(1),
    +(origemY + (x + y) * 0.5 * escala - z * escala).toFixed(1),
  ];
  const pontos = (lista: Ponto[]) => lista.map((p) => ponto(...p).join()).join(' ');
  const face = (lista: Ponto[], classe: string) =>
    `<polygon class="${classe}" points="${pontos(lista)}"/>`;

  /** As classes terminam em -t (topo), -l (esquerda) e -r (direita). */
  const caixa = (
    [x, y, z]: [number, number, number],
    [w, d, h]: [number, number, number],
    classe = 'obj',
  ): Peca => ({
    fundo: x + w / 2 + y + d / 2 + z * 0.01,
    svg:
      face(
        [
          [x, y + d, z],
          [x + w, y + d, z],
          [x + w, y + d, z + h],
          [x, y + d, z + h],
        ],
        `${classe}-l`,
      ) +
      face(
        [
          [x + w, y, z],
          [x + w, y + d, z],
          [x + w, y + d, z + h],
          [x + w, y, z + h],
        ],
        `${classe}-r`,
      ) +
      face(
        [
          [x, y, z + h],
          [x + w, y, z + h],
          [x + w, y + d, z + h],
          [x, y + d, z + h],
        ],
        `${classe}-t`,
      ),
  });

  const cilindro = (
    [x, y, z]: [number, number, number],
    raio: number,
    altura: number,
    classe = 'obj',
  ): Peca => {
    const [cx, base] = ponto(x, y, z);
    const [, topo] = ponto(x, y, z + altura);
    const rx = +(raio * 1.2247 * escala).toFixed(1);
    const ry = +(raio * 0.7071 * escala).toFixed(1);
    const n = (v: number) => +v.toFixed(1);
    return {
      fundo: x + y + z * 0.01,
      svg:
        `<path class="${classe}-l" d="M${n(cx - rx)} ${topo}V${base}A${rx} ${ry} 0 0 0 ${n(cx + rx)} ${base}V${topo}Z"/>` +
        `<path class="${classe}-r" d="M${cx} ${topo}V${n(base + ry)}A${rx} ${ry} 0 0 0 ${n(cx + rx)} ${base}V${topo}Z"/>` +
        `<ellipse class="${classe}-t" cx="${cx}" cy="${topo}" rx="${rx}" ry="${ry}"/>`,
    };
  };

  /** Parede dividida em trechos, para que objetos na frente e atrás apareçam na ordem certa. */
  const parede = (x1: number, y1: number, x2: number, y2: number, altura: number): Peca[] => {
    const espessura = 0.16;
    const partes = Math.ceil(Math.max(x2 - x1, y2 - y1));
    const dx = (x2 - x1) / partes;
    const dy = (y2 - y1) / partes;
    return Array.from({ length: partes }, (_, i) =>
      caixa(
        [x1 + dx * i, y1 + dy * i, 0],
        [dx ? dx + 0.01 : espessura, dy ? dy + 0.01 : espessura, altura],
        'par',
      ),
    );
  };

  const desenhar = (pecas: (Peca | Peca[])[]) =>
    pecas
      .flat()
      .sort((a, b) => a.fundo - b.fundo)
      .map((p) => p.svg)
      .join('');

  return { ponto, pontos, caixa, cilindro, parede, desenhar };
}

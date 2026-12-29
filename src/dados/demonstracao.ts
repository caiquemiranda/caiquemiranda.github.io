import type { Idioma } from '@/i18n/textos';

/** Tudo aqui é fictício: planta, equipamentos, leituras e ordens de serviço. */
export type Sala = 'bombas' | 'eletrica' | 'producao' | 'deposito';

interface TextosEquipamento {
  nome: string;
  sala: string;
  local: string;
  analise: string;
  acao: string;
  prioridade: string;
}

export interface Equipamento {
  codigo: string;
  sala: Sala;
  /** Posição na planta. */
  posicao: [number, number, number];
  /** Caminho a pé desde a entrada. */
  caminho: [number, number][];
  /** Horas com falha, contadas desde a meia-noite do dia 1 (0 a 71). */
  falhas: number[];
  textos: Record<Idioma, TextosEquipamento>;
}

export const equipamentos: [Equipamento, ...Equipamento[]] = [
  {
    codigo: 'DF-07',
    sala: 'deposito',
    posicao: [13.5, 3, 1.1],
    caminho: [
      [8.5, 10.6],
      [8.5, 6.6],
      [13.5, 6.6],
      [13.5, 3],
    ],
    falhas: [2, 3, 26, 27, 50, 51],
    textos: {
      pt: {
        nome: 'Detector de fumaça',
        sala: 'Depósito',
        local: 'Depósito, corredor central',
        analise: 'Falha só de madrugada, entre 2h e 4h, em três noites seguidas.',
        acao: 'Verificar umidade e vedação da base',
        prioridade: 'Prioridade alta',
      },
      en: {
        nome: 'Smoke detector',
        sala: 'Warehouse',
        local: 'Warehouse, central aisle',
        analise: 'Fails only at night, between 2 and 4 a.m., three nights in a row.',
        acao: 'Check humidity and the base seal',
        prioridade: 'High priority',
      },
    },
  },
  {
    codigo: 'BB-02',
    sala: 'bombas',
    posicao: [2.75, 3.5, 0.95],
    caminho: [
      [8.5, 10.6],
      [8.5, 6.6],
      [2.75, 6.6],
      [2.75, 4.3],
    ],
    falhas: [14, 20, 34, 38, 41, 61, 63, 64, 65],
    textos: {
      pt: {
        nome: 'Bomba',
        sala: 'Casa de bombas',
        local: 'Casa de bombas, base 2',
        analise: 'Os desarmes ficam mais frequentes a cada dia.',
        acao: 'Medir corrente e vibração do motor',
        prioridade: 'Prioridade alta',
      },
      en: {
        nome: 'Pump',
        sala: 'Pump room',
        local: 'Pump room, base 2',
        analise: 'Trips become more frequent every day.',
        acao: 'Measure motor current and vibration',
        prioridade: 'High priority',
      },
    },
  },
  {
    codigo: 'VL-04',
    sala: 'bombas',
    posicao: [4.5, 1.5, 1],
    caminho: [
      [8.5, 10.6],
      [8.5, 6.6],
      [4.5, 6.6],
      [4.5, 2.1],
    ],
    falhas: [14, 34, 61],
    textos: {
      pt: {
        nome: 'Válvula',
        sala: 'Casa de bombas',
        local: 'Casa de bombas, saída do tanque',
        analise: 'As perdas de sinal acontecem junto com desarmes da BB-02.',
        acao: 'Inspecionar o cabo que passa pela BB-02',
        prioridade: 'Prioridade média',
      },
      en: {
        nome: 'Valve',
        sala: 'Pump room',
        local: 'Pump room, tank outlet',
        analise: 'Signal losses happen at the same time as trips of BB-02.',
        acao: 'Inspect the cable that runs past BB-02',
        prioridade: 'Medium priority',
      },
    },
  },
  {
    codigo: 'QD-01',
    sala: 'eletrica',
    posicao: [8.5, 0.65, 1.4],
    caminho: [
      [8.5, 10.6],
      [8.5, 1.3],
    ],
    falhas: [9, 33, 57],
    textos: {
      pt: {
        nome: 'Quadro elétrico',
        sala: 'Sala elétrica',
        local: 'Sala elétrica, painel central',
        analise: 'Uma falha por dia, sempre às 9h, na partida das máquinas.',
        acao: 'Conferir a sequência de partida',
        prioridade: 'Prioridade média',
      },
      en: {
        nome: 'Electrical panel',
        sala: 'Electrical room',
        local: 'Electrical room, central panel',
        analise: 'One fault a day, always at 9 a.m., when the machines start.',
        acao: 'Check the startup sequence',
        prioridade: 'Medium priority',
      },
    },
  },
];

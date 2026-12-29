/**
 * Animação da abertura. Cada quadro depende só do tempo, então dá para pausar,
 * repetir ou ir direto a uma etapa sem guardar estado.
 */
import { agua, alvo, camera } from '@/lib/cena';

interface TextosDinamicos {
  lang: string;
  estados: Record<'parada' | 'ligada' | 'desarmada', string>;
  etiquetas: Record<'parada' | 'ligada' | 'desarmada' | 'dia' | 'criada', string>;
}

const codigo = 'BB-02';
/** Início e duração de cada etapa, em segundos: operar, localizar, analisar e resolver. */
const etapas = [
  { inicio: 0, duracao: 6.5 },
  { inicio: 6.5, duracao: 5 },
  { inicio: 11.5, duracao: 5.5 },
  { inicio: 17, duracao: 6.5 },
];
const total = 23.5;

/** Progresso de 0 a 1 entre dois momentos. */
const trecho = (p: number, de: number, ate: number) =>
  Math.min(1, Math.max(0, (p - de) / (ate - de)));

function animar(palco: HTMLElement) {
  const um = <T extends Element = HTMLElement>(seletor: string): T => {
    const elemento = palco.querySelector<T>(seletor);
    if (!elemento) throw new Error(`Elemento ausente na abertura: ${seletor}`);
    return elemento;
  };
  const todos = <T extends Element = HTMLElement>(seletor: string) =>
    Array.from(palco.querySelectorAll<T>(seletor));

  const textos = JSON.parse(palco.dataset['textos'] ?? '{}') as TextosDinamicos;
  const decimal = new Intl.NumberFormat(textos.lang, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  const mapa = um<SVGSVGElement>('.planta');
  const etiqueta = um<SVGGElement>('.etiqueta');
  const etiquetaTexto = um<SVGTextElement>('.etiqueta text');
  const etiquetaFundo = um<SVGRectElement>('.etiqueta rect');
  const aguaFrente = um<SVGPathElement>('.agua-frente');
  const aguaSombra = um<SVGPathElement>('.agua-sombra');
  const aguaTopo = um<SVGEllipseElement>('.agua-topo');
  const fluxo = um<SVGPathElement>('.fluxo');
  const giro = um<SVGEllipseElement>('.giro');
  const caminho = um<SVGPathElement>('.caminho');
  const tecnico = um<SVGCircleElement>('.tecnico');
  const onda = um<SVGCircleElement>('.onda');
  const fios = todos<SVGPathElement>('.energia');
  const contato = (nome: string) => um<SVGGElement>(`[data-contato='${nome}']`);
  const [auto, nivelBaixo, falha, bobina] = [
    contato('auto'),
    contato('nivel'),
    contato('falha'),
    contato('bobina'),
  ];
  const nivel = um("[data-leitura='nivel']");
  const corrente = um("[data-leitura='corrente']");
  const estado = um("[data-leitura='estado']");
  const digitado = um('.busca span');
  const cursor = um('.busca i');
  const achado = um('.achado');
  const barras = todos('.barras i');
  const conclusao = um('.conclusao');
  const campos = todos('.os > div');
  const criada = um('.criada');
  const passos = todos('.passo');
  const verbos = todos('h1 span');
  const botao = um<HTMLButtonElement>('.controle button');
  const comprimento = caminho.getTotalLength();
  const estreita = matchMedia('(max-width: 44rem)');

  /** Só mexe na página quando o valor muda. */
  const anteriores = new Map<string, string>();
  function seMudou(chave: string, valor: string, aplicar: (valor: string) => void) {
    if (anteriores.get(chave) === valor) return;
    anteriores.set(chave, valor);
    aplicar(valor);
  }
  const surgir = (chave: string, elemento: HTMLElement, p: number) => {
    seMudou(chave, p.toFixed(2), (valor) => {
      elemento.style.opacity = valor;
      elemento.style.transform = p < 1 ? `translateY(${(1 - p) * 8}px)` : '';
    });
  };

  function quadro(t: number) {
    const atual = etapas.findLastIndex((e) => e.inicio <= t);
    const { inicio, duracao } = etapas[atual] ?? { inicio: 0, duracao: 1 };
    const p = (t - inicio) / duracao;
    // As etapas que não estão em andamento mostram o resultado final.
    const progresso = (etapa: number) => (etapa === atual ? p : 1);

    seMudou('etapa', String(atual), () => {
      passos.forEach((passo, i) => {
        passo.classList.toggle('vivo', i === atual);
        passo.style.setProperty('--progresso', '0');
        const titulo = passo.querySelector('button');
        if (i === atual) titulo?.setAttribute('aria-current', 'step');
        else titulo?.removeAttribute('aria-current');
      });
      for (const verbo of verbos) verbo.style.setProperty('--progresso', '0');
    });
    passos[atual]?.style.setProperty('--progresso', p.toFixed(3));
    verbos[atual - 1]?.style.setProperty('--progresso', p.toFixed(3));

    // 1. Operar: o ladder aciona a bomba, a corrente sobe e ela desarma.
    const operar = progresso(0);
    const desarmou = operar >= 0.74;
    const energia = desarmou ? 0 : trecho(operar, 0.1, 0.28) * 5;
    const ligada = energia >= 4;
    const religou = atual === 3 && p > 0.8;
    const rodando = (atual === 0 && ligada) || religou;
    fios.forEach((fio, i) => {
      const cheio = desarmou && i < 3 ? 1 : trecho(energia, i, i + 1);
      seMudou(`fio${i}`, (1 - cheio).toFixed(2), (valor) => {
        fio.style.strokeDashoffset = valor;
      });
    });
    auto.classList.toggle('ligado', operar > 0.02);
    nivelBaixo.classList.toggle('ligado', operar > 0.1);
    falha.classList.toggle('ligado', !desarmou);
    falha.classList.toggle('alarme', desarmou);
    bobina.classList.toggle('ligado', ligada);

    const cheio = 38 + 14 * trecho(operar, 0.28, 0.74);
    const amperes = ligada
      ? 12.4 + Math.sin(t * 9) * 0.15 + 6.4 * trecho(operar, 0.52, 0.74) ** 2
      : 0;
    seMudou('nivel', `${Math.round(cheio)}%`, (valor) => (nivel.textContent = valor));
    seMudou('corrente', `${decimal.format(amperes)} A`, (v) => (corrente.textContent = v));
    const situacao = desarmou ? 'desarmada' : ligada ? 'ligada' : 'parada';
    seMudou('situacao', situacao, () => {
      estado.textContent = textos.estados[situacao];
      estado.dataset['situacao'] = situacao;
    });

    // Na planta: água, tubo e bomba.
    const volume = cheio + (religou ? 4 * trecho(p, 0.8, 1) : 0);
    seMudou('volume', volume.toFixed(1), () => {
      const forma = agua(volume);
      aguaFrente.setAttribute('d', forma.frente);
      aguaSombra.setAttribute('d', forma.sombra);
      aguaTopo.setAttribute('cy', forma.topo.cy);
    });
    seMudou('rodando', String(rodando), () => {
      fluxo.style.opacity = rodando ? '1' : '0';
    });
    if (rodando) {
      fluxo.style.strokeDashoffset = (-t * 46).toFixed(1);
      giro.style.strokeDashoffset = (-t * 7).toFixed(2);
    }

    // 2. Localizar: a busca encontra a bomba, e o caminho é traçado.
    const localizar = progresso(1);
    const letras = Math.floor(trecho(localizar, 0.06, 0.3) * codigo.length + 0.01);
    seMudou('busca', codigo.slice(0, letras), (valor) => (digitado.textContent = valor));
    cursor.style.opacity = atual === 1 && localizar < 0.36 ? '1' : '0';
    surgir('achado', achado, trecho(localizar, 0.34, 0.44));
    const andado = atual === 0 ? 0 : 1 - (1 - trecho(localizar, 0.38, 0.86)) ** 3;
    seMudou('caminho', `${andado.toFixed(3)} ${religou}`, () => {
      const visivel = andado > 0 && !religou ? '1' : '0';
      const { x, y } = caminho.getPointAtLength(comprimento * andado);
      caminho.style.strokeDashoffset = String(1 - andado);
      caminho.style.opacity = visivel;
      tecnico.setAttribute('cx', x.toFixed(1));
      tecnico.setAttribute('cy', y.toFixed(1));
      tecnico.style.opacity = visivel;
    });

    // 3. Analisar: percorre 72 horas de registros.
    const analisar = progresso(2);
    const hora = Math.floor(trecho(analisar, 0.04, 0.62) * 72);
    seMudou('hora', `${hora} ${atual === 2}`, () => {
      barras.forEach((barra, i) => {
        barra.classList.toggle('visto', i < hora);
        barra.classList.toggle('agora', atual === 2 && i === hora);
      });
    });
    const falhaAgora =
      atual === 2 &&
      barras.slice(Math.max(0, hora - 2), hora).some((b) => b.classList.contains('falha'));
    surgir('conclusao', conclusao, trecho(analisar, 0.64, 0.74));

    // 4. Resolver: a OS é preenchida, e a bomba volta.
    const resolver = progresso(3);
    campos.forEach((campo, i) => {
      surgir(`campo${i}`, campo, trecho(resolver, 0.06 + i * 0.16, 0.14 + i * 0.16));
    });
    surgir('criada', criada, trecho(resolver, 0.58, 0.66));

    // Cores, etiqueta e câmera
    const alerta = atual === 0 ? desarmou : atual === 2;
    const clima = alerta ? 'laranja' : atual === 0 || religou ? 'verde' : 'azul';
    seMudou('clima', clima, (valor) => (palco.dataset['clima'] = valor));
    const parada = atual === 0 && !desarmou && !ligada;
    const cor = rodando ? '--verde' : parada ? '--suave' : '--laranja';
    seMudou('cor', cor, (valor) => {
      palco.style.setProperty('--cor-bomba', `var(${valor})`);
    });

    const { etiquetas } = textos;
    let rotulo = codigo;
    if (rodando) rotulo = etiquetas.ligada;
    else if (atual === 0) rotulo = desarmou ? etiquetas.desarmada : etiquetas.parada;
    else if (atual === 2) rotulo = `${etiquetas.dia} ${Math.min(3, 1 + Math.floor(hora / 24))}`;
    else if (atual === 3 && p > 0.58) rotulo = etiquetas.criada;
    seMudou('rotulo', rotulo, (valor) => {
      etiquetaTexto.textContent = valor;
      const largura = etiquetaTexto.getComputedTextLength() + 34;
      etiquetaFundo.setAttribute('width', largura.toFixed(1));
      etiquetaFundo.setAttribute('x', (-44 - largura).toFixed(1));
    });

    const zoom = [
      1,
      1 - trecho(p, 0.12, 0.4),
      0.62 * trecho(p, 0, 0.25),
      0.62 - 0.62 * trecho(p, 0, 0.2) + trecho(p, 0.6, 0.82),
    ][atual];
    const vista = camera(zoom ?? 0);
    const escala = vista.etiqueta * (estreita.matches ? 1.7 : 1.05);
    seMudou('camera', `${vista.viewBox} ${escala}`, () => {
      mapa.setAttribute('viewBox', vista.viewBox);
      mapa.style.setProperty('--zoom', vista.zoom);
      etiqueta.setAttribute('transform', `translate(${alvo}) scale(${escala.toFixed(3)})`);
    });

    const pulso = (t * 0.8) % 1;
    const mostrarOnda = !rodando && !parada;
    onda.style.transform = `scale(${falhaAgora ? 1.8 : (1 + pulso * 1.5).toFixed(2)})`;
    onda.style.opacity = mostrarOnda ? (falhaAgora ? '1' : (1 - pulso).toFixed(2)) : '0';
  }

  let t = 0;
  let tocando = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visivel = true;
  let anterior = 0;
  let pedido = 0;

  function avancar(agora: number) {
    // Depois de uma pausa longa, continua de onde parou.
    t = (t + Math.min(0.1, (agora - anterior) / 1000)) % total;
    anterior = agora;
    quadro(t);
    pedido = requestAnimationFrame(avancar);
  }
  function atualizar() {
    cancelAnimationFrame(pedido);
    botao.textContent = (tocando ? botao.dataset['pausar'] : botao.dataset['reproduzir']) ?? '';
    if (tocando && visivel) {
      anterior = performance.now();
      pedido = requestAnimationFrame(avancar);
    }
  }

  botao.addEventListener('click', () => {
    tocando = !tocando;
    atualizar();
  });
  passos.forEach((passo, i) => {
    passo.querySelector('button')?.addEventListener('click', () => {
      const etapa = etapas[i];
      if (!etapa) return;
      // Em pausa, mostra o resultado da etapa.
      t = tocando ? etapa.inicio : etapa.inicio + etapa.duracao - 0.01;
      quadro(t);
    });
  });
  // Fora da tela, a animação não gasta processamento.
  new IntersectionObserver((entradas) => {
    visivel = entradas.at(-1)?.isIntersecting ?? true;
    atualizar();
  }).observe(palco);
  // A largura da etiqueta depende da fonte.
  void document.fonts.ready.then(() => {
    anteriores.delete('rotulo');
    quadro(t);
  });

  if (!tocando) t = total - 0.01;
  quadro(t);
  atualizar();
}

const palco = document.querySelector<HTMLElement>('.palco');
if (palco) animar(palco);

/*
 * Janela de notas do apresentador. Ela é aberta pela apresentação (window.open) e as duas conversam por postMessage:
 * - a apresentação manda {tipo: 'mb-apresentacao:estado', indice, total, titulo, notas, proximo, passos, mostrados};
 * - esta janela manda 'mb-apresentacao:pronta' (ao abrir e enquanto estiver sem notícias), 'avancar', 'voltar' e 'ir'.
 * Só aceita mensagens da janela que a abriu. As notas chegam como HTML do próprio index.html e entram aqui limpas: só texto
 * e as marcações simples das notas (parágrafo, negrito, itálico, tecla), sem atributos.
 */
(() => {
    'use strict';

    const apresentacao = window.opener;
    const $ = (s) => document.querySelector(s);
    const PREFIXO = 'mb-apresentacao:';
    const SEM_NOTICIAS_MS = 3000;
    let ultimaNoticia = 0;
    let inicio = null;
    let total = 0;

    const ligada = () => apresentacao && !apresentacao.closed;

    function enviar(tipo, extra) {
        if (!ligada()) return;
        try {
            apresentacao.postMessage(Object.assign({ tipo: PREFIXO + tipo }, extra || {}), '*');
        } catch (e) {
            /* a janela da apresentação foi fechada */
        }
    }

    // Só as marcações das notas, sem atributos: o resto vira texto
    const PERMITIDAS = new Set(['P', 'B', 'STRONG', 'I', 'EM', 'KBD', 'SPAN', 'BR', 'UL', 'OL', 'LI']);

    function copiarLimpo(origem, destino) {
        origem.childNodes.forEach((n) => {
            if (n.nodeType === Node.TEXT_NODE) {
                destino.appendChild(document.createTextNode(n.textContent));
            } else if (n.nodeType === Node.ELEMENT_NODE) {
                if (PERMITIDAS.has(n.tagName)) {
                    const el = document.createElement(n.tagName.toLowerCase());
                    copiarLimpo(n, el);
                    destino.appendChild(el);
                } else {
                    copiarLimpo(n, destino);
                }
            }
        });
    }

    function mostrarNotas(html) {
        const alvo = $('[data-notas]');
        alvo.replaceChildren();
        const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
        copiarLimpo(doc.body, alvo);
        if (!alvo.textContent.trim()) {
            const p = document.createElement('p');
            p.className = 'vazio';
            p.textContent = 'Sem notas neste slide.';
            alvo.appendChild(p);
        }
        alvo.parentElement.scrollTop = 0;
    }

    function mostrarEstado(texto, ok) {
        const el = $('[data-estado]');
        el.textContent = texto;
        el.classList.toggle('ok', !!ok);
    }

    window.addEventListener('message', (e) => {
        if (!apresentacao || e.source !== apresentacao) return;
        if (location.protocol !== 'file:' && e.origin !== location.origin) return;
        const d = e.data;
        if (!d || typeof d !== 'object' || d.tipo !== PREFIXO + 'estado') return;

        const mudouDeSlide = $('[data-num]').dataset.indice !== String(d.indice);
        ultimaNoticia = Date.now();
        if (inicio === null) inicio = Date.now();
        total = Number(d.total) || 0;

        $('[data-num]').textContent = `${Number(d.indice) + 1} / ${total}`;
        $('[data-num]').dataset.indice = String(d.indice);
        $('[data-titulo]').textContent = String(d.titulo || '');
        document.title = `Notas · ${d.titulo || ''}`;
        if (mudouDeSlide || d.notas !== $('[data-notas]').dataset.html) {
            mostrarNotas(d.notas);
            $('[data-notas]').dataset.html = d.notas || '';
        }
        $('[data-proximo]').textContent = d.proximo ? String(d.proximo) : 'é o último slide';

        const passos = $('[data-passos]');
        if (Number(d.passos) > 0) {
            passos.hidden = false;
            const faltam = Number(d.passos) - Number(d.mostrados);
            passos.textContent = faltam > 0
                ? `Neste slide: ${d.mostrados} de ${d.passos} itens à mostra (faltam ${faltam} avanços)`
                : `Neste slide: os ${d.passos} itens já estão à mostra`;
        } else {
            passos.hidden = true;
        }
        mostrarEstado('Ligada à apresentação', true);
    });

    // Sem notícias (a apresentação recarregou ou ainda não respondeu): pede o estado de novo, sem parar
    function conferir() {
        if (!apresentacao) {
            mostrarEstado('Abra esta janela pela apresentação: botão de notas em outra janela, ou a tecla P.', false);
            return;
        }
        if (apresentacao.closed) {
            mostrarEstado('A apresentação foi fechada. Abra de novo e aperte P.', false);
            return;
        }
        if (Date.now() - ultimaNoticia > SEM_NOTICIAS_MS) {
            mostrarEstado('Procurando a apresentação…', false);
            enviar('pronta');
        }
    }

    // Relógio: tempo desde o primeiro slide recebido
    function relogio() {
        if (inicio === null) return;
        const s = Math.floor((Date.now() - inicio) / 1000);
        const h = Math.floor(s / 3600);
        const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
        const ss = String(s % 60).padStart(2, '0');
        $('[data-tempo]').textContent = h ? `${h}:${m}:${ss}` : `${m}:${ss}`;
    }

    // Tamanho do texto das notas (fica guardado neste navegador, quando dá)
    let tamanho = 24;
    try {
        const guardado = parseInt(localStorage.getItem('mb-notas-tamanho'), 10);
        if (guardado >= 14 && guardado <= 48) tamanho = guardado;
    } catch (e) {
        /* sem armazenamento: fica o padrão */
    }

    function aplicarTamanho(novo) {
        tamanho = Math.max(14, Math.min(48, novo));
        document.documentElement.style.setProperty('--tamanho-notas', tamanho + 'px');
        try {
            localStorage.setItem('mb-notas-tamanho', String(tamanho));
        } catch (e) {
            /* sem armazenamento */
        }
    }

    document.addEventListener('click', (e) => {
        const b = e.target instanceof Element ? e.target.closest('[data-acao]') : null;
        if (!b) return;
        const acao = b.dataset.acao;
        if (acao === 'avancar' || acao === 'voltar') enviar(acao);
        else if (acao === 'zerar') {
            inicio = Date.now();
            relogio();
        } else if (acao === 'maior') aplicarTamanho(tamanho + 2);
        else if (acao === 'menor') aplicarTamanho(tamanho - 2);
    });

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const emBotao = e.target instanceof Element && e.target.closest('button');
        switch (e.key) {
            case 'ArrowRight':
            case 'PageDown':
                e.preventDefault();
                enviar('avancar');
                break;
            case ' ':
                if (emBotao) return;
                e.preventDefault();
                enviar(e.shiftKey ? 'voltar' : 'avancar');
                break;
            case 'ArrowLeft':
            case 'PageUp':
                e.preventDefault();
                enviar('voltar');
                break;
            case 'Home':
                e.preventDefault();
                enviar('ir', { indice: 0 });
                break;
            case 'End':
                if (!total) return;
                e.preventDefault();
                enviar('ir', { indice: total - 1 });
                break;
            case '+':
            case '=':
                aplicarTamanho(tamanho + 2);
                break;
            case '-':
                aplicarTamanho(tamanho - 2);
                break;
        }
    });

    aplicarTamanho(tamanho);
    conferir();
    enviar('pronta');
    setInterval(conferir, 1500);
    setInterval(relogio, 1000);
})();

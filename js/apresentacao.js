/*
 * Motor da apresentação: um slide por vez, sem biblioteca nenhuma (funciona direto no GitHub Pages).
 *
 * Teclas: → / espaço / PageDown avançam; ← / PageUp voltam; Home e End vão ao começo e ao fim;
 * N abre as notas do apresentador; P abre as notas numa janela à parte (para o monitor de quem apresenta: a tela de todos fica só
 * com os slides, e a janela de notas acompanha e também passa os slides); V abre a visão geral; T liga a tela cheia; Esc fecha.
 * No celular: deslizar para o lado. O endereço guarda o slide (#capa, #clientes...), então dá para mandar o link de um slide.
 *
 * Num slide, os elementos com data-passo aparecem um de cada vez, a cada avanço, antes de ir para o próximo slide.
 * Os elementos com data-anima entram com animação quando o slide aparece (a ordem vem do --i de cada um).
 */
(() => {
    'use strict';

    const slides = Array.from(document.querySelectorAll('.slide'));
    if (!slides.length) return;

    const barra = document.querySelector('.progresso span');
    const contador = document.querySelector('[data-contador]');
    const painelNotas = document.querySelector('.painel-notas');
    const textoNotas = document.querySelector('[data-notas]');
    const visaoGeral = document.querySelector('.visao-geral');
    const listaVisao = document.querySelector('[data-lista-visao]');
    let atual = 0;

    // Cada slide tem id; os que vierem sem id ganham um pelo número
    slides.forEach((s, i) => {
        if (!s.id) s.id = 'slide-' + (i + 1);
        s.setAttribute('aria-roledescription', 'slide');
        s.setAttribute('aria-label', `${i + 1} de ${slides.length}: ${tituloDe(s)}`);
        // A ordem da animação: cada data-anima ganha --i se não tiver
        s.querySelectorAll('[data-anima]').forEach((el, j) => {
            if (!el.style.getPropertyValue('--i')) el.style.setProperty('--i', j);
        });
    });

    function tituloDe(s) {
        return s.dataset.titulo || s.querySelector('h1, h2')?.textContent.trim() || s.id;
    }

    function passosDe(s) {
        return Array.from(s.querySelectorAll('[data-passo]'));
    }

    function indiceDoEndereco() {
        const id = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
        if (!id) return 0;
        const porId = slides.findIndex((s) => s.id === id);
        if (porId >= 0) return porId;
        const n = parseInt(id, 10);
        return Number.isFinite(n) && n >= 1 && n <= slides.length ? n - 1 : 0;
    }

    // Mostra o slide i. todosOsPassos: ao voltar, o slide aparece completo
    function ir(i, todosOsPassos = false) {
        i = Math.max(0, Math.min(slides.length - 1, i));
        const anterior = slides[atual];
        atual = i;
        slides.forEach((s, j) => {
            const ativo = j === i;
            s.classList.toggle('ativo', ativo);
            s.classList.toggle('antes', j < i);
            s.classList.toggle('depois', j > i);
            s.setAttribute('aria-hidden', ativo ? 'false' : 'true');
            s.inert = !ativo;
        });
        const s = slides[i];
        passosDe(s).forEach((p) => p.classList.toggle('mostrado', todosOsPassos));
        if (anterior !== s || !s.classList.contains('animado')) {
            s.classList.remove('animado');
            void s.offsetWidth; // reinicia as animações de entrada
            s.classList.add('animado');
            s.scrollTop = 0;
        }
        atualizarInterface();
        const novo = '#' + s.id;
        if (location.hash !== novo) history.replaceState(null, '', novo);
    }

    function atualizarInterface() {
        const s = slides[atual];
        if (barra) barra.style.width = ((atual + 1) / slides.length) * 100 + '%';
        if (contador) contador.textContent = `${atual + 1} / ${slides.length}`;
        document.title = `${tituloDe(s)} · Sistema MB`;
        if (textoNotas) {
            const notas = s.querySelector('.notas');
            textoNotas.innerHTML = notas ? notas.innerHTML : '<p>Sem notas neste slide.</p>';
        }
        listaVisao?.querySelectorAll('button').forEach((b, j) => {
            if (j === atual) b.setAttribute('aria-current', 'true');
            else b.removeAttribute('aria-current');
        });
        enviarParaNotas();
    }

    function avancar() {
        const escondido = passosDe(slides[atual]).find((p) => !p.classList.contains('mostrado'));
        if (escondido) {
            escondido.classList.add('mostrado');
            // O que acabou de aparecer fica à vista (a conversa do Claude cresce para baixo)
            requestAnimationFrame(() => escondido.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
            enviarParaNotas();
            return;
        }
        if (atual < slides.length - 1) ir(atual + 1);
    }

    function voltar() {
        const mostrados = passosDe(slides[atual]).filter((p) => p.classList.contains('mostrado'));
        if (mostrados.length) {
            mostrados[mostrados.length - 1].classList.remove('mostrado');
            enviarParaNotas();
            return;
        }
        if (atual > 0) ir(atual - 1, true);
    }

    // ---- Notas, visão geral e tela cheia ----

    function alternarNotas(forcar) {
        if (!painelNotas) return;
        const abrir = forcar ?? painelNotas.hidden;
        painelNotas.hidden = !abrir;
        document.querySelector('[data-acao="notas"]')?.setAttribute('aria-pressed', String(abrir));
    }

    // ---- Notas numa janela à parte (notas.html) ----
    // A apresentação manda o slide atual para a janela de notas, e ela manda de volta "avançar", "voltar" e "ir". Se esta página
    // recarregar, a janela de notas pede o estado de novo ("pronta") e a ligação volta sozinha.
    const PREFIXO = 'mb-apresentacao:';
    let janelaNotas = null;

    function enviarParaNotas() {
        if (!janelaNotas || janelaNotas.closed) return;
        const s = slides[atual];
        const passos = passosDe(s);
        const notas = s.querySelector('.notas');
        try {
            janelaNotas.postMessage({
                tipo: PREFIXO + 'estado',
                indice: atual,
                total: slides.length,
                titulo: tituloDe(s),
                notas: notas ? notas.innerHTML : '',
                proximo: atual < slides.length - 1 ? tituloDe(slides[atual + 1]) : '',
                passos: passos.length,
                mostrados: passos.filter((p) => p.classList.contains('mostrado')).length,
            }, '*');
        } catch (e) {
            /* a janela de notas foi fechada */
        }
    }

    function abrirNotasEmJanela() {
        alternarNotas(false);
        const janela = window.open(new URL('notas.html', location.href).href, 'mb-notas', 'popup,width=980,height=720');
        if (!janela) {
            window.alert('O navegador bloqueou a janela de notas. Permita pop-ups para esta página e aperte P de novo.');
            return;
        }
        janelaNotas = janela;
    }

    window.addEventListener('message', (e) => {
        const d = e.data;
        if (!d || typeof d !== 'object' || typeof d.tipo !== 'string' || !d.tipo.startsWith(PREFIXO)) return;
        if (location.protocol !== 'file:' && e.origin !== location.origin) return;
        if (e.source !== janelaNotas) {
            // Só a janela de notas que esta página abriu (ou a que já estava aberta antes de a página recarregar) dá comandos
            if (d.tipo !== PREFIXO + 'pronta' || (janelaNotas && !janelaNotas.closed)) return;
            janelaNotas = e.source;
        }
        if (d.tipo === PREFIXO + 'pronta') enviarParaNotas();
        else if (d.tipo === PREFIXO + 'avancar') avancar();
        else if (d.tipo === PREFIXO + 'voltar') voltar();
        else if (d.tipo === PREFIXO + 'ir' && Number.isInteger(d.indice)) ir(d.indice, d.indice === slides.length - 1);
    });

    // Os dados reais chegam depois (preencher.js): as notas que citam números vão de novo, já preenchidas
    document.addEventListener('dados-prontos', enviarParaNotas);

    function montarVisaoGeral() {
        if (!listaVisao) return;
        listaVisao.innerHTML = '';
        slides.forEach((s, j) => {
            const li = document.createElement('li');
            const b = document.createElement('button');
            b.type = 'button';
            b.innerHTML = `<span class="vg-num">${j + 1}</span><span class="vg-titulo"></span>`;
            b.querySelector('.vg-titulo').textContent = tituloDe(s);
            b.addEventListener('click', () => {
                alternarVisao(false, false); // escolheu um slide: o foco não volta ao botão, para o espaço seguir avançando
                ir(j);
            });
            li.appendChild(b);
            listaVisao.appendChild(li);
        });
    }

    // A visão geral é uma janela: enquanto aberta, o resto da página fica inerte; ao fechar, o foco volta para onde estava
    let focoAntesDaVisao = null;
    const fundoDaVisao = [document.querySelector('main.deck'), document.querySelector('nav.controles')].filter(Boolean);

    function alternarVisao(forcar, devolverFoco = true) {
        if (!visaoGeral) return;
        const abrir = forcar ?? visaoGeral.hidden;
        if (abrir === !visaoGeral.hidden) return;
        visaoGeral.hidden = !abrir;
        fundoDaVisao.forEach((el) => { el.inert = abrir; });
        if (abrir) {
            focoAntesDaVisao = document.activeElement;
            atualizarInterface();
            listaVisao?.querySelector('[aria-current]')?.focus();
        } else {
            if (devolverFoco && focoAntesDaVisao instanceof HTMLElement && document.contains(focoAntesDaVisao)) focoAntesDaVisao.focus();
            else document.activeElement?.blur?.();
            focoAntesDaVisao = null;
        }
    }

    function alternarTelaCheia() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
            document.exitFullscreen?.();
        }
    }

    // ---- Teclado, botões e toque ----

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const alvo = e.target;
        const digitando = alvo instanceof HTMLElement && (alvo.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName));
        if (digitando) return;
        const emBotaoOuLink = alvo instanceof HTMLElement && alvo.closest('a, button');
        const visaoAberta = visaoGeral && !visaoGeral.hidden;

        switch (e.key) {
            case 'ArrowRight':
            case 'PageDown':
                if (visaoAberta) return;
                e.preventDefault();
                avancar();
                break;
            case ' ':
                if (visaoAberta || emBotaoOuLink) return;
                e.preventDefault();
                e.shiftKey ? voltar() : avancar();
                break;
            case 'ArrowLeft':
            case 'PageUp':
                if (visaoAberta) return;
                e.preventDefault();
                voltar();
                break;
            case 'Home':
                if (visaoAberta) return;
                e.preventDefault();
                ir(0);
                break;
            case 'End':
                if (visaoAberta) return;
                e.preventDefault();
                ir(slides.length - 1, true);
                break;
            case 'n':
            case 'N':
                alternarNotas();
                break;
            case 'p':
            case 'P':
                abrirNotasEmJanela();
                break;
            case 'v':
            case 'V':
                alternarVisao();
                break;
            case 't':
            case 'T':
                alternarTelaCheia();
                break;
            case 'Escape':
                if (visaoAberta) alternarVisao(false);
                else if (painelNotas && !painelNotas.hidden) alternarNotas(false);
                break;
        }
    });

    document.querySelectorAll('[data-acao]').forEach((b) => {
        b.addEventListener('click', () => {
            const acao = b.dataset.acao;
            if (acao === 'avancar') avancar();
            else if (acao === 'voltar') voltar();
            else if (acao === 'notas') alternarNotas();
            else if (acao === 'notas-janela') abrirNotasEmJanela();
            else if (acao === 'visao') alternarVisao();
            else if (acao === 'fechar-visao') alternarVisao(false);
            else if (acao === 'tela-cheia') alternarTelaCheia();
        });
    });

    // Links internos (#id de um slide) andam pela apresentação em vez de pular
    document.addEventListener('click', (e) => {
        const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
        if (!a) return;
        const j = slides.findIndex((s) => '#' + s.id === a.getAttribute('href'));
        if (j >= 0) {
            e.preventDefault();
            ir(j);
        }
    });

    let toqueX = null;
    let toqueY = null;
    document.addEventListener('touchstart', (e) => {
        toqueX = e.touches[0].clientX;
        toqueY = e.touches[0].clientY;
    }, { passive: true });
    document.addEventListener('touchend', (e) => {
        if (toqueX === null) return;
        const dx = e.changedTouches[0].clientX - toqueX;
        const dy = e.changedTouches[0].clientY - toqueY;
        toqueX = toqueY = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            dx < 0 ? avancar() : voltar();
        }
    }, { passive: true });

    window.addEventListener('hashchange', () => {
        const i = indiceDoEndereco();
        if (i !== atual) ir(i);
    });

    // ---- Começo ----
    montarVisaoGeral();
    document.documentElement.classList.add('js');
    ir(indiceDoEndereco());
})();

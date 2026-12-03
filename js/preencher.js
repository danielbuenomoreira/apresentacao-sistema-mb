/*
 * Preenche as telas desenhadas dos slides com os dados de js/dados.js (exemplo) ou, quando a apresentação é aberta pelo
 * próprio computador, com os de js/dados-reais.js (que não vai para o GitHub).
 *
 * No HTML: data-campo="numeros.processos" recebe o texto do valor; data-render="processos" (e os outros abaixo) recebe
 * uma lista montada aqui. Tudo entra como texto (textContent), nunca como HTML.
 */
(() => {
    'use strict';

    // ?exemplo no endereço força os dados de exemplo também no computador (para ver como fica o site público)
    const local = (location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname))
        && !new URLSearchParams(location.search).has('exemplo');

    function el(tag, classe, texto) {
        const e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texto !== undefined && texto !== null) e.textContent = String(texto);
        return e;
    }

    function chip(texto, tipo) {
        return el('span', 'chip' + (tipo ? ' ' + tipo : ''), texto);
    }

    function icone(classes) {
        const i = el('i', classes);
        i.setAttribute('aria-hidden', 'true');
        return i;
    }

    function valor(obj, caminho) {
        return caminho.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
    }

    const montar = {
        listas(alvo, d) {
            (d.listas || []).forEach((l) => {
                const s = el('span', l.on ? 'on' : '');
                if (l.alerta) s.appendChild(icone('fa-solid fa-triangle-exclamation')).style.color = 'var(--alert)';
                s.appendChild(document.createTextNode((l.alerta ? ' ' : '') + l.nome + (l.qtd != null ? ` (${l.qtd})` : '')));
                alvo.appendChild(s);
            });
        },

        // As listas do Início, em botões, com os procedimentos pendentes de cada uma
        'inicio-listas'(alvo, d) {
            (d.inicio?.listas || []).forEach((l) => {
                const s = el('span', l.alerta ? 'alerta' : '');
                if (l.alerta) s.appendChild(icone('fa-solid fa-triangle-exclamation'));
                s.appendChild(document.createTextNode(l.nome));
                if (l.qtd != null) s.appendChild(el('span', 'conta', l.qtd));
                alvo.appendChild(s);
            });
        },

        // A programação do Entre Nós, no jeito do cartaz
        'entre-nos'(alvo, d) {
            (d.entreNos?.itens || []).forEach((i) => {
                if (i.pausa) {
                    const li = el('li', 'pausa');
                    li.appendChild(icone('fa-regular fa-sun'));
                    const t = el('span');
                    t.appendChild(el('b', '', i.quando + ':'));
                    t.appendChild(document.createTextNode(' ' + i.texto));
                    li.appendChild(t);
                    alvo.appendChild(li);
                    return;
                }
                const li = el('li', [i.claro && 'claro', i.situacao === 'passou' && 'passou', i.destaque && 'destaque'].filter(Boolean).join(' '));
                if (i.situacao === 'hoje') li.setAttribute('aria-current', 'date');
                const dia = el('div', 'dia');
                dia.appendChild(el('b', '', i.dia));
                dia.appendChild(el('small', '', (i.situacao === 'hoje' ? 'HOJE · ' : i.destaque ? 'PRÓXIMO · ' : '') + i.semana));
                li.appendChild(dia);
                const texto = el('div');
                texto.appendChild(el('div', 'rotulo' + (i.cor ? ' ' + i.cor : ''), i.rotulo));
                texto.appendChild(el('div', 'titulo', i.titulo));
                li.appendChild(texto);
                alvo.appendChild(li);
            });
        },

        processos(alvo, d) {
            (d.processos || []).forEach((p) => {
                const tr = el('tr');
                const td1 = el('td');
                td1.appendChild(el('div', 'mono', p.numero));
                if (p.tambem) td1.appendChild(chip('também em ' + p.tambem));
                tr.appendChild(td1);
                tr.appendChild(el('td', '', p.cliente));
                tr.appendChild(el('td', '', p.resp));
                const td4 = el('td');
                td4.appendChild(el('div', '', p.andamento));
                td4.appendChild(el('small', 'pequeno', p.dia));
                tr.appendChild(td4);
                const td5 = el('td');
                td5.appendChild(chip(p.proc === 'feito' ? 'Feito' : 'Pendente', p.proc === 'feito' ? 'ok' : 'aviso'));
                if (p.sisbajud) {
                    td5.appendChild(document.createTextNode(' '));
                    td5.appendChild(chip('Sisbajud', 'alerta'));
                }
                tr.appendChild(td5);
                alvo.appendChild(tr);
            });
        },

        'detalhe-andamentos'(alvo, d) {
            (d.detalhe?.andamentos || []).forEach((a) => {
                const li = el('li');
                li.appendChild(el('span', 'mono', a.dia));
                li.appendChild(document.createTextNode(' ' + a.texto + ' '));
                if (a.novo) li.appendChild(chip('ainda não avisado', 'ouro'));
                alvo.appendChild(li);
            });
        },

        'detalhe-pecas'(alvo, d) {
            (d.detalhe?.pecas || []).forEach((p) => {
                const li = el('li');
                li.appendChild(icone('fa-regular fa-file-lines'));
                li.appendChild(document.createTextNode(` ${p.nome} `));
                li.appendChild(el('span', 'mono', p.dia));
                li.appendChild(document.createTextNode(' '));
                li.appendChild(p.drive ? chip('no Drive', 'ok') : chip('vai ao Drive à noite'));
                alvo.appendChild(li);
            });
        },

        'detalhe-anotacao'(alvo, d) {
            alvo.textContent = d.detalhe?.anotacao || 'Sem anotação ainda. Quem fizer a próxima providência escreve aqui o que falta.';
        },

        'email-itens'(alvo, d) {
            (d.email?.itens || []).forEach((i) => {
                const div = el('div', 'andamento');
                div.appendChild(el('b', 'mono', i.numero));
                div.appendChild(document.createTextNode(' · ' + i.cliente));
                div.appendChild(el('br'));
                div.appendChild(document.createTextNode(i.andamento));
                alvo.appendChild(div);
            });
        },

        'sisbajud-itens'(alvo, d) {
            (d.sisbajud?.itens || []).forEach((s) => {
                const tr = el('tr');
                tr.appendChild(el('td', 'mono', s.numero));
                tr.appendChild(el('td', '', s.cliente + (s.resp ? ' · ' + s.resp : '')));
                const td = el('td');
                td.appendChild(chip('pendente desde ' + s.marcado, 'alerta'));
                tr.appendChild(td);
                alvo.appendChild(tr);
            });
        },

        'cpf-itens'(alvo, d) {
            (d.cpf || []).forEach((c) => {
                const tr = el('tr');
                const td1 = el('td');
                td1.appendChild(el('div', '', c.cliente));
                td1.appendChild(el('small', 'pequeno', 'nº ' + c.no));
                tr.appendChild(td1);
                const td2 = el('td');
                td2.appendChild(el('div', '', `${c.trib} · ${c.classe}`));
                td2.appendChild(el('small', 'pequeno', `${c.orgao} · ${c.valor}`));
                tr.appendChild(td2);
                const td3 = el('td');
                td3.appendChild(chip('não visto', 'ouro'));
                tr.appendChild(td3);
                alvo.appendChild(tr);
            });
        },

        'ficha-pessoas'(alvo, d) {
            const pessoas = d.ficha?.pessoas || [];
            const mostrar = pessoas.slice(0, 4);
            mostrar.forEach((p) => {
                const c = el('div', 'campo');
                c.appendChild(el('small', '', `${p.tipo} · ${p.doc}${p.cidade ? ' · ' + p.cidade : ''}`));
                c.appendChild(el('b', '', p.nome));
                if (p.rep) c.appendChild(el('div', 'pequeno', 'Representante: ' + p.rep));
                alvo.appendChild(c);
            });
            if (pessoas.length > mostrar.length) {
                const n = pessoas.length - mostrar.length;
                alvo.appendChild(el('div', 'campo pequeno', `e mais ${n} pessoa${n > 1 ? 's' : ''} neste nº`));
            }
        },

        'ficha-processos'(alvo, d) {
            (d.ficha?.processos || []).forEach((p) => {
                const li = el('li');
                li.appendChild(el('span', 'mono', p.numero));
                li.appendChild(document.createTextNode(' · ' + p.listas));
                alvo.appendChild(li);
            });
        },

        helpdesk(alvo, d) {
            const coluna = alvo.dataset.coluna;
            const itens = d.helpdesk?.[coluna] || [];
            if (!itens.length) {
                alvo.appendChild(el('small', 'pequeno', 'Nenhum agora'));
                return;
            }
            itens.forEach((c) => {
                const div = el('div', 'cartao');
                div.appendChild(el('div', '', c.titulo));
                const rodape = el('small');
                rodape.appendChild(chip(c.prio, c.prio === 'Urgente' ? 'alerta' : c.prio === 'Atenção' ? 'aviso' : ''));
                if (c.solucao) {
                    rodape.appendChild(document.createTextNode(' '));
                    rodape.appendChild(chip('Solução', 'ok'));
                }
                if (c.atende) rodape.appendChild(document.createTextNode(' · atende: ' + c.atende));
                div.appendChild(rodape);
                alvo.appendChild(div);
            });
        },

        aniversarios(alvo, d) {
            (d.aniversarios || []).forEach((a) => {
                const li = el('li');
                li.appendChild(el('b', '', `${a.dia}/12 · ${a.nome}`));
                li.appendChild(document.createTextNode(' · ' + a.setor));
                alvo.appendChild(li);
            });
        },

        chat(alvo, d) {
            (d.claude || []).forEach((m, i) => {
                const div = el('div', 'msg ' + m.quem);
                if (i > 0) div.setAttribute('data-passo', 'entra');
                if (m.quem === 'claude') {
                    const quem = el('div', 'quem');
                    quem.appendChild(icone('fa-solid fa-asterisk'));
                    quem.appendChild(document.createTextNode(' Claude'));
                    div.appendChild(quem);
                    if (m.ferramenta) {
                        const f = el('div', 'ferramenta');
                        f.appendChild(icone('fa-solid fa-plug'));
                        f.appendChild(document.createTextNode(' mb-monitoramento › ' + m.ferramenta));
                        div.appendChild(f);
                    }
                }
                div.appendChild(el('div', '', m.texto));
                if (m.itens?.length) {
                    const ul = el('ul');
                    m.itens.forEach((t) => ul.appendChild(el('li', '', t)));
                    div.appendChild(ul);
                }
                if (m.fim) div.appendChild(el('div', '', m.fim)).style.marginTop = '6px';
                alvo.appendChild(div);
            });
        },
    };

    function preencher() {
        const d = window.DADOS || {};
        if (window.DADOS_REAIS) Object.assign(d, window.DADOS_REAIS);
        document.querySelectorAll('[data-campo]').forEach((alvo) => {
            const v = valor(d, alvo.dataset.campo);
            if (v !== undefined && v !== null) alvo.textContent = String(v);
        });
        document.querySelectorAll('[data-render]').forEach((alvo) => {
            const f = montar[alvo.dataset.render];
            if (!f) return;
            alvo.replaceChildren();
            f(alvo, d);
        });
        document.documentElement.dataset.dados = d.versao || 'exemplo';
        document.dispatchEvent(new CustomEvent('dados-prontos'));
    }

    if (local) {
        // Só no computador: tenta o arquivo de dados reais; sem ele, ficam os de exemplo
        const s = document.createElement('script');
        s.src = 'js/dados-reais.js';
        s.onload = preencher;
        s.onerror = preencher;
        document.head.appendChild(s);
    } else {
        preencher();
    }
})();

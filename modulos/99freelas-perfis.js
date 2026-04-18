// ==UserScript==
// @name         🎯 99Freelas — Preenchimento de Perfil
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  Preenche perfil no 99freelas automaticamente com 4 modelos
// @author       Robô 99Freelas
// @match        *://www.99freelas.com.br/profile/edit*
// @grant        GM_addStyle
// @run-at       document-end
// ==/UserScript==

(function () {
    'use strict';

    // =========================================================
    //  DADOS DOS 4 PERFIS
    // =========================================================

    const PERFIS = {
        1: {
            nome: 'Felipe',
            titulo: 'Ghostwriter e Engenharia Social',
            sobre: `Escrevo para Especialistas que desejam se comunicar com MQLs que pagam bem e pagam rápido [em 24hrs ou menos]

Provavelmente você é um profissional incrível;

Poderia estar entre os melhores na sua especialidade.

Mas sua comunicação não consegue causar impacto e evidenciar o quão bom você é.

E então!?

Poucos enxergam o seu valor.

E então!?

Você recebe menos do que os demais, que nem são tão bons quanto você.

Com certeza você já passou por isso.

Tem um serviço, mentoria ou oferta valiosa e precisa:

- Elaborar e Otimizar sua Proposta;
- Escrever seus Ads e Conteúdos
- Apresentar para seus clientes;

Mas ao digitar...

Parece uma porcaria!

Outro profissional escreve a mesma coisa, presta o mesmo serviço...E soa brilhante.

Então você se sente uma fraude.

Você precisar de uma camisa de força que vai aprisionar os seus piores instintos e os maus hábitos na sua comunicação.

Vamos limpar e organizar a ideias.

E se expressar com potência.

Sua comunicação não será mais confusa.

Será atraente e lucrativa.

Você transmitirá ser um especialista muito mais inteligente e competente, a melhor opção do seu mercado. Pago pela sua expertise e não pelo seu tempo

Seja bem-vindo!`,
            experiencia: `Está é uma carta exclusiva pra Especialistas que desejam cobrar R$5.000 + 10% (ou bem mais) por consultorias que levam só 2h30 para serem entregues.

Sempre te disseram que pra vender seu Conhecimento como Especialista, Mentor ou Infoprodutor você precisa...

- Acumular "experiência" (não passa de um falso perfeccionismo)
- fechar com clientes que pagam 500,00 (são os piores);
- trabalhar muito;

Mentiram para você...

Indo direto ao ponto:

Existem 3 tipos de clientes.

01/ os que tem mais TEMPO que DINHEIRO contam moedas pra te pagar e ainda acham que sabem mais que você, sempre com uma "correção"

02/ Grandes Players — eles têm $$$ pra te pagar, só não querem.

03/ os que têm mais $$$ que tempo — eles têm problemas urgentes e caros de manter. Querem fechar negócio o mais rápido possível.

Há uma forma pouco falada nos Bastidores das vendas de mentorias e consultorias que te permite vender o mesmo direcionamento que você já dá, sem vender mais uma "mentoria"

Minha proposta ousada:

Em 2h vamos implementar à 4 mãos a estrutura exata de Aquisição, pra que você feche Projetos e Direcionamentos de 5k-10k + % (ou mais) todos os meses.

Envie "2" na DM e te mostrarei os detalhes finos`,
            areasInteresse: ['chk154', 'chk125', 'chk33', 'chk42', 'chk41'],
            // values diretos do <select id="habilidades">
            habilidadesValues: ['1501', '1237', '1497', '1564', '929']
        },
        2: {
            nome: 'Henrique Rangel',
            titulo: 'Consultor de Automações',
            sobre: `Trabalho com Negócios que precisam escalar operações sem aumentar custos [projetos a partir de 3k com ROI em semanas]

Provavelmente você já perdeu oportunidades por processos lentos.

Poderia estar faturando o dobro com a mesma equipe.

Mas hoje, suas operações dependem de trabalho manual repetitivo que consome tempo e gera erros.

E então!?

Seu time fica sobrecarregado com tarefas operacionais.

E então!?

Você cresce devagar enquanto concorrentes escalam rapidamente com menos recursos.

Com certeza você já passou por isso.

Meu trabalho é como uma engenharia invisível que vai eliminar gargalos e multiplicar a capacidade produtiva do seu negócio.

Vou arquitetar fluxos inteligentes que trabalham 24/7 por você.

Sua operação não será mais um limitador de crescimento. Será uma máquina eficiente e lucrativa.

Te espero do outro lado.`,
            experiencia: `Esta é uma carta exclusiva pra Negócios que desejam investir R$8.000 + mensalidade em automações que eliminam gargalos e multiplicam capacidade em 3-5 dias.

Existem 3 tipos de "automatizadores":

01/ Os que cobram BARATO — Fazem fluxo simples, some quando dá problema.

02/ Software Houses Grandes — cobram 50k+, querem te vender sistema proprietário.

03/ Os que dominam Arquitetura de Processos + Execução Rápida — Mapeiam gargalos reais, implementam automações robustas e deixam tudo documentado.

Minha proposta ousada:

Trabalho com projetos pontuais ou recorrentes aplicando a estrutura exata de Mapeamento + Automação Inteligente, pra que você escale 3x-5x a capacidade operacional sem contratar mais gente.

Envie "AUTO" e te mostrarei como funciona na prática.`,
            areasInteresse: ['chk17', 'chk21', 'chk57', 'chk56', 'chk36'],
            habilidadesValues: ['1501', '1265', '7', '1564', '11']
        },
        3: {
            nome: 'Rangel',
            titulo: 'Dev/Osint/Crypto',
            sobre: `Trabalho com Empresas que não podem se dar ao luxo de vulnerabilidades [projetos a partir de 5k com análises profundas e soluções robustas]

Provavelmente você já se preocupou com a segurança dos seus sistemas.

Poderia estar com brechas críticas neste momento.

Mas na correria do dia a dia, segurança fica em segundo plano até que algo grave aconteça.

E então!? Dados sensíveis ficam expostos, sistemas vulneráveis.

E então!? Um incidente pode custar sua reputação, seus clientes, processos legais.

Meu trabalho é como uma blindagem inteligente que vai identificar cada ponto fraco e fortalecer a integridade dos seus ativos digitais.

Você terá tranquilidade para crescer sabendo que sua infraestrutura é sólida e seus clientes estão protegidos.

Te espero do outro lado.`,
            experiencia: `Esta é uma carta exclusiva pra Empresas que desejam investir R$10.000 + retainer em sistemas blindados e arquitetura robusta entregues em 5-7 dias.

Existem 3 tipos de desenvolvedores:

01/ Os que cobram BARATO — Código funciona "mais ou menos", sem testes, sem segurança.

02/ Consultorias Corporativas — cobram 100k+, burocracia infinita, você paga por hora, não por resultado.

03/ Os que dominam Arquitetura Defensiva + Entrega Objetiva — Pensam como atacante, constroem como engenheiro.

Minha proposta ousada:

Trabalho com projetos pontuais ou recorrentes aplicando Análise Ofensiva + Engenharia Defensiva, pra que você tenha sistemas protegidos contra ameaças reais.

Envie "DEV" e te mostrarei como funciona na prática.`,
            areasInteresse: ['chk17', 'chk21', 'chk57', 'chk56', 'chk36'],
            habilidadesValues: ['1501', '1159', '7', '1564', '11']
        },
        4: {
            nome: 'Henrique',
            titulo: 'Growth Hacker e Engenharia de Prompt',
            sobre: `Trabalho com Negócios que precisam crescer de forma sistêmica e previsível [projetos a partir de 4k com frameworks customizados]

Provavelmente você já tentou várias táticas de crescimento.

Poderia estar crescendo exponencialmente.

Mas hoje, seu crescimento é irregular, imprevisível, dependente de "tentativa e erro".

E então!? Você investe em ações isoladas sem visão sistêmica.

Meu trabalho é como a arquitetura de uma máquina de crescimento que vai transformar esforços dispersos em sistema coordenado de escala.

Você terá frameworks customizados que transformam crescimento em processo replicável.

Te espero do outro lado.`,
            experiencia: `Esta é uma carta exclusiva pra Negócios que desejam investir R$7.000 + % sobre resultado em crescimento sistêmico e IA aplicada entregues em 3-4 dias.

Existem 3 tipos de profissionais de crescimento:

01/ Os que cobram BARATO — Fazem relatório bonito, somem quando os números não sobem.

02/ Agências Grandes — cobram 30k+, fazem campanha genérica. Você é mais um cliente na fila.

03/ Os que dominam Growth Engineering + IA Aplicada — Constroem sistemas de crescimento personalizados.

Minha proposta ousada:

Trabalho com projetos pontuais ou recorrentes aplicando Growth Engineering + Prompt Engineering Avançado, pra que você escale com método e previsibilidade.

Envie "GROWTH" e te mostrarei como funciona na prática.`,
            areasInteresse: ['chk154', 'chk125', 'chk33', 'chk42', 'chk41'],
            habilidadesValues: ['1501', '1497', '1564', '929', '1237']
        }
    };

    // =========================================================
    //  UTILITÁRIOS
    // =========================================================

    const sleep = ms => new Promise(r => setTimeout(r, ms));

    function log(msg) {
        console.log('[🎯 Perfil99] ' + msg);
        const el = document.getElementById('cad99-status');
        if (el) el.textContent = msg;
    }

    async function preencherCampo(seletor, valor) {
        const el = document.querySelector(seletor);
        if (!el) { log('⚠️ Campo não encontrado: ' + seletor); return false; }
        el.style.outline = '3px solid #4caf50';
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        await sleep(200);
        el.focus();
        el.value = valor;
        el.dispatchEvent(new Event('input',  { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        await sleep(150);
        el.style.outline = '';
        return true;
    }

    async function preencherAreasInteresse(idsDesejados) {
        // 1. Desmarca todos os marcados atualmente
        const marcados = document.querySelectorAll('#areas-interesse input[type="checkbox"]:checked');
        marcados.forEach(cb => cb.click());
        await sleep(400);

        // 2. Para cada ID desejado: abre o accordion pai se fechado, depois marca
        for (const id of idsDesejados) {
            const cb = document.getElementById(id);
            if (!cb) { log('⚠️ Checkbox não encontrado: ' + id); continue; }

            // Abre o accordion (li.item-category pai)
            const li = cb.closest('li.item-category');
            if (li) {
                const itemsDiv = li.querySelector('.items');
                // Verifica se está fechado (display none ou height 0)
                if (itemsDiv && (itemsDiv.style.display === 'none' || getComputedStyle(itemsDiv).display === 'none')) {
                    const titulo = li.querySelector('.item-title');
                    if (titulo) { titulo.click(); await sleep(350); }
                }
            }

            if (!cb.checked) {
                cb.style.outline = '3px solid #4caf50';
                await sleep(150);
                cb.click();
                await sleep(200);
                cb.style.outline = '';
            }
        }
        log('✅ Áreas de interesse marcadas');
    }

    async function preencherHabilidades(values) {
        // Estratégia robusta: usar jQuery Select2 via val()+trigger se disponível,
        // senão manipula o <select> nativo diretamente
        const select = document.getElementById('habilidades');
        if (!select) { log('⚠️ Select habilidades não encontrado'); return; }

        // 1. Remove todas as seleções atuais
        Array.from(select.options).forEach(o => { o.selected = false; });

        // 2. Seleciona os values desejados
        const naoEncontrados = [];
        values.forEach(val => {
            const opt = select.querySelector('option[value="' + val + '"]');
            if (opt) {
                opt.selected = true;
            } else {
                naoEncontrados.push(val);
            }
        });

        if (naoEncontrados.length) {
            log('⚠️ Values não encontrados no select: ' + naoEncontrados.join(', '));
        }

        // 3. Dispara change para o Select2 reconhecer
        select.dispatchEvent(new Event('change', { bubbles: true }));
        await sleep(200);

        // 4. Se jQuery + Select2 disponível, sincroniza via API
        if (window.jQuery && jQuery('#habilidades').data('select2')) {
            try {
                jQuery('#habilidades').val(values).trigger('change');
                await sleep(300);
            } catch(e) { /* silencioso */ }
        }

        log('✅ Habilidades preenchidas (' + values.length + ')');
    }

    // =========================================================
    //  FUNÇÃO PRINCIPAL
    // =========================================================

    async function aplicarPerfil(numPerfil) {
        const perfil = PERFIS[numPerfil];
        if (!perfil) { log('❌ Perfil inválido: ' + numPerfil); return; }

        const btnAplicar = document.getElementById('cad99-btn-aplicar');
        if (btnAplicar) { btnAplicar.disabled = true; btnAplicar.textContent = '⏳ Preenchendo...'; }

        log('Iniciando perfil ' + numPerfil + '...');

        // Nome
        await preencherCampo('#nome', perfil.nome);
        log('Nome preenchido');

        // Nickname — só preenche se editável (campo não bloqueado)
        const nickEl = document.getElementById('nickname');
        if (nickEl && !nickEl.disabled && !nickEl.readOnly) {
            // Não alteramos nickname pois já foi definido na conta
            log('ℹ️ Nickname mantido (só pode ser alterado 1x)');
        }

        // Título profissional
        await preencherCampo('#titulo-profissional', perfil.titulo);
        log('Título preenchido');

        // Sobre você
        await preencherCampo('#descricao', perfil.sobre);
        log('Sobre preenchido');

        // Experiência
        await preencherCampo('#resumo-experiencia-profissional', perfil.experiencia);
        log('Experiência preenchida');

        // Áreas de interesse
        await preencherAreasInteresse(perfil.areasInteresse);

        // Habilidades
        await preencherHabilidades(perfil.habilidadesValues);

        log('✅ Perfil ' + numPerfil + ' preenchido! Revise e clique em Salvar.');

        // Destaca botão salvar
        const btnSalvar = document.getElementById('btnSalvar');
        if (btnSalvar) {
            btnSalvar.style.outline = '4px solid #4caf50';
            btnSalvar.style.boxShadow = '0 0 16px #4caf50';
            btnSalvar.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        if (btnAplicar) { btnAplicar.disabled = false; btnAplicar.textContent = '✅ Aplicar Perfil'; }
    }

    // =========================================================
    //  PAINEL UI
    // =========================================================

    function construirPainel() {
        const painel = document.createElement('div');
        painel.id = 'cad99-painel';
        painel.innerHTML = `
            <div id="cad99-header">
                <span>🎯 Perfis 99Freelas</span>
                <button id="cad99-min" title="Minimizar">_</button>
            </div>
            <div id="cad99-corpo">
                <div class="cad99-linha">
                    <select id="cad99-select">
                        <option value="">— Selecione o perfil —</option>
                        <option value="1">Perfil 1 — Ghostwriter</option>
                        <option value="2">Perfil 2 — Automações</option>
                        <option value="3">Perfil 3 — Dev/Osint/Crypto</option>
                        <option value="4">Perfil 4 — Growth Hacker</option>
                    </select>
                </div>
                <div id="cad99-preview" style="display:none">
                    <div id="cad99-preview-texto"></div>
                </div>
                <div class="cad99-linha">
                    <button id="cad99-btn-aplicar" class="cad99-btn-acao" disabled>✅ Aplicar Perfil</button>
                    <button id="cad99-btn-salvar" class="cad99-btn">💾 Salvar Página</button>
                </div>
                <div id="cad99-status">Selecione um perfil acima.</div>
            </div>`;
        return painel;
    }

    GM_addStyle(`
        #cad99-painel {
            position: fixed; bottom: 20px; right: 20px;
            width: 270px; background: #1a1a2e; color: #eee;
            border: 1px solid #4caf50; border-radius: 10px;
            box-shadow: 0 4px 24px rgba(76,175,80,0.3);
            z-index: 999999; font-family: 'Segoe UI', Arial, sans-serif;
            font-size: 13px; user-select: none;
        }
        #cad99-header {
            background: linear-gradient(135deg, #1b5e20, #2e7d32);
            padding: 10px 14px; border-radius: 9px 9px 0 0;
            display: flex; align-items: center; justify-content: space-between;
            border-bottom: 1px solid #4caf50; font-weight: bold; color: #a5d6a7;
        }
        #cad99-min {
            background: #1b5e20; border: 1px solid #4caf50; color: #aaa;
            padding: 2px 7px; border-radius: 4px; cursor: pointer; font-size: 13px;
        }
        #cad99-corpo { padding: 12px 14px; display: flex; flex-direction: column; gap: 8px; }
        .cad99-linha { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
        #cad99-select {
            width: 100%; background: #0f0f23; border: 1px solid #333;
            border-radius: 5px; color: #ddd; font-size: 12px; padding: 6px;
        }
        #cad99-preview-texto {
            background: #0f0f23; border: 1px solid #2a2a4a; border-radius: 5px;
            padding: 8px; font-size: 11px; color: #aaa; max-height: 80px;
            overflow-y: auto; line-height: 1.4;
        }
        .cad99-btn {
            background: #16213e; border: 1px solid #444; color: #ccc;
            padding: 6px 10px; border-radius: 5px; cursor: pointer; font-size: 12px;
            transition: all 0.15s; white-space: nowrap; flex: 1;
        }
        .cad99-btn:hover { background: #1f3e1f; border-color: #4caf50; color: white; }
        .cad99-btn-acao {
            background: #2e7d32; border: 1px solid #4caf50; color: white;
            font-weight: bold; padding: 6px 10px; border-radius: 5px;
            cursor: pointer; font-size: 12px; transition: all 0.15s; flex: 1;
        }
        .cad99-btn-acao:hover:not(:disabled) { background: #1b5e20; }
        .cad99-btn-acao:disabled { opacity: 0.5; cursor: not-allowed; }
        #cad99-status { font-size: 11px; color: #aaa; word-break: break-word; min-height: 14px; }
    `);

    function init() {
        if (!window.location.pathname.includes('/profile/edit')) return;

        const painel = construirPainel();
        document.body.appendChild(painel);

        const sel        = document.getElementById('cad99-select');
        const btnAplicar = document.getElementById('cad99-btn-aplicar');
        const preview    = document.getElementById('cad99-preview');
        const previewTxt = document.getElementById('cad99-preview-texto');

        sel.addEventListener('change', () => {
            const v = sel.value;
            if (!v) { preview.style.display = 'none'; btnAplicar.disabled = true; return; }
            const p = PERFIS[v];
            previewTxt.innerHTML = '<b>Nome:</b> ' + p.nome + '<br><b>Título:</b> ' + p.titulo;
            preview.style.display = 'block';
            btnAplicar.disabled = false;
        });

        btnAplicar.addEventListener('click', async () => {
            const v = sel.value;
            if (!v) return;
            await aplicarPerfil(parseInt(v));
        });

        document.getElementById('cad99-btn-salvar').addEventListener('click', () => {
            const btn = document.getElementById('btnSalvar');
            if (btn) btn.click();
            else alert('Botão Salvar não encontrado na página.');
        });

        let minimizado = false;
        document.getElementById('cad99-min').addEventListener('click', () => {
            minimizado = !minimizado;
            document.getElementById('cad99-corpo').style.display = minimizado ? 'none' : 'flex';
            document.getElementById('cad99-min').textContent = minimizado ? '+' : '_';
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();



ENVIO DE POST NO DM


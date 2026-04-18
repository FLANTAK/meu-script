// ==UserScript==
// @name         🤖 99Freelas Scraping Agendado + Sheets
// @namespace    http://tampermonkey.net/
// @version      4.0.0
// @description  Painel unificado com integração Google Sheets automática
// @author       Robô 99Freelas
// @match        *://www.99freelas.com.br/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addStyle
// @grant        GM_notification
// @grant        GM_xmlhttpRequest
// @grant        GM_setClipboard
// @run-at       document-end
// ==/UserScript==

(function () {
    'use strict';

    // =========================================================
    //  MÓDULO 1 — SCRAPING (Original modificado para webhook)
    // =========================================================

    const LISTAS = {
        1: { urls: Array.from({length: 14}, (_, i) => i === 0 ? 'https://www.99freelas.com.br/projects?order=numero-de-propostas-menor&data-da-publicacao=menos-de-3-dias-atras' : `https://www.99freelas.com.br/projects?order=numero-de-propostas-menor&data-da-publicacao=menos-de-3-dias-atras&page=${i+1}`) },
        2: { urls: Array.from({ length: 30 }, (_, i) => `https://www.99freelas.com.br/projects?order=mais-recentes&page=${47 + i}`) },
        3: { urls: Array.from({ length: 21 }, (_, i) => `https://www.99freelas.com.br/projects?order=mais-recentes&data-da-publicacao=menos-de-3-dias-atras&page=${12 + i}`) }
    };

    const PALAVRAS_PROIBIDAS_CATEGORIA    = ['advogados', 'leis', 'advogado', 'engenharia', 'arquitetura', 'administração', 'contabilidade'];
    const PALAVRAS_PROIBIDAS_SUBCATEGORIA = ['contabilidade', 'engenharia', 'arquitetura'];
    const PALAVRAS_PROIBIDAS_TITULO       = ['videomaker', 'filmmaker', 'presencial', 'sb', 'nópolis', 'porto alegre'];
    const MAX_PROPOSTAS = 20;

    function contemPalavra(texto, lista) { return lista.some(p => texto.toLowerCase().includes(p)); }

    function deveExcluir(vaga) {
        if (!vaga.txtDuvidasHref || vaga.txtDuvidasHref.trim() === '') return true;
        const p = parseInt(vaga.propostas);
        if (!isNaN(p) && p > MAX_PROPOSTAS) return true;
        if (contemPalavra(vaga.categoria, PALAVRAS_PROIBIDAS_CATEGORIA)) return true;
        if (contemPalavra(vaga.subcategoria, PALAVRAS_PROIBIDAS_SUBCATEGORIA)) return true;
        if (contemPalavra(vaga.titulo, PALAVRAS_PROIBIDAS_TITULO)) return true;
        return false;
    }

    function fetchPagina(url) {
        return new Promise((resolve, reject) => {
            GM_xmlhttpRequest({ method: 'GET', url: url, onload: (res) => resolve(res.responseText), onerror: reject });
        });
    }

    function extrairLinksDeListagem(html) {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return Array.from(doc.querySelectorAll('a[href*="/project/"], a[href*="/projeto/"]'))
            .map(a => a.href).filter(href => href.includes('/project/') || href.includes('/projeto/'));
    }

    function extrairDadosVaga(html, urlVaga) {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const titulo = doc.querySelector('span.nomeProjeto')?.textContent.trim() || '';
        const linkPergEl = doc.querySelector('p.txt-duvidas a');
        const txtDuvidasHref = linkPergEl ? 'https://www.99freelas.com.br' + linkPergEl.getAttribute('href') : '';
        const txtDuvidas = linkPergEl ? linkPergEl.textContent.trim() : '';
        let propostas = '', categoria = '', subcategoria = '';
        doc.querySelectorAll('tr').forEach(tr => {
            const label = tr.querySelector('th')?.textContent.trim().toLowerCase();
            const val = tr.querySelector('td')?.textContent.trim();
            if (label === 'propostas:') propostas = val;
            if (label === 'categoria:') categoria = val;
            if (label === 'subcategoria:') subcategoria = val;
        });
        return { url: urlVaga, titulo, txtDuvidas, txtDuvidasHref, propostas, categoria, subcategoria };
    }

    async function processarComConcorrencia(lista, fn, concorrencia, onProgresso) {
        const resultados = []; let indice = 0, concluidos = 0;
        async function worker() {
            while (indice < lista.length) {
                const atual = indice++;
                try { resultados[atual] = await fn(lista[atual]); } catch(e) {}
                concluidos++; if(onProgresso) onProgresso(concluidos, lista.length);
            }
        }
        await Promise.all(Array.from({length: concorrencia}, worker));
        return resultados.filter(Boolean);
    }

    // Função executora do scraping
    async function executarLista(numLista, automatico = false) {
        const lista = LISTAS[numLista];
        setStatusScrap(`⏳ Buscando páginas (Lista ${numLista})...`);

        let todasUrls = [];
        for (const url of lista.urls) {
            try { const html = await fetchPagina(url); todasUrls = todasUrls.concat(extrairLinksDeListagem(html)); } catch(e) {}
        }
        const urlsUnicas = [...new Set(todasUrls)];
        setStatusScrap(`✅ ${urlsUnicas.length} vagas. Iniciando scraping...`);

        const vagas = await processarComConcorrencia(urlsUnicas, async (url) => {
            const html = await fetchPagina(url); return extrairDadosVaga(html, url);
        }, 5, (feitos, total) => setStatusScrap(`🔍 Scraping: ${feitos}/${total}...`));

        const vagasFiltradas = vagas.filter(v => !deveExcluir(v));
        setStatusScrap(`✅ Pronto! ${vagasFiltradas.length} vagas filtradas.`);

        const cabecalho = 'URLS\tnomeProjeto\ttxt-duvidas\ttxt-duvidas href\tpropostas\tcategorias\tsubcategorias';
        const linhas = vagasFiltradas.map(v => [v.url, v.titulo, v.txtDuvidas, v.txtDuvidasHref, v.propostas, v.categoria, v.subcategoria].join('\t'));
        const TSV = [cabecalho, ...linhas].join('\n');

        document.getElementById('f99-textarea').value = TSV;
        document.getElementById('f99-resultado').style.display = 'block';

        // SE FOR AUTOMÁTICO, ENVIA PRO GOOGLE SHEETS
        if (automatico) {
            enviarParaGoogleSheets(TSV);
        }
    }

    function setStatusScrap(msg) { document.getElementById('f99-status').textContent = msg; }

    // =========================================================
    //  MÓDULO INTEGRAÇÃO SHEETS (NOVO)
    // =========================================================

    function enviarParaGoogleSheets(tsvData) {
        const webhookUrl = GM_getValue('robo99_webhook_url', '');
        if (!webhookUrl || webhookUrl === '') {
            setStatusScrap('❌ Falha: URL do Webhook Sheets não configurada.');
            return;
        }

        setStatusScrap('🚀 Enviando dados para o Google Sheets...');

        GM_xmlhttpRequest({
            method: 'POST',
            url: webhookUrl,
            headers: { 'Content-Type': 'application/json' },
            data: JSON.stringify({ vagas: tsvData }),
            onload: function(response) {
                setStatusScrap('✅ Salvo no Google Sheets com sucesso!');
                GM_notification({ title: '🤖 Robô 99Freelas', text: 'Vagas salvas no Sheets automaticamente!', timeout: 5000 });
            },
            onerror: function(err) {
                setStatusScrap('❌ Erro ao enviar para o Sheets.');
            }
        });
    }

    // Loop de checagem a cada 1 minuto
    setInterval(() => {
        const horaAgendada = GM_getValue('robo99_hora_agendada', '');
        const listaAgendada = GM_getValue('robo99_lista_agendada', '1');
        const dataHoje = new Date().toLocaleDateString('pt-BR');
        const ultimaDataRodou = GM_getValue('robo99_ultima_data_rodou', '');

        if (!horaAgendada || horaAgendada === '') return; // Se não tiver hora, não faz nada

        const agora = new Date();
        const horaAtual = String(agora.getHours()).padStart(2, '0') + ':' + String(agora.getMinutes()).padStart(2, '0');

        if (horaAtual === horaAgendada && ultimaDataRodou !== dataHoje) {
            console.log('[🤖 Robô] Iniciando automação agendada...');
            GM_setValue('robo99_ultima_data_rodou', dataHoje); // Marca que rodou hoje para não rodar duplo
            executarLista(listaAgendada, true);
        }
    }, 60000);

    // =========================================================
    //  INJEÇÃO DA INTERFACE (MÓDULOS UNIDOS)
    // =========================================================

    GM_addStyle(`
        #f99-container { position: fixed; bottom: 20px; left: 20px; z-index: 999999; width: 320px; background: #1a1a2e; border: 1px solid #333; border-radius: 12px; box-shadow: 0 8px 32px rgba(0,0,0,0.5); font-family: 'Segoe UI', sans-serif; font-size: 13px; color: #f0f0f0; overflow: hidden; }
        #f99-header { background: #16213e; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; border-bottom: 1px solid #333; }
        #f99-header span { font-weight: bold; font-size: 14px; }
        #f99-body { padding: 12px; max-height: 80vh; overflow-y: auto;}
        .f99-btn-lista { display: block; width: 100%; padding: 9px 12px; margin-bottom: 8px; border: none; border-radius: 8px; color: white; font-weight: bold; font-size: 12px; cursor: pointer; text-align: left; }
        .f99-btn-lista:hover { opacity: 0.85; }
        #f99-status { margin-top: 8px; padding: 8px 10px; background: #0f3460; border-radius: 6px; font-size: 11px; color: #ccc; }
        #f99-resultado { display: none; margin-top: 10px; }
        #f99-textarea { width: 100%; height: 80px; background: #0d1117; border: 1px solid #333; color: #a8ff78; font-size: 10px; padding: 6px; }
        .box-auto { background: #0f0f23; border: 1px solid #4caf50; padding: 10px; border-radius: 8px; margin-top: 10px;}
        .box-auto input, .box-auto select { width: 100%; background: #1a1a2e; color: #fff; border: 1px solid #555; padding: 5px; margin-top: 4px; margin-bottom: 8px; border-radius: 4px;}
        .box-auto button { width: 100%; background: #4caf50; color: white; border: none; padding: 6px; border-radius: 4px; cursor: pointer; font-weight: bold;}
    `);

    function inicializarPainelScraping() {
        if (!window.location.pathname.includes('/projects') && !window.location.pathname.includes('/project')) return;

        const container = document.createElement('div');
        container.id = 'f99-container';
        container.innerHTML = `
            <div id="f99-header"><span>⚡ 99F Scraping & Sheets</span><button id="f99-minimizar" style="background:none;border:none;color:#aaa;cursor:pointer;">−</button></div>
            <div id="f99-body">
                <button class="f99-btn-lista" id="f99-btn-1" style="background:#e53935">🔴 Lista 01 — Menor prop + Urgente</button>
                <button class="f99-btn-lista" id="f99-btn-2" style="background:#1565C0">🔵 Lista 02 — Mais recentes (p.47–76)</button>
                <button class="f99-btn-lista" id="f99-btn-3" style="background:#2e7d32">🟢 Lista 03 — Recentes + até 3 dias</button>

                <div id="f99-status">Escolha uma lista ou aguarde agendamento.</div>

                <div id="f99-resultado">
                    <textarea id="f99-textarea" readonly></textarea>
                    <button id="f99-btn-enviar-sheets" style="width:100%; padding:8px; background:#00b894; border:none; color:white; border-radius:5px; margin-top:5px; cursor:pointer;">📤 Enviar para Sheets Agora</button>
                </div>

                <div class="box-auto">
                    <span style="color:#4caf50; font-weight:bold; font-size:11px;">⏰ AUTOMAÇÃO DIÁRIA</span><br>
                    <label style="font-size:10px;">URL Webhook (App Script):</label>
                    <input type="text" id="auto-webhook" placeholder="https://script.google.com/macros/s/..." value="${GM_getValue('robo99_webhook_url', '')}">

                    <div style="display:flex; gap:10px;">
                        <div style="flex:1;">
                            <label style="font-size:10px;">Hora (HH:MM):</label>
                            <input type="time" id="auto-hora" value="${GM_getValue('robo99_hora_agendada', '')}">
                        </div>
                        <div style="flex:1;">
                            <label style="font-size:10px;">Lista:</label>
                            <select id="auto-lista">
                                <option value="1" ${GM_getValue('robo99_lista_agendada', '1') === '1' ? 'selected' : ''}>Lista 01</option>
                                <option value="2" ${GM_getValue('robo99_lista_agendada', '1') === '2' ? 'selected' : ''}>Lista 02</option>
                                <option value="3" ${GM_getValue('robo99_lista_agendada', '1') === '3' ? 'selected' : ''}>Lista 03</option>
                            </select>
                        </div>
                    </div>
                    <button id="auto-salvar">Salvar Agendamento</button>
                </div>
            </div>`;
        document.body.appendChild(container);

        // Ações dos botões manuais
        document.getElementById('f99-btn-1').addEventListener('click', () => executarLista(1, false));
        document.getElementById('f99-btn-2').addEventListener('click', () => executarLista(2, false));
        document.getElementById('f99-btn-3').addEventListener('click', () => executarLista(3, false));

        // Envio manual para o sheets do resultado atual
        document.getElementById('f99-btn-enviar-sheets').addEventListener('click', () => {
            const data = document.getElementById('f99-textarea').value;
            enviarParaGoogleSheets(data);
        });

        // Salvar Agendamento
        document.getElementById('auto-salvar').addEventListener('click', () => {
            GM_setValue('robo99_webhook_url', document.getElementById('auto-webhook').value);
            GM_setValue('robo99_hora_agendada', document.getElementById('auto-hora').value);
            GM_setValue('robo99_lista_agendada', document.getElementById('auto-lista').value);
            GM_setValue('robo99_ultima_data_rodou', ''); // Reseta a data para testar no dia
            document.getElementById('auto-salvar').textContent = "✅ Salvo!";
            setTimeout(() => document.getElementById('auto-salvar').textContent = "Salvar Agendamento", 2000);
        });

        let minimizado = false;
        document.getElementById('f99-minimizar').addEventListener('click', () => {
            minimizado = !minimizado;
            document.getElementById('f99-body').style.display = minimizado ? 'none' : 'block';
            document.getElementById('f99-minimizar').textContent = minimizado ? '+' : '−';
        });
    }

    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', inicializarPainelScraping); }
    else { inicializarPainelScraping(); }

})();



DISPARO


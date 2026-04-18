(function() {
    'use strict';

    if (window.__SNIPER_ACTIVE__) return;
    window.__SNIPER_ACTIVE__ = true;

    console.log("🚀 Sniper V1.2 - Pronto. Pressione CTRL + SHIFT + ESPAÇO");

    const CONFIG = {
        owner: 'FLANTAK',
        repo: 'meu-script',
        branch: 'main',
        rawBase: 'https://raw.githubusercontent.com/FLANTAK/meu-script/main/modulos/'
    };

    const MODULOS = {
        'scraping':  '99freelas-scraping.js',
        'disparo':   '99freelas-disparo.js',
        'perfis':    '99freelas-perfis.js',
        'insta_dir': 'instagram-directs.js',
        'insta_tag': 'instagram-marcacao.js'
    };

    async function carregar(key) {
        const file = MODULOS[key];
        const url = CONFIG.rawBase + file + '?t=' + Date.now(); // Cache bust
        
        console.log(`[Sniper] Carregando: ${url}`);

        try {
            const r = await fetch(url);
            if (!r.ok) throw new Error(`Erro 404: Arquivo '${file}' não encontrado.`);

            const code = await r.text();
            const s = document.createElement('script');
            s.textContent = `(function(){ ${code} })();`;
            document.body.appendChild(s);
            
            fechar();
            console.log(`✅ ${file} executado.`);
        } catch (e) {
            alert(`FALHA AO BAIXAR: ${e.message}`);
        }
    }

    function abrirUI() {
        if (document.getElementById('sn-menu')) return;
        const div = document.createElement('div');
        div.id = 'sn-menu';
        div.style = 'position:fixed;top:10%;right:20px;z-index:999999;background:#111;color:#0f0;padding:20px;border:2px solid #0f0;border-radius:10px;width:220px;box-shadow:0 0 20px #000;font-family:monospace;';
        
        div.innerHTML = '<h3 style="margin:0 0 15px 0">SNIPER MENU</h3>';
        
        Object.keys(MODULOS).forEach(k => {
            const b = document.createElement('button');
            b.innerText = k.toUpperCase().replace('_', ' ');
            b.style = 'width:100%;margin-bottom:8px;background:#222;color:#0f0;border:1px solid #0f0;padding:8px;cursor:pointer;font-weight:bold;';
            b.onclick = () => carregar(k);
            div.appendChild(b);
        });

        const close = document.createElement('button');
        close.innerText = 'FECHAR';
        close.style = 'width:100%;margin-top:10px;background:red;color:#fff;border:none;padding:5px;cursor:pointer;';
        close.onclick = fechar;
        div.appendChild(close);

        document.body.appendChild(div);
    }

    function fechar() {
        const m = document.getElementById('sn-menu');
        if (m) m.remove();
    }

    window.addEventListener('keydown', (e) => {
        // CTRL (17) + SHIFT (16) + SPACE (32)
        if (e.ctrlKey && e.shiftKey && (e.keyCode === 32 || e.code === 'Space')) {
            e.preventDefault();
            abrirUI();
        }
    });
})();
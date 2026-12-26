// Writes the two pages of cjmont.github.io from one description of their content.
const fs = require('fs');
const SITE = 'https://cjmont.github.io/';
const V = SITE + 'pqc-vault/';
const css = `:root{color-scheme:light dark;--bg:#fbfcfc;--fg:#16202a;--muted:#55636f;--line:#d9e0e4;--soft:#eef3f4;--accent:#0b6b63;--code:#f1f5f6}
@media (prefers-color-scheme:dark){:root{--bg:#0f1519;--fg:#e6edf0;--muted:#9aa9b3;--line:#27333b;--soft:#162026;--accent:#5fd0c2;--code:#141d22}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:17px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
.wrap{max-width:52rem;margin:0 auto;padding:0 1.25rem}
a{color:var(--accent);text-underline-offset:.15em}
a:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:2px}
header{border-bottom:1px solid var(--line);padding:1.25rem 0 1.75rem;background:var(--soft)}
.top{display:flex;justify-content:space-between;gap:1rem;margin:0 0 1.5rem;font-size:.95rem}
.top a.home{font-weight:650;text-decoration:none}
h1{font-size:2.2rem;line-height:1.15;margin:0;letter-spacing:-.02em;text-wrap:balance}
.tagline{font-size:1.2rem;margin:.6rem 0 0;max-width:40rem;text-wrap:pretty}
h2{font-size:1.55rem;line-height:1.25;margin:2.2rem 0 .8rem;letter-spacing:-.01em}
p,ul{margin:.8rem 0}
ul{padding-left:1.3rem}
li{margin:.35rem 0}
code{font:0.9em/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;background:var(--code);padding:.1em .3em;border-radius:4px}
pre{background:var(--code);border:1px solid var(--line);border-radius:8px;padding:1rem;overflow-x:auto;margin:1rem 0}
pre code{background:none;padding:0;font-size:.86rem;line-height:1.55}
.banner{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:10px;margin:1rem 0}
.links{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:.3rem 1.1rem}
.guides{list-style:none;padding:0}
.guides li{border:1px solid var(--line);border-radius:8px;padding:.8rem 1rem;margin:.6rem 0}
.guides a{font-weight:650}
.guides span{display:block;color:var(--muted);font-size:.95rem}
footer{border-top:1px solid var(--line);margin-top:3rem;padding:1.5rem 0 3rem;color:var(--muted);font-size:.92rem}
@media (max-width:40rem){body{font-size:16px}h1{font-size:1.75rem}}`;

const pages = {
  en: {
    path: '', other: 'es/', otherLabel: 'Español', otherLang: 'es',
    title: 'cjmont: open source libraries for post-quantum cryptography',
    description: 'Open source libraries by cjmont. pqc-vault: hybrid post-quantum encryption and signatures for Node.js, the browser, Python, Java and Rust.',
    tagline: 'Open source libraries for post-quantum cryptography and safer applications.',
    vaultIntro: 'Hybrid post-quantum encryption (X25519 and ML-KEM-768) and signatures (Ed25519 and ML-DSA-65) for Node.js, the browser, Python, Java and Rust. An attacker has to break the classical algorithm and the post-quantum one to read the data. The four packages write the same format, so a service in one language opens what a service in another sealed.',
    bannerAlt: 'pqc-vault: hybrid post-quantum cryptography for Node.js, Python, Rust and Java',
    install: 'Install', browserWord: 'the browser',
    javaLine: 'Java 8 or newer, from Maven Central',
    docs: ['Documentation', V], 
    guidesTitle: 'Guides', guidesIntro: 'Every example on these pages runs in the tests of the library.',
    guides: [
      ['Post-quantum encryption: what it is and how to start using it', 'post-quantum-encryption/', 'The plain explanation, and the first steps.'],
      ['Quantum computing and encryption', 'quantum-computing-and-encryption/', 'What a quantum computer can and cannot break.'],
      ['Quantum encryption vs post-quantum encryption', 'quantum-encryption-vs-post-quantum-encryption/', 'The difference, and which one you need.'],
      ['Harvest now, decrypt later', 'harvest-now-decrypt-later/', 'Why data sent today is already at risk.'],
      ['NIST post-quantum standards', 'nist-post-quantum-standards/', 'FIPS 203, FIPS 204 and FIPS 205 explained.'],
      ['Post-quantum encryption in Node.js', 'post-quantum-encryption-nodejs/', 'A step-by-step tutorial.'],
      ['Post-quantum encryption in the browser', 'post-quantum-encryption-browser/', 'The same library as WebAssembly, with or without a framework.'],
      ['Post-quantum encryption in React', 'post-quantum-encryption-react/', 'Encrypt a form in a component, and keep the secret keys on the server.'],
      ['Post-quantum encryption in Next.js', 'post-quantum-encryption-nextjs/', 'Which side seals and which side opens, with the App Router.'],
      ['Post-quantum encryption in Angular', 'post-quantum-encryption-angular/', 'A service and a component, from a sample project with tests.'],
      ['Post-quantum encryption in Python', 'post-quantum-encryption-python/', 'A step-by-step tutorial.'],
      ['Post-quantum encryption in Java', 'post-quantum-encryption-java/', 'A step-by-step tutorial, for Java 8 or newer.'],
      ['Post-quantum encryption in Spring Boot', 'post-quantum-encryption-spring-boot/', 'Encrypt a JPA column, from a sample project with tests.'],
      ['Post-quantum encryption in Rust', 'post-quantum-encryption-rust/', 'A step-by-step tutorial.'],
    ],
    allGuides: 'All the guides are listed in the',
    allGuidesLink: 'pqc-vault documentation',
    otherTitle: 'Other projects',
    others: [
      ['address-guard', 'https://github.com/cjmont/address-guard', 'Safety-first address validation for EVM, Solana and TRON, with a Rust core for Node.js and WebAssembly.'],
      ['llm-io-guard', 'https://github.com/cjmont/llm-io-guard', 'An offline, in-process input and output safety guard for LLM applications, with a Rust core for Node.js and WebAssembly.'],
    ],
    footer: 'Source code on',
  },
  es: {
    path: 'es/', other: '', otherLabel: 'English', otherLang: 'en',
    title: 'cjmont: librerías de código abierto de criptografía postcuántica',
    description: 'Librerías de código abierto de cjmont. pqc-vault: cifrado y firmas postcuánticos híbridos para Node.js, el navegador, Python, Java y Rust.',
    tagline: 'Librerías de código abierto para criptografía postcuántica y aplicaciones más seguras.',
    vaultIntro: 'Cifrado postcuántico híbrido (X25519 y ML-KEM-768) y firmas (Ed25519 y ML-DSA-65) para Node.js, el navegador, Python, Java y Rust. Un atacante tiene que romper el algoritmo clásico y el postcuántico para leer los datos. Los cuatro paquetes escriben el mismo formato, así que un servicio en un lenguaje abre lo que selló un servicio en otro.',
    bannerAlt: 'pqc-vault: criptografía postcuántica híbrida para Node.js, Python, Rust y Java',
    install: 'Instalación', browserWord: 'el navegador',
    javaLine: 'Java 8 o superior, desde Maven Central',
    docs: ['Documentación', V + 'es/'],
    guidesTitle: 'Guías', guidesIntro: 'Todos los ejemplos de estas páginas se ejecutan en las pruebas de la librería.',
    guides: [
      ['Encriptación postcuántica: qué es y cómo empezar a usarla', 'es/encriptacion-postcuantica/', 'La explicación sencilla y los primeros pasos.'],
      ['Computación cuántica y encriptación', 'es/computacion-cuantica-y-encriptacion/', 'Qué puede romper una computadora cuántica y qué no.'],
      ['Encriptación cuántica vs. encriptación postcuántica', 'es/encriptacion-cuantica-vs-postcuantica/', 'La diferencia, y cuál necesitas.'],
      ['Capturar ahora, descifrar después', 'es/capturar-ahora-descifrar-despues/', 'Por qué los datos que envías hoy ya están en riesgo.'],
      ['Estándares postcuánticos del NIST', 'es/estandares-postcuanticos-nist/', 'FIPS 203, FIPS 204 y FIPS 205 explicados.'],
      ['Encriptación postcuántica en Node.js', 'es/encriptacion-postcuantica-nodejs/', 'Un tutorial paso a paso.'],
      ['Encriptación postcuántica en el navegador', 'es/encriptacion-postcuantica-navegador/', 'La misma librería como WebAssembly, con o sin framework.'],
      ['Encriptación postcuántica en React', 'es/encriptacion-postcuantica-react/', 'Cifrar un formulario en un componente, con las claves secretas en el servidor.'],
      ['Encriptación postcuántica en Next.js', 'es/encriptacion-postcuantica-nextjs/', 'Qué lado cifra y qué lado abre, con el App Router.'],
      ['Encriptación postcuántica en Angular', 'es/encriptacion-postcuantica-angular/', 'Un servicio y un componente, con un proyecto de ejemplo con pruebas.'],
      ['Encriptación postcuántica en Python', 'es/encriptacion-postcuantica-python/', 'Un tutorial paso a paso.'],
      ['Encriptación postcuántica en Java', 'es/encriptacion-postcuantica-java/', 'Un tutorial paso a paso, para Java 8 o superior.'],
      ['Encriptación postcuántica en Spring Boot', 'es/encriptacion-postcuantica-spring-boot/', 'Cifrar una columna JPA, con un proyecto de ejemplo con pruebas.'],
      ['Encriptación postcuántica en Rust', 'es/encriptacion-postcuantica-rust/', 'Un tutorial paso a paso.'],
    ],
    allGuides: 'Todas las guías están en la',
    allGuidesLink: 'documentación de pqc-vault',
    otherTitle: 'Otros proyectos',
    others: [
      ['address-guard', 'https://github.com/cjmont/address-guard', 'Validación de direcciones centrada en la seguridad para EVM, Solana y TRON, con un núcleo en Rust para Node.js y WebAssembly.'],
      ['llm-io-guard', 'https://github.com/cjmont/llm-io-guard', 'Un control de seguridad de entradas y salidas para aplicaciones con LLM, sin conexión y dentro del proceso, con un núcleo en Rust para Node.js y WebAssembly.'],
    ],
    footer: 'Código fuente en',
  },
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
for (const [lang, p] of Object.entries(pages)) {
  const url = SITE + p.path;
  const ld = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'cjmont', url, inLanguage: lang, description: p.description,
    author: { '@type': 'Person', name: 'cjmont', url: 'https://github.com/cjmont' } };
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}">
<link rel="alternate" hreflang="es" href="${SITE}es/">
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${V}pqc-banner.jpg">
<meta property="og:image:width" content="1600">
<meta property="og:image:height" content="825">
<meta property="og:image:alt" content="${esc(p.bannerAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${V}pqc-banner.jpg">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
${css}
</style>
</head>
<body>
<header>
<div class="wrap">
<p class="top"><a class="home" href="${url}">cjmont</a><a href="${SITE}${p.other}" hreflang="${p.otherLang}" lang="${p.otherLang}">${p.otherLabel}</a></p>
<h1>cjmont</h1>
<p class="tagline">${esc(p.tagline)}</p>
</div>
</header>
<main class="wrap">
<section>
<h2 id="pqc-vault">pqc-vault</h2>
<img class="banner" src="/pqc-vault/pqc-banner.jpg" width="1600" height="825" alt="${esc(p.bannerAlt)}">
<p>${esc(p.vaultIntro)}</p>
<h3>${p.install}</h3>
<pre><code>npm install pqc-vault      # Node.js, ${p.browserWord}
pip install pqc-vault      # Python
cargo add pqc-vault        # Rust
io.github.cjmont:pqc-vault # ${p.javaLine}</code></pre>
<ul class="links">
<li><a href="${p.docs[1]}">${p.docs[0]}</a></li>
<li><a href="https://github.com/cjmont/pqc-vault">GitHub</a></li>
<li><a href="https://www.npmjs.com/package/pqc-vault">npm</a></li>
<li><a href="https://pypi.org/project/pqc-vault/">PyPI</a></li>
<li><a href="https://crates.io/crates/pqc-vault">crates.io</a></li>
<li><a href="https://central.sonatype.com/artifact/io.github.cjmont/pqc-vault">Maven Central</a></li>
</ul>
</section>
<section>
<h2 id="guides">${p.guidesTitle}</h2>
<p>${p.guidesIntro}</p>
<ul class="guides">
${p.guides.map(([t, u, d]) => `<li><a href="${V}${u}">${esc(t)}</a><span>${esc(d)}</span></li>`).join('\n')}
</ul>
<p>${p.allGuides} <a href="${p.docs[1]}#guides">${p.allGuidesLink}</a>.</p>
</section>
<section>
<h2 id="projects">${p.otherTitle}</h2>
<ul class="guides">
${p.others.map(([t, u, d]) => `<li><a href="${u}">${t}</a><span>${esc(d)}</span></li>`).join('\n')}
</ul>
</section>
</main>
<footer>
<div class="wrap">
<p>${p.footer} <a href="https://github.com/cjmont">github.com/cjmont</a>.</p>
</div>
</footer>
</body>
</html>
`;
  fs.writeFileSync(p.path + 'index.html', html);
}
fs.writeFileSync('robots.txt', `# Every crawler may read every page, the crawlers of AI assistants included.
User-agent: *
Allow: /

Sitemap: ${SITE}sitemap.xml
Sitemap: ${V}sitemap.xml
`);
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['', 'es/'].map(p => `  <url>
    <loc>${SITE}${p}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${SITE}es/"/>
  </url>`).join('\n')}
</urlset>
`);
fs.writeFileSync('.nojekyll', '');
console.log('written');

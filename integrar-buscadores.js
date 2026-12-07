const fs = require("fs");

const file = "index.html";
let html = fs.readFileSync(file, "utf8");

function replaceOnce(oldText, newText, label) {
  if (!html.includes(oldText)) {
    throw new Error("No encontré: " + label);
  }
  html = html.replace(oldText, newText);
}

replaceOnce(
  '@media(max-width:520px)',
  `#searchEngine{
    max-width:155px;
    color:var(--ink);
    background:#151923;
    border:1px solid var(--line);
    border-radius:9px;
    padding:9px 7px;
    font-size:.75rem;
  }
  #searchEngine option{
    background:#151923;
    color:#fff;
  }
  @media(max-width:520px)`,
  "zona CSS"
);

replaceOnce(
  '<h3>Comportamiento</h3>',
  `<h3>Comportamiento</h3>
  <div class="row">
    <div>
      <b>Motor de búsqueda</b>
      <small>Elige dónde buscar desde Duckplay.</small>
    </div>
    <select id="searchEngine" class="opt">
      <option value="duckduckgo">DuckDuckGo</option>
      <option value="google">Google</option>
      <option value="bing">Bing</option>
      <option value="brave">Brave Search</option>
    </select>
  </div>`,
  "ajustes generales"
);

replaceOnce(
  'const DEF={\nmode:',
  'const DEF={\nsearchEngine:"duckduckgo",\nmode:',
  "preferencias"
);

replaceOnce(
  'function applyPrefs(){',
  `const SEARCH_ENGINES={
  duckduckgo:"https://duckduckgo.com/?q=",
  google:"https://www.google.com/search?q=",
  bing:"https://www.bing.com/search?q=",
  brave:"https://search.brave.com/search?q="
};

function getSearchUrl(query){
  const engine=prefs.searchEngine||"duckduckgo";
  const base=SEARCH_ENGINES[engine]||SEARCH_ENGINES.duckduckgo;
  return base+encodeURIComponent(query);
}

function applyPrefs(){`,
  "función de preferencias"
);

replaceOnce(
  'renderGames();\n}',
  '$("searchEngine").value=prefs.searchEngine||"duckduckgo";\nrenderGames();\n}',
  "selector de búsqueda"
);

replaceOnce(
  'function setPref(k,v){',
  `function setPref(k,v){`,
  "guardar preferencias"
);

replaceOnce(
  'document.querySelectorAll("[data-set]").forEach(el=>el.addEventListener',
  `$("searchEngine").addEventListener("change",e=>{
  setPref("searchEngine",e.target.value);
});
document.querySelectorAll("[data-set]").forEach(el=>el.addEventListener`,
  "evento del selector"
);

replaceOnce(
  'return "https://duckduckgo.com/?q="+encodeURIComponent(value);',
  'return getSearchUrl(value);',
  "buscador de direcciones"
);

fs.writeFileSync("index-integrado.html", html, "utf8");
console.log("Listo: index-integrado.html");

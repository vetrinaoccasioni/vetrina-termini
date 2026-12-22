// Ricerca immediata di Vetrina Termini Imerese: indice dei contenuti del sito.
(function () {
  var INDICE = [
    { t: "Il Belvedere", d: "La terrazza sulla città e sul mare", u: "index.html#belvedere", k: "belvedere panorama terrazza mare vista" },
    { t: "Il centro storico", d: "La Chiesa Madre, i vicoli e le piazze", u: "index.html#centro-storico", k: "centro storico chiesa madre duomo corso umberto vicoli piazze" },
    { t: "Il mare e il porto", d: "Il lungomare, il porto e la costa", u: "index.html#mare-porto", k: "mare porto lungomare barche costa" },
    { t: "Himera", d: "L'antica colonia greca e il parco archeologico", u: "index.html#himera", k: "himera greci tempio vittoria archeologia storia" },
    { t: "Attività e servizi in vetrina", d: "Le attività di Termini Imerese in vetrina", u: "index.html#attivita", k: "attivita servizi negozi aziende vetrina" },
    { t: "Annunci della comunità", d: "Compra e vendi tra privati in città", u: "index.html#annunci", k: "annunci comprare vendere privati comunita" },
    { t: "Pubblica il tuo annuncio", d: "Modulo di pubblicazione (solo utenti registrati)", u: "pubblica.html", k: "pubblica annuncio vendi inserisci modulo" },
    { t: "Il mio account", d: "Accedi o registrati gratis", u: "account.html", k: "account accedi registrati login iscrizione" },
    { t: "Categoria: Casa e arredamento", d: "Mobili, elettrodomestici e tutto per la casa", u: "categorie.html#casa", k: "casa arredamento mobili elettrodomestici" },
    { t: "Categoria: Elettronica e informatica", d: "Telefoni, computer e tecnologia", u: "categorie.html#elettronica", k: "elettronica informatica telefoni computer tv" },
    { t: "Categoria: Veicoli e motori", d: "Auto, moto e veicoli", u: "categorie.html#veicoli", k: "veicoli motori auto moto macchine" },
    { t: "Categoria: Immobili", d: "Case in vendita e in affitto", u: "categorie.html#immobili", k: "immobili case appartamenti affitto vendita" },
    { t: "Categoria: Lavoro e servizi", d: "Offerte di lavoro e servizi", u: "categorie.html#lavoro", k: "lavoro servizi offerte impiego" },
    { t: "Categoria: Abbigliamento e accessori", d: "Vestiti, scarpe e accessori", u: "categorie.html#abbigliamento", k: "abbigliamento vestiti scarpe accessori moda" },
    { t: "Categoria: Sport e tempo libero", d: "Attrezzature sportive e hobby", u: "categorie.html#sport", k: "sport tempo libero bici palestra hobby" },
    { t: "Categoria: Animali e accessori", d: "Animali e tutto per loro", u: "categorie.html#animali", k: "animali cani gatti accessori" },
    { t: "Categoria: Bambini e giochi", d: "Articoli per bambini e giocattoli", u: "categorie.html#bambini", k: "bambini giochi giocattoli neonati" },
    { t: "Categoria: Strumenti e fai da te", d: "Attrezzi e utensili", u: "categorie.html#faidate", k: "strumenti fai da te attrezzi utensili" },
    { t: "Categoria: Giardino e agricoltura", d: "Piante, attrezzi e prodotti della terra", u: "categorie.html#giardino", k: "giardino agricoltura piante attrezzi" },
    { t: "Categoria: Nautica e pesca", d: "Barche, gommoni, motori marini e attrezzatura da pesca", u: "categorie.html#nautica", k: "nautica barche gommoni pesca motori marini mare" },
    { t: "Categoria: Prodotti tipici e alimentari", d: "Olio, vino, conserve, dolci e prodotti della terra", u: "categorie.html#prodotti", k: "prodotti tipici alimentari olio vino conserve dolci miele" },
    { t: "Categoria: Musica, libri e film", d: "Strumenti musicali, libri, dischi, CD e DVD", u: "categorie.html#musica", k: "musica strumenti musicali libri dischi vinili film chitarra" },
    { t: "Categoria: Bellezza e cura della persona", d: "Prodotti e articoli per bellezza e benessere", u: "categorie.html#bellezza", k: "bellezza profumi cosmetici cura persona benessere" },
    { t: "Categoria: Corsi, lezioni e ripetizioni", d: "Lezioni private, corsi e ripetizioni scolastiche", u: "categorie.html#corsi", k: "corsi lezioni ripetizioni scuola lingue formazione" },
    { t: "Categoria: Eventi e cerimonie", d: "Attrezzature e servizi per feste, matrimoni e cerimonie", u: "categorie.html#eventi", k: "eventi cerimonie matrimoni feste noleggio attrezzature" },
    { t: "Categoria: Varie", d: "Tutto il resto", u: "categorie.html#varie", k: "varie altro oggetti" },
    { t: "Privacy e cookie", d: "Come trattiamo i tuoi dati", u: "privacy.html", k: "privacy cookie dati personali" }
  ];
  var input = document.getElementById("cerca-input");
  var box = document.getElementById("cerca-risultati");
  var form = document.getElementById("cerca-form");
  if (!input || !box || !form) return;
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function cerca() {
    var q = norm(input.value.trim());
    box.innerHTML = "";
    if (q.length < 2) { box.style.display = "none"; return; }
    var parole = q.split(/\s+/);
    var trovati = INDICE.filter(function (v) {
      var testo = norm(v.t + " " + v.d + " " + v.k);
      return parole.every(function (p) { return testo.indexOf(p) !== -1; });
    }).slice(0, 6);
    if (!trovati.length) {
      box.innerHTML = '<span class="cerca-nessuno">Nessun risultato: prova con un\'altra parola.</span>';
    } else {
      trovati.forEach(function (v) {
        var a = document.createElement("a");
        a.href = v.u;
        a.innerHTML = "<strong>" + v.t + "</strong><small>" + v.d + "</small>";
        box.appendChild(a);
      });
    }
    box.style.display = "block";
  }
  input.addEventListener("input", cerca);
  input.addEventListener("focus", cerca);
  document.addEventListener("click", function (e) { if (!form.contains(e.target)) box.style.display = "none"; });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var primo = box.querySelector("a");
    if (primo) window.location.href = primo.getAttribute("href");
  });
})();

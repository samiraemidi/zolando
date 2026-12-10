# Zolando · Revisione UX/UI

## Punto di partenza

La scheda didattica presentava un prodotto principale, la scelta della taglia, le informazioni su spedizione e reso, tre box di approfondimento e cinque suggerimenti. La griglia Bootstrap stabiliva un ordine leggibile tra foto, acquisto e dettagli. Le sei fotografie locali in formato WebP avevano già un testo alternativo. Ho conservato questa struttura perché sostiene il flusso di scelta del capo e costituisce la base richiesta per l’esercitazione.

Il menu del professore riuniva sedici voci eterogenee sotto «Altro». Nella versione presente nella cartella all’inizio di questa revisione, le voci erano già distribuite in «Scopri», «Il mio account» e «Aiuto», ma le informazioni aziendali condividevano lo spazio con quelle d’acquisto, il tracciamento compariva solo in Aiuto e i Saldi erano accessibili soltanto per reparto. I sottomenu usavano `href="#"` e il pulsante del carrello era privo di comportamento. Mancavano punti d’ingresso diretti per ricerca e lista dei desideri. Su mobile la navigazione era compressa in un unico menu, mentre le informazioni d’acquisto arrivavano dopo la foto e richiedevano di scorrere sulla maggior parte delle schermate compatte.

La selezione «Scegli una taglia» si comportava come una normale opzione. Senza validazione e feedback, chi premeva «Aggiungi al carrello» doveva dedurre sia l’esito sia il passaggio mancante. Il tessuto aveva già un box dedicato, che offriva una base per separare la composizione dalla spiegazione pratica del materiale e dal lavaggio.

**Inventario tecnico.** Un solo `index.html`, Bootstrap **5.3.9** in `css/bootstrap.min.css` e `js/bootstrap.bundle.min.js`, sei WebP in `images/`, `.gitignore` e un file di sistema `.DS_Store` escluso dalla pubblicazione. All’avvio, il codice specifico del sito era contenuto nell’HTML, con qualche regola CSS e le interazioni Bootstrap dichiarate negli attributi.

## Benchmark

Consultazione da web il 10 dicembre 2026, sulle home pubbliche e sulle pagine di supporto elencate. Le osservazioni riguardano il contenuto e la struttura leggibili nell’estrazione web. Posizione fisica delle icone, comportamento al passaggio del mouse, pannelli in JavaScript e aspetto a specifiche larghezze richiedono una verifica visuale. Dove una fonte descrive un comportamento, la tabella lo identifica come documentato. Non sono stati provati accessi, acquisti o percorsi personalizzati.

| Sito | Evidenza osservata o documentata | Applicazione a Zolando |
|---|---|---|
| Zalando | La home separa le entrate Donna, Uomo e Bambini dalle categorie, espone la ricerca e dedica un’area del footer ad aiuto e contatti. La FAQ descrive la sequenza taglia, aggiunta, riepilogo carrello. [Home](https://www.zalando.it/) · [Come effettuare un ordine](https://www.zalando.it/faq/how-do-i-place-an-order.html) | Distinguere reparti e categorie. Tenere taglia e aggiunta vicine e rendere il carrello una destinazione riapribile. |
| ASOS | La home presenta una ricerca per articoli e marchi, collegamenti ad account e ordini e categorie organizzate per tipo. L’assistenza documenta il cuore nella scheda e nell’angolo superiore destro per consultare i salvati. [Home](https://www.asos.com/it/) · [Prodotti salvati](https://www.asos.com/it/assistenza-clienti/prodotti-disponibilita/posso-salvare-un-articolo-per-dopo/) | Rendere la ricerca visibile e offrire l’accesso diretto alla lista dei desideri. Il catalogo didattico si presta a voci brevi senza i livelli di un megamenu. |
| Zara | La home mostra reparti e rami per tipologia di prodotto, come giacche e pantaloni. Il centro supporto mette in evidenza lo stato dell’ordine e la procedura di reso e separa gli argomenti dell’account. [Home](https://www.zara.com/it/) · [Supporto](https://www.zara.com/it/it/help-center) | Tenere riconoscibili le tipologie di capo e la differenza tra leggere una procedura e gestire un acquisto personale. |
| UNIQLO | La home fa iniziare da Donna, Uomo, Bambini o Neonati e mostra una ricerca per categoria. L’assistenza documenta l’accesso al tracciamento tramite account o ID ospite trovato nell’email di conferma. [Home](https://www.uniqlo.com/it/it/) · [Tracciare un ordine](https://faq-it.uniqlo.com/articles/it/Knowledge/Come-posso-tracciare-il-mio-ordine) | Consentire l’accesso al tracciamento anche dall’assistenza e indicare quali dati servono prima della compilazione. |
| COS | La home europea rende esplicita la scelta Donna/Uomo. Le FAQ italiane separano i temi su ordini, spedizioni e resi e descrivono lo stato dell’ordine durante l’elaborazione. [Home](https://www.cos.com/en-eu) · [FAQ](https://www.cos.com/it-it/customer-service/faq) | Dare leggibilità alle poche destinazioni principali e usare stati di ordine comprensibili. |
| Nike | La home italiana distingue le proposte per reparto. Il supporto documenta la consultazione dell’ordine da ospite con numero d’ordine e email. [Home](https://www.nike.com/it/) · [Monitoraggio dell’ordine](https://www.nike.com/it/help/a/monitoraggio-ordine) | Usare questi due campi per il percorso ospite e tenerlo raggiungibile indipendentemente dall’account. |
| FARFETCH | Le promozioni compaiono nei percorsi Donna, Uomo e Bambini. La pagina dei resi spiega la procedura e distingue account e modalità ospite. [Home](https://www.farfetch.com/it/) · [Resi e rimborsi](https://www.farfetch.com/it/returns-and-refunds/) | Oltre all’ingresso generale Saldi, esplicitare il reparto nei collegamenti duplicati. Mantenere la guida al reso pubblica. |
| Amazon | La home italiana era inaccessibile all’estrazione web. La guida ufficiale ai comandi da tastiera documenta accesso rapido a ricerca, carrello e ordini e ripristino del focus chiudendo il pannello con Esc. [Keyboard Shopping Features](https://digprjsurvey.amazon.com/csad/help/node/TNVfdg1IAagUonImNs) | Dare autonomia da tastiera ai passaggi centrali. Le scorciatoie proprietarie erano superflue per una pagina unica con pochi controlli. |

La sintesi del benchmark è una distinzione tra **cosa cerco** (ricerca e reparti), **cosa ho salvato o sto acquistando** (desideri e carrello) e **cosa devo gestire** (account e assistenza). Il campo cerca articoli e marchi nel catalogo limitato al prototipo. Su desktop può usare lo spazio tra identità del sito e strumenti, lasciando reparti e menu di servizio su una riga di navigazione. Sotto i 768 px il campo di ricerca rimane accanto al marchio e i quattro comandi occupano la riga successiva con bersagli regolari. Sotto i 992 px il pulsante Menu espone anche i reparti e l’assistenza. Le voci secondarie si aprono al bisogno. Il cuore resta un ingresso diretto data la frequenza potenziale di confronto tra capi. Il carrello ha valore sia dopo l’aggiunta sia quando si ritorna alla pagina.

## Architettura dell’informazione

| Area | Prima del redesign | Dopo il redesign |
|---|---|---|
| Reparti | Donna, Uomo e Bambini con Novità, Felpe, Giacche e Pantaloni. La versione intermedia aveva aggiunto Saldi nei singoli reparti. | Gli stessi reparti e tipi di prodotto. Bambini resta raggiungibile perché il brief chiede di conservare tutte le categorie esistenti. Ogni percorso Saldi per reparto indica a chi si rivolge. |
| Scopri | Marchi, Carte regalo, Chi siamo, Sostenibilità e Lavora con noi nella versione intermedia. | Saldi, Marchi, Carte regalo. L’accesso generale ai Saldi risponde a chi cerca uno sconto prima di scegliere un reparto. |
| Il mio account | I miei ordini, I miei resi, Lista dei desideri e Dati personali nella versione intermedia. | Menu dell’icona Account con I miei ordini, Traccia il mio ordine, I miei resi, Lista dei desideri e Dati personali. |
| Aiuto | Tracciamento e altre cinque voci nella versione intermedia. | Spedizioni, Come fare un reso, Metodi di pagamento, Domande frequenti e Contatti in chiusura. Da quest’area si raggiunge anche il tracciamento come ospite. |
| Strumenti | Menu come unico accesso ai desideri. Ricerca e riepilogo carrello assenti. | Ricerca esposta, cuore, Account e Carrello. I desideri sono raggiungibili dal cuore e dal menu personale. |
| Footer | Assente nella scheda di partenza. | Aiuto e Azienda, con Chi siamo, Sostenibilità e Lavora con noi. Il collegamento dal box tessuto porta a informazioni generali sulla sostenibilità. |

La duplicazione è deliberata quando una persona può formulare lo stesso bisogno in modi diversi. «Saldi» serve chi parte dal prezzo, «Saldi uomo» chi ha già scelto un reparto. «Traccia il mio ordine» rientra tra le azioni personali, mentre «Traccia un ordine senza account» descrive esplicitamente l’accesso pubblico. «Come fare un reso» indica una guida e «I miei resi» indica un’area di gestione personale.

## Percorsi da presentare in revisione

| Obiettivo | Percorso nel prototipo |
|---|---|
| Ritrovare un prodotto salvato | Il cuore della testata apre direttamente la lista. Il menu Account offre un secondo accesso per chi cerca le proprie informazioni in quella sezione. |
| Cercare uno sconto | Scopri → Saldi per tutti i reparti. Donna, Uomo o Bambini → Saldi del reparto per chi ha già ristretto la ricerca. Su mobile, Menu espone gli stessi percorsi. |
| Rintracciare un ordine senza account | Aiuto → Traccia un ordine senza account. Il form mostra i dati di esempio prima di chiedere di compilarli. Dal footer il form è a un solo passaggio. |
| Capire il materiale | Il box Tessuto e lavaggio distingue composizione, sensazione del pile e cura del capo. Conserva lo stesso ordine di lettura quando i box si impilano. |

## Problemi e scelte

| Problema originale | Modifica effettuata | Principio UX applicato | Beneficio per l'utente |
|---|---|---|---|
| «Altro» comprendeva intenzioni diverse. | Raggruppamento per acquisto, azioni personali, assistenza e azienda. | Hick, prossimità Gestalt, corrispondenza con il mondo reale | Riduce il numero di scelte da confrontare a ogni livello. |
| «Saldi» poteva essere letto senza identificare il destinatario. | Ingresso generale in Scopri e denominazione esplicita nei reparti. | Riconoscimento, flessibilità | Permette di cercare una promozione partendo dal prezzo o dal reparto. |
| Le voci erano segnaposto senza risultato. | Destinazioni informative o risultati pertinenti al catalogo locale. | Visibilità dello stato, coerenza | L’azione produce un esito leggibile, anche quando il prototipo non ha risultati. |
| Ricerca assente. | Campo di ricerca esposto con risultati del catalogo demo. | Efficienza, gerarchia visiva | Chi conosce un nome o un marchio segue un percorso diretto. |
| I desideri erano accessibili solo dal gruppo personale. | Cuore in testata e azione di salvataggio nel prodotto. | Jakob, Fitts, riconoscimento | Rende immediato salvare il prodotto e ritrovarlo. |
| La taglia iniziale era selezionabile e il pulsante non dava feedback. | Convalida della scelta e conferma dell’aggiunta, con riepilogo e rimozione. | Prevenzione, recupero, controllo | Consente di correggere la taglia e modificare il carrello senza perdere il contesto. |
| Procedura di reso, resi personali e tracciamento potevano confondersi. | Nomi distinti e accesso esplicito da ospite tramite numero d’ordine ed email. | Corrispondenza, aiuto, progressive disclosure | Chiarisce prima dell’interazione quale percorso scegliere e quali dati servono. |
| Contenuti aziendali competevano con voci d’acquisto. | Azienda nel footer e Sostenibilità anche nel contesto del tessuto. | Design essenziale, prossimità Gestalt | La navigazione d’acquisto è più corta e l’approfondimento è raggiungibile dal punto pertinente. |
| Su schermo piccolo tutte le operazioni dipendevano dalla navigazione espandibile. | Campo di ricerca e strumenti esposti, categorie e contenuti secondari espandibili. | Fitts, progressive disclosure | I controlli frequenti richiedono meno passaggi e i pannelli hanno spazio per andare a capo. |

## Le 10 euristiche di Nielsen nella scheda

1. **Visibilità dello stato del sistema.** Apertura e chiusura hanno uno stato percepibile. Conferme, contatori, risultati vuoti e riscontro sul tracciamento rendono l’esito esplicito.
2. **Corrispondenza tra sistema e mondo reale.** “Felpe”, “Giacche”, “Carrello” e “Come fare un reso” usano le parole dell’acquisto. Composizione, funzione del pile e lavaggio rispondono a domande diverse sul capo.
3. **Controllo e libertà dell’utente.** I pannelli possono essere chiusi e gli articoli rimossi da lista e carrello. La scelta della taglia rimane disponibile per una correzione.
4. **Coerenza e rispetto degli standard.** Un cuore riconoscibile rappresenta i desideri, un’icona carrello rappresenta gli acquisti. Pulsanti per aprire componenti e collegamenti per raggiungere sezioni utilizzano comportamenti nativi.
5. **Prevenzione degli errori.** La procedura di aggiunta richiede una taglia valida. Il tracciamento distingue un caso dimostrativo da ordini reali prima di chiedere i dati.
6. **Riconoscimento anziché memorizzazione.** I saldi riportano il reparto, le icone hanno etichette accessibili e il form ospite espone gli input necessari per la prova.
7. **Flessibilità ed efficienza d’uso.** Ricerca e categorie coprono intenzioni esplorative e ricerche mirate. Il cuore e il tracciamento ospite sono raggiungibili anche da accessi specifici.
8. **Design estetico e minimalista.** Il sistema visuale usa un accento contenuto, tipografia di sistema e spaziature ricorrenti. L’informazione aziendale è spostata fuori dal percorso d’acquisto.
9. **Riconoscimento, diagnosi e recupero dagli errori.** Taglia mancante, ricerca vuota e dati di prova non riconosciuti hanno un riscontro contestuale. Il testo orienta a una correzione.
10. **Aiuto e documentazione.** Aiuto in testata e footer rende reperibili spedizioni, resi e FAQ senza un account. La scheda mantiene la sintesi di consegna e reso accanto all’acquisto.

Riferimento per la valutazione euristica. [Nielsen Norman Group · 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)

## Ergonomia e accessibilità

- **Fitts.** Controlli frequenti con area di tocco ampia e separazione tra azioni adiacenti. La taglia resta vicino al pulsante d’acquisto. Il bersaglio è l’intero bottone, compreso lo spazio attorno all’icona. [Nielsen Norman Group · Fitts’s Law](https://www.nngroup.com/articles/fitts-law/)
- **Hick e carico cognitivo.** Categorie e risorse di aiuto si incontrano per gruppi prevedibili. Ogni livello propone poche scelte pertinenti. Ridurre il numero di voci visibili ha senso finché il nome del gruppo consente di inferirne il contenuto. [Hick · On the Rate of Gain of Information](https://doi.org/10.1080/17470215208416600)
- **Jakob e Gestalt.** Ricerca, desideri, account e carrello mantengono le convenzioni familiari. Prossimità, separatori e spaziatura distinguono gli strumenti dai reparti e la procedura pubblica dalle azioni personali. [Nielsen Norman Group · Jakob’s Law](https://www.nngroup.com/videos/jakobs-law-internet-ux/) · [Nielsen Norman Group · Proximity Principle](https://www.nngroup.com/articles/gestalt-proximity/)
- **Gerarchia e disclosure progressiva.** Ricerca e acquisto hanno priorità. I dettagli dei reparti e le informazioni di servizio si aprono al bisogno, con forme e comandi equivalenti tra puntatore e tocco. Menu del sito trattati come navigazione espandibile, con comandi nativi e stato accessibile. [Nielsen Norman Group · Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) · [W3C APG · Disclosure Navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)
- **WCAG 2.2 AA.** La verifica del prototipo considera testo alternativo e relazioni semantiche (1.1.1, 1.3.1), contrasto del testo 4,5:1 per testo normale e 3:1 per testo grande, contrasto non testuale 3:1 dove applicabile (1.4.3, 1.4.11), reflow a 320 CSS px (1.4.10), tastiera, ordine e visibilità del focus (2.1.1, 2.4.3, 2.4.7, 2.4.11), coerenza tra etichetta visibile e nome accessibile (2.5.3), bersagli di almeno 24 × 24 CSS px o spaziatura equivalente salvo eccezioni (2.5.8), identificazione degli errori ed etichette (3.3.1, 3.3.2), nome, ruolo, valore e messaggi di stato (4.1.2, 4.1.3). I 44 × 44 px per i comandi frequenti sono un obiettivo ergonomico aggiuntivo. [W3C · WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## File modificati

- `index.html` contiene la struttura semantica, il menu, il box tessuto, le azioni di acquisto, il footer e il contenitore dei pannelli.
- `css/site.css` contiene la palette, gli stati dei controlli, la tipografia e le regole responsive specifiche dell’esercitazione.
- `js/site.js` contiene ricerca, filtri, interazioni del prototipo, validazione e conservazione locale degli stati di acquisto.
- `UX-REVIEW.md` raccoglie analisi, fonti, decisioni e verifiche.

La pagina d’ingresso e gli asset usano percorsi relativi. I sei WebP originali e i file Bootstrap 5.3.9 rimangono nel progetto.

## Verifica finale

Il controllo statico dell’HTML ha rilevato sei immagini con testo alternativo, ID univoci e riferimenti interni a controlli, etichette e frammenti risolvibili. Il calcolo WCAG sui colori di progetto ha confrontato i colori con i tre sfondi chiari (bianco, superficie e superficie attiva). I valori minimi sono 12,69:1 per il testo principale, 5,56:1 per il testo secondario, 8,08:1 per l’accento, 6,62:1 per i saldi, 5,80:1 per l’indicatore di focus e 3,54:1 per il bordo dei controlli. Il calcolo riguarda le combinazioni dei colori dichiarati nelle variabili CSS.

Un server HTTP locale ha risposto con stato 200 sia sulla radice sia per tutti i dieci asset richiesti dalla pagina, inclusi CSS, script e immagini.

La revisione in Chrome 158 ha verificato le cinque larghezze richieste e ha confrontato schermate della testata, dell’account e del box tessuto. Tutte le larghezze hanno caricato le sei immagini senza scorrimento orizzontale. I tre comandi persistenti in testata, Preferiti, Account e Carrello, misurano almeno 44 × 44 CSS px.

| Larghezza | Comportamento verificato |
|---|---|
| 1440 e 1024 px | Ricerca e strumenti su una riga, navigazione principale esposta sotto. I menu seguono la stessa sequenza con click e tastiera. |
| 768 px | Navigazione raccolta in Menu, con pannelli in flusso. La scheda mantiene la griglia Bootstrap con l’acquisto accanto alla foto. |
| 390 e 320 px | Marchio e ricerca sopra i quattro strumenti, contenuto impilato e pannello Account entro lo schermo. Il dialogo di ricerca resta entro 320 px anche con la lunghezza massima della query. |

- **Menu e focus.** Freccia giù apre il menu e porta alla prima voce. Esc chiude il sottomenu e riporta il focus al suo pulsante. Su mobile un secondo Esc chiude Menu e riporta il focus alla testata. Il clic e il tocco esterni chiudono i menu aperti. Account chiude il Menu mobile quando necessario.
- **Accessibilità.** Il collegamento di salto porta al contenuto. I pannelli mantengono il focus al loro interno e lo restituiscono alla chiusura. I nomi accessibili dei comandi principali sono presenti nell’albero di accessibilità di Chromium. I rapporti di contrasto del testo misurati su sette elementi visibili, inclusi titolo, pulsante di acquisto, promozione e segnaposto della ricerca, vanno da 6,07:1 a 15,24:1.
- **Acquisto e servizi.** L’invio senza taglia mostra l’errore e sposta il focus sulla scelta. Carrello e preferiti si aggiornano, mantengono lo stato dopo il ricaricamento e consentono la rimozione. Ricerca e tracciamento mostrano feedback sia per il caso valido sia per quello senza risultati. Per ripetere la prova da ospite, usare ordine `ZOL-1042` ed email `cliente@example.com`.
- **Codice e risorse.** Verificati Saldi generali e per reparto, voci Account, Contatti in chiusura, gruppo Azienda, frammenti, icone e percorsi relativi. Durante le prove non sono emersi errori JavaScript, errori in console o richieste di risorse fallite.


## Limiti del prototipo

Il catalogo contiene i prodotti dell’esercitazione. Una categoria può quindi essere raggiungibile pur avendo una selezione vuota. Carrello e desideri operano sul dispositivo come parte del prototipo. Account, tracciamento e pagamenti si limitano ai percorsi informativi o ai dati dimostrativi offerti nell’interfaccia. Il benchmark e la valutazione euristica sono una revisione esperta, da distinguere da un test di usabilità con partecipanti e da un audit di conformità WCAG completo.

# Circuiti retro: com'è fatto e come ampliarlo

- `index.html`: gioco, grafica, regole. Non contiene dati di stagione.
- `indice.js`: elenco `ANNI`. La carriera prosegue finché trova l'anno successivo in questo elenco.
- `annate.js`: riassunto di ogni stagione per la scelta dell'anno (campione, squadre, piloti). Dati di partenza da `strumenti/annate.txt`.
- `audio.js`: motore registrato o sintetico, rivali, folla, gomme, erba, urti, semaforo, arrivo.
- `motori.js`: cinque spezzoni di motore registrati da Ears68, licenza CC0 1.0, https://freesound.org/s/181187/ e https://freesound.org/s/185152/. V10 e V12 sono ricavati da questi più un timbro calcolato.
- `regole.js`: regolamenti per annata, usati da Team principal.
- `piste.js`: tracciati, uno per forma storica. Formato: `"id": [città, paesaggio, metri, [x,y,...]]`, il primo punto è la partenza.
- `stagioni/ANNO.js`: una stagione, caricata solo quando serve.
- `strumenti/`: generatore dei dati (`genera.txt` è uno script Python: rinominare in `genera.py`), `colori.json`, `geo.json`.

## Formato di una stagione

- `y` anno, `pt` punti per posizione, `best` risultati validi (0 = tutti)
- `t` squadre dalla più veloce: `[nome, [scocca, secondo, terzo colore], id, stirpe]`. Al posto dei colori può esserci il nome di una livrea disegnata a mano (`SPEC` in index.html). Un quinto valore 1 = colori da verificare
- `d` piloti: `[nome, distacco % mediano dalla pole, id]`
- `gp` gare: `[nome, città, id pista, giri, data, [pilota, squadra, numero, distacco %, ...]]` nell'ordine di griglia
- `x` titolari: `[pilota, squadra, numero, ...]`
- `cil` cilindri del motore di ogni squadra, usati per il suono
- `tur` 1 se il motore è turbo
- `meta` risultati validi divisi in due parti: `[gare della prima parte, validi prima, validi dopo]`; `una` 1 se per le squadre conta solo l'auto meglio piazzata
- `fd`, `fc` classifiche finali vere

## Aggiungere un anno

1. Scaricare F1DB (github.com/f1db/f1db), cartella `src/data` e `src/assets/circuits/black`
2. Mettere i colori delle squadre in `colori.json` (senza, l'auto è grigia)
3. `F1DB=.../src/ OUT=.../ python3 genera.py 2000`
4. Aggiungere l'anno in `indice.js`

Pronti dal 1970 al 2026. Non gestiti: gare sprint, punto del giro veloce (2019-2024, solo Team principal lo assegna), punteggio doppio di Abu Dhabi 2014.

## Salvataggi

`localStorage`, chiave `retro-f1-v1`. I salvataggi citano piloti e squadre per posizione nel file della stagione: non riordinare `d` e `t` di un anno già pubblicato.

## Scelta dell'anno e opzioni

`save.anno` è l'anno scelto; il percorso è decennio, anno, scheda (`decenni`, `griglia`, `scheda`). `use(anno)` carica e attiva una stagione. Opzioni di gara in `save` e, nei campionati, in `camp`: `dan` danni e guasti, `sost` gomme e box, `met` meteo (0 sole, 1 variabile, 2 pioggia).

## Impostazioni

Schermata `imp`: audio, motore, salvataggi, versione. Si apre dal volante (`VOL`, disegno a pixel) in alto a destra o, in pista, dalla pausa; `apriImp` ricorda la schermata, `chiudiImp` ci torna. Ripristina è attivo solo dal menu principale, per non sovrascrivere un campionato aperto. La schermata `opz` si chiama "Opzioni gara" o "Opzioni giro".

`VERSIONE` in index.html: aumentarla a ogni consegna, nella forma 8.0.0 (novità grandi, aggiunte, correzioni). Lo zip si chiama `circuiti-retro-8.0.0.zip`, con lo stesso numero.

## Stime, non dati reali

Usura gomme, durata delle soste, probabilità di guasto (`RISCHIO`), effetto della pioggia, assetto, giri massimi dei motori, soldi e sviluppo.

## Senza rete

Nel pacchetto per GitHub Pages `sw.js` salva tutto alla prima apertura. Dopo ogni modifica va rigenerato con `strumenti/pacchetto.txt` (script Python), altrimenti chi ha già aperto il gioco resta alla versione vecchia.

## Colori delle squadre

Dal 2000 in poi seguono i colori principali della tabella di Wikipedia "Formula One sponsorship liveries". RB 2024 e Racing Bulls 2025-26: non presenti in quella parte della tabella.

## Sagome delle auto

`EPOCHE` in index.html: tredici sagome in metri, dal 1970 al 2026. `profilo` disegna il fianco, `dietro` la vista in gara, `davanti` quella negli specchietti. Larghezze e misure principali seguono i regolamenti; le curve della carrozzeria sono disegnate a mano. La Tyrrell 1976-77 ha sei ruote (`sei`).

## Guida d'epoca

`ERE`: aderenza, freni, velocità e ripresa fino al 1988, stimate. `ai` rallenta gli avversari della stessa misura, tarato con giri di prova.

## Anni 70 e 80

- Punteggi, scarti e classifiche costruttori confrontati con F1DB: coincidono
- Partenza stimata sulle piste storiche senza dati di posizione
- Colori: tabella di Wikipedia; il valore 1 in fondo alla squadra indica quelli da verificare
- Dal 1970 al 1994 "incidente" non compare tra i motivi di ritiro
- Tyrrell 1984 assente: esclusa dal campionato, F1DB non la riporta in griglia

## Caschi

`HELM` in index.html: 69 piloti con i colori veri, da articoli, aste e schede online, semplificati in cinque zone; alcuni cambiano negli anni. Gli altri 325 hanno un casco inventato (`INV`, cinque lettere = cinque zone, tinte in `TINTE`) con i colori del paese, tutti diversi; il garage scrive "Casco inventato".

## Team principal

Voce del menu, blocco `TEAM PRINCIPAL` in fondo allo script di index.html; pagina in `#tp`, visibile quando `body` ha la classe `tpm`.

- `regole.js`: `REGOLE(anno)` dà la scheda (`r`, terzo valore 1 = da verificare) e i valori usati in gara, dal 1970 al 2026. `gom` è [nome, distacco %, durata in giri su una gara da 12, colore]. `ATRPOS` posizioni dell'anno prima per le prove in galleria dal 2021. `SOLUZIONI` soluzioni speciali con gli anni in cui sono ammesse
- Punti da verificare: durata motori 2016-2018, peso 1995-2003 e 2005-2008, corsia box 1995-2002, gomme 2006, galleria 2008-2020, fondo 2026
- Per un anno nuovo: aggiornare `regole.js` (anche `ATRPOS`) e il limite 2026 in `okTP`
- Salvataggi in `save.tps`: `y`, `t` squadra, `res` risultati (formato di `camp.res`), `sp` spazio:marchio, `ct` contratto [fisso, premio, tipo] per spazio (manca nei salvataggi della versione 3: vale la vecchia formula `valS`), `nuo` spazi venduti dopo l'ultima gara, `liv` livelli, `pj` progetto aperto, `gs` giri scelti, `au` soste automatiche. `okTP` controlla quelli che arrivano dal codice di ripristino. Non riordinare `SPO`, `PEZ`, `IDEE`, `SOLUZIONI`
- Soldi in unità interne: `MIL` milioni di euro ciascuna, mostrati con `eu`
- Sponsor: ogni stagione 12 marchi su 22 (`marchiOra`), `offerta` cambia a ogni gara per gli spazi liberi
- Sviluppo: `stima` dà media, minimo e massimo prima e dopo le prove
- Stati della gara (`R1.st`): `quali`, `classq` griglia, `griglia` strategia, `via`, `fine`. `garaUI` prepara lo schermo, `aggiorna` cambia solo i testi delle schede, `ordine` riceve i tocchi, `foglioApri` i pannelli (gara ferma finché sono aperti)
- Qualifica: `formato` per epoca, Q1-Q3 dal 2006, giro unico 2003-2005, prima due giri (semplificata)
- Piani di gara: `strategie` prova le combinazioni di gomme e soste; `nostro` è il muretto dei nostri, `muretto` quello dei rivali
- Traiettoria: `ideale` calcola una linea sola per tutti; si lascia solo per un sorpasso o un errore
- Pioggia: `tempo5` (inventata, fissa per salvataggio e gara), `perdeG` perdita di ogni gomma secondo l'acqua
- Mappa in `piantina`: `NP` pista intera, `MP` ravvicinata, creata solo quando serve
- Stime: soldi, guadagno dei pezzi, usura, soste, guasti, meteo, crescita dei rivali (`ATTESA`, in media 1,3 s a giro nell'arco della stagione), costi fissi per gara (`GEST`). Marchi inventati
- Punto per il giro più veloce (2019-2024, solo se nei primi 10): quarto valore della riga in `res`, letto da `punti`

### Versione 5: rivali, obiettivi, più stagioni
- Tempi al millesimo: ogni auto segna in `c.h` l'istante di passaggio ogni 50 metri, `distT(a,c)` ne ricava il distacco vero. In classifica il primo mostra `c.ul`, l'ultimo giro; gli altri il distacco da chi precede
- Rivali: `G5.rv` secondi guadagnati da ogni squadra, `sviluppaRivali` dopo ogni gara. Chi insegue spinge di più se la nostra auto scappa. `G5.nw` le novità mostrate. `valA` valore dell'auto, usato da `postoAuto` e dalla scheda Auto. I pezzi costano di più oltre 0,8 s guadagnati (`costoP`)
- Obiettivi: `obiettivi()` li ricava da `G5.id`, tre marchi per stagione, validi solo se quel marchio è sull'auto. `incassaOb` paga, `G5.ob` gli indici già pagati
- Bravura, ingaggi, cartellini, rifiuti e interesse delle squadre sono stime di gioco. `doti` = distacco vero dal compagno più livello della squadra, corretto dal posto vero nel mondiale, in secondi: dà `bravura` e il passo in gara
- `ATRPOS` va cercato con la stirpe `[6]`, non col nome `[5]`
- `okST` controlla i campi nuovi. I salvataggi della versione 4 si aprono: senza `rv` si parte dalla crescita media
- Fasi successive: sviluppo dei singoli rivali, obiettivi degli sponsor, marchi visibili in pista, più stagioni e mercato piloti

### Versione 6: fine anno e inverno
- `futuro`/`futuroUI`: offerte delle squadre con budget (`budT`), obiettivo (`obD`, salvato in `G5.dir`); dalla versione 8 niente esonero: si può sempre restare, se la squadra schiera due auto anche l'anno dopo. Restando si porta il 35% del vantaggio (12% negli anni `RIVOLTA`) e metà cassa fino a 10 mln
- `inverno` apre `G5.inv`: cinque settimane (`SETT`), anche nella prima stagione. `avanza5` passa alla successiva, `comincia` chiude e avvia l'anno. `barraW` è la barra fissa, `invUI` la pagina (Novità, Piloti, Acquisti, Test)
- Campi di `G5.inv`: `w` settimana, `p` piloti {id, an, ing, w, car, s, vu, sc}, `s` contratti finiti, `ex` vecchi piloti, `off` offerte ricevute, `pv` non più disponibili, `nw` notizie, `ts` prova fatta. `okIV` li controlla
- Ingaggi pagati subito alla firma. `ritocca` copia i due piloti in `G5.dr` {id, num, an, ing, sc}; `an` comprende la stagione in corso. `c` resta solo per i salvataggi della versione 5
- `arrivano` crea le offerte per i nostri piloti, `chiuso` decide chi firma altrove e quando. Chi ha firmato in inverno non si può rivendere fino al successivo
- Test: `prSet(y)` settimane aperte (stima), `prova5`; `G5.aff` riduce i guasti, `G5.gmm` il consumo gomme
- `sviluppaRivali(.5)` anche in inverno
- I piloti rivali seguono le stagioni vere: ogni anno ripartono dalla loro squadra reale

### Versione 7: prima pagina
- `home10` disegna la prima pagina (`#hm`): Continua, Pilota, Team principal, Gara veloce. Sotto-pagine `#pil`, `#vel`, `#salv`, elencate in `SOPRA`
- `tutti()` unisce i salvataggi di `save.camps` e `save.tps`; `save.ult` è l'id dell'ultimo usato (`usato`), `riprendi` lo riapre. Un solo elenco in `salv10`
- `kind` resta 'camp' (una stagione) o 'car' (carriera): cambia solo il nome mostrato
- `apriTP(g)` apre un salvataggio, senza argomento va alla scelta dell'anno

### Versione 8.0.0: fluidità "pixel pieni" nella gara guidata
- `scena2` disegna tutta la pista in un'unica immagine di pixel (`scI`), consegnata una volta per fotogramma a `#cA`. `#cO` sta sopra: riquadri (ogni 4 fotogrammi) e specchietti (`miI`). `#c` serve solo per la foto del giornale (`pulita`)
- Mentre `SW` è vero, `R`, `quad` e `face` scrivono nei pixel; fuori, `R` usa il canvas come prima
- `blit` disegna le immagini da `spr`, con versioni ridotte già pronte per la distanza
- `ANG` sagome delle auto: 17 angoli per la nostra, 9 per le altre; `scalda` le prepara prima del via. Si svuota al cambio stagione
- `fila` fa la media delle strisce di erba, cordoli e asfalto: niente lampeggio in velocità. `scia` ciuffi e granelli
- `ritmo` aggancia i tempi allo schermo; sugli schermi veloci che non reggono dimezza i fotogrammi in modo regolare. `lq` riduce il pubblico se il telefono è lento
- `segui` smorza la posizione a schermo degli avversari: solo grafica, la gara usa i valori veri
- L'inclinazione in curva è una rotazione CSS di `#cA`
- Nella demo c'era anche la variante B, a pixel doppi: scelta la A
- Team principal: `PROVA` costo di 20 prove in galleria (da 5 a 2, cioè da 0,25 a 0,10 mln €); scartando un progetto si torna ai tre tipi di sviluppo di quel pezzo (`pzS`), le soluzioni speciali tornano all'elenco

### Versione 8.1.0: partenza bagnata e doppio ritiro
- Pista bagnata al via (`bagnG`): `stratB` mostra gomme (`gb`) e benzina (`pia`) separate per ogni pilota. `pianiB` dà pieno, mezzo carico e leggero; con rifornimento vietato solo il pieno. Tempi stimati come se l'acqua restasse uguale
- Soste con `bg` = gomma scelta al momento da `gommaOra`, secondo l'acqua. `rifaiPiano` sul bagnato rifà solo la benzina
- `c.scel` = partito apposta con gomme diverse da quelle consigliate: il muretto consiglia e non richiama da solo, finché la gomma non torna giusta o si fa una sosta
- `finisciGara`: quando i nostri sono tutti ritirati o arrivati, calcola il resto con `passoGara` a passi di 0,1 s, senza disegno. `R1.simu` blocca i tasti della velocità

## Siti permessi
`index.html` ha una Content-Security-Policy: girano solo i suoi script (riconosciuti dall'impronta) e si contattano solo i siti elencati. Dopo ogni modifica agli script dentro `index.html` lanciare `python3 csp.py`, altrimenti l'app resta bianca. I siti permessi sono in `csp.py`.

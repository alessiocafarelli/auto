# Circuiti retro: com'è fatto e come ampliarlo

- `index.html`: gioco, grafica, regole. Non contiene dati di stagione.
- `indice.js`: elenco `ANNI`. La carriera prosegue finché trova l'anno successivo in questo elenco.
- `annate.js`: riassunto di ogni stagione per la scelta dell'anno (campione, squadre, piloti). Dati di partenza da `strumenti/annate.txt`.
- `audio.js`: motore registrato o sintetico, rivali, folla, gomme, erba, urti, semaforo, arrivo.
- `motori.js`: cinque spezzoni di motore registrati da Ears68, licenza CC0 1.0, https://freesound.org/s/181187/ e https://freesound.org/s/185152/. V10 e V12 sono ricavati da questi più un timbro calcolato.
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

Pronti dal 1970 al 2026. Non gestiti: gare sprint, punto del giro veloce (2019-2024), punteggio doppio di Abu Dhabi 2014.

## Salvataggi

`localStorage`, chiave `retro-f1-v1`. I salvataggi citano piloti e squadre per posizione nel file della stagione: non riordinare `d` e `t` di un anno già pubblicato.

## Scelta dell'anno e opzioni

`save.anno` è l'anno scelto; il percorso è decennio, anno, scheda (`decenni`, `griglia`, `scheda`). `use(anno)` carica e attiva una stagione. Opzioni di gara in `save` e, nei campionati, in `camp`: `dan` danni e guasti, `sost` gomme e box, `met` meteo (0 sole, 1 variabile, 2 pioggia).

## Impostazioni

Schermata `imp`: audio, motore, salvataggi, versione. Si apre dal volante (`VOL`, disegno a pixel) in alto a destra o, in pista, dalla pausa; `apriImp` ricorda la schermata, `chiudiImp` ci torna. Ripristina è attivo solo dal menu principale, per non sovrascrivere un campionato aperto. La schermata `opz` si chiama "Opzioni gara" o "Opzioni giro".

`VERSIONE` in index.html: aumentarla a ogni consegna.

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

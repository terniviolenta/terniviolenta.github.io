# Terni Violenta

**Un gioco d'azione per Commodore 64 ambientato a Terni.** Due notti fa Loris ha rubato tre cornetti. I quarantamila euro spariti dalla cassaforte, però, non li ha presi lui.

### [▶ Gioca subito nel browser](https://terniviolenta.github.io/gioca.html)

> **18+ · Vietato ai minori di 18 anni.** Gioco ironico e di fantasia, con violenza a fumetti e parolacce. La città è vera, i fatti no.

![Copertina di Terni Violenta](img/copertina.jpg)

- 31 missioni e una storia con il suo finale
- quattro zone ricavate dalle mappe vere: centro, stadio, Maratta e Cospea
- pistola, mitra, bombe a mano e bazooka, a cercarli bene
- polizia, rapine, ZTL con le multe, pioggia, officina
- password per riprendere la partita

## I file

| File | A che cosa serve |
|---|---|
| [Terni-Violenta.crt](scarica/Terni-Violenta.crt) | **Il gioco** (1 MB). Basta questo, su ogni macchina |
| [Terni-Violenta-Manuale.pdf](scarica/Terni-Violenta-Manuale.pdf) | Il manuale di 28 pagine, senza il finale (8 MB) |
| [Terni-Violenta-Copertina.jpg](scarica/Terni-Violenta-Copertina.jpg) | La copertina in grande (3 MB) |
| [frecce-joystick.vrs](scarica/frecce-joystick.vrs) | Solo per VICE: le frecce fanno da joystick |

## Tutti i modi per giocare

| Dove | Come |
|---|---|
| Computer, telefono, tablet | [nel browser](https://terniviolenta.github.io/gioca.html), senza installare niente |
| Windows, macOS, Linux | [con VICE](#su-un-computer-con-un-emulatore) |
| Commodore 64 vero | [con Kung Fu Flash, 1541 Ultimate o EasyFlash](#su-un-commodore-64-vero) |
| C64 Ultimate, Ultimate 64 | [da chiavetta USB](#su-c64-ultimate) |
| RetroArch, Batocera, MiSTer, MEGA65 | [leggono i .crt, da provare](#altre-macchine-e-app) |

## Pensato per il Commodore 64

Terni Violenta è nato per il Commodore 64: 64 KB di memoria, 16 colori e una cartuccia da 1 MB. **Questa è la versione originale.**

La versione aggiornata per PC è in progetto e cambierà soltanto la grafica: stessa storia, stesse missioni, stessa Terni.

## Che cosa serve

| | |
|---|---|
| File | `Terni-Violenta.crt`, uguale per tutte le macchine |
| Formato | cartuccia **EasyFlash**, 1 MB (tipo CRT 32) |
| Computer | Commodore 64 **PAL** (europeo), senza espansioni di memoria |
| Comandi | joystick in **porta 2**, più la tastiera; si gioca anche con la sola tastiera |

I C64 **NTSC** (americani) non sono supportati.

> **A che punto sono le prove.** Il gioco è stato provato a fondo con l'emulatore VICE e gira su un C64 Ultimate, dove le prove continuano. Su un C64 originale non è ancora stato provato: se lo fai, raccontaci com'è andata nelle [Issues](https://github.com/terniviolenta/terniviolenta.github.io/issues).

## Nel browser

1. Apri [la pagina di gioco](https://terniviolenta.github.io/gioca.html), conferma di essere maggiorenne e premi **Gioca**.
2. Sul computer usa la tastiera o collega un controller.
3. Su telefono e tablet usa la leva e i pulsanti sullo schermo: ci sono tutti i tasti. In orizzontale si vede meglio.
4. Per riprendere usa la password del gioco, oppure **Salva qui**, che tiene la partita in quel browser.

## Su un Commodore 64 vero

Un file `.crt` non si carica da cassetta o dischetto con `LOAD`: serve una cartuccia moderna che lo legga. **Inserisci e togli le cartucce sempre a computer spento.**

### Con una cartuccia che legge schede SD o chiavette USB

È la strada più semplice.

**Kung Fu Flash**

1. Copia `Terni-Violenta.crt` su una microSD formattata FAT.
2. A C64 spento, metti la scheda nella cartuccia e la cartuccia nel C64. Collega il joystick alla porta 2.
3. Accendi, scegli il file dal menu e avvialo.

**1541 Ultimate-II o II+**

1. Copia il file su una chiavetta USB e inseriscila nella cartuccia.
2. Accendi il C64 e premi il pulsante centrale della cartuccia per aprire il menu.
3. Vai sul file, premi **RETURN** e scegli **Run Cartridge**.

### Con una cartuccia EasyFlash

Qui il gioco si scrive in modo permanente nella cartuccia, con il programma **EasyProg**. Quello che c'era prima viene cancellato.

1. Metti EasyProg e `Terni-Violenta.crt` su un dispositivo che il C64 possa leggere: il più comodo è un **SD2IEC**.
2. A C64 spento, inserisci la EasyFlash e disattivala con il suo interruttore o ponticello, così il computer parte dal BASIC.
3. Avvia EasyProg, scegli di scrivere un file CRT e seleziona il gioco. Aspetta la fine della scrittura.
4. Spegni, riattiva la cartuccia e riaccendi: il gioco parte da solo.

Con un vero lettore 1541 il file non entra in un dischetto: va prima diviso con **EasySplit**. Se la cartuccia monta memorie SST39SF040, serve EasyProg 1.8.1 o successivo.

## Su C64 Ultimate

Vale anche per l'**Ultimate 64**. Non serve nessuna cartuccia: la macchina la simula da sola.

1. Copia `Terni-Violenta.crt` su una chiavetta USB e inseriscila.
2. Controlla nelle impostazioni che la macchina sia in modalità **PAL**.
3. Apri il menu: sul C64 Ultimate con l'interruttore multifunzione, sull'Ultimate 64 con una pressione breve del tasto di accensione.
4. Entra nella chiavetta, vai sul file, premi **RETURN** e scegli **Run Cartridge**. La macchina si riavvia e parte il gioco.
5. Joystick in **porta 2**.

## Su un computer, con un emulatore

Consigliamo [VICE](https://vice-emu.sourceforge.io/), gratuito, per Windows, macOS e Linux.

1. Installa VICE e apri **x64sc**, il suo C64 più fedele.
2. Imposta il modello **C64 PAL**.
3. Dal menu **File** scegli **Attach cartridge image** e apri `Terni-Violenta.crt`. Se non parte da solo, fai un reset.
4. Gioca con la tastiera, oppure assegna il tuo joystick alla **porta 2** nelle impostazioni.

Dal terminale:

```bash
x64sc -pal -cartcrt Terni-Violenta.crt
```

Per usare le **frecce** come joystick e **Shift sinistro** come fuoco, scarica anche [frecce-joystick.vrs](scarica/frecce-joystick.vrs):

```bash
x64sc -pal -addconfig frecce-joystick.vrs -cartcrt Terni-Violenta.crt
```

Non assegnare **Spazio** al fuoco del joystick: serve per salire e scendere dalle auto.

## Altre macchine e app

Leggono i file `.crt`, ma qui il gioco **non è stato ancora provato**.

- **RetroArch e Batocera:** nucleo *VICE x64sc*, modello C64 PAL, controller nella porta 2.
- **MiSTer FPGA** e **MEGA65**, core C64: copia il `.crt` sulla scheda SD e caricalo dal menu.
- **THEC64 e THEC64 Mini:** non possiamo garantire che leggano una cartuccia EasyFlash.

## Comandi

| Azione | Joystick | Tasto | In auto | A piedi |
|---|---|---|---|---|
| Su, giù | su, giù | W, S | gas, freno e retromarcia | cammina |
| Sinistra, destra | lati | A, D | sterza | cammina |
| Fuoco | fuoco | RETURN | spara; clacson se disarmato | pugno, calcio, sparo |
| Freno a mano | fuoco + lato | | derapa | |
| Sali, scendi | | Spazio | scende | ruba l'auto vicina |
| Cambia arma | | Q | pugni, pistola, mitra | anche bombe e bazooka |
| Clacson | | H | suona | |
| Mappa | | M | sceglie la meta | uguale |
| Musica | | F1 | accesa o spenta | uguale |
| Pausa | | P | poi F5 password, F7 menu | uguale |

**Nel browser** valgono gli stessi tasti, più questi:

| Azione | Tastiera | Controller | Telefono |
|---|---|---|---|
| Muoversi | anche le frecce | croce o levetta | la leva |
| Fuoco | Z, Invio o Maiusc | A | Fuoco |
| Sali, arma, clacson | Spazio, Q, H | B, X, Y | pulsanti omonimi |
| Mappa, pausa | M, P | Select, Start | pulsanti omonimi |
| F1, F5, F7 | F1, F5, F7 | L1, L2, R2 | Musica, Password, Menu |
| Salta dialoghi e intro (RUN/STOP) | X, oppure Esc se non sei a schermo intero | R1 | Salta |

Ogni tasto si può cambiare dal menu. **Per salvare**, metti in pausa, premi F5 e annota i 14 caratteri della password: le reinserisci dal menu alla voce PASSWORD.

## I passanti parlano

Ogni tanto, in ternano: se li urti, se gli sfrecci accanto o se resti impalato davanti a loro. La battuta esce nella riga gialla in basso e se ne va da sola; con la polizia addosso o il tempo che scorre stanno zitti. Se un detto è scritto male, segnalalo come gli altri errori di dialetto.

![Un passante risponde in ternano](img/passanti.png)

## Dove finisce la mappa

La mappa ha dei limiti, ed è normale arrivarci. La città è un rettangolo di circa 2 km per 1,3, con altri due quartieri a parte.

![La mappa della città con i suoi quattro bordi](img/limiti.jpg)

| Bordo | Che cosa succede |
|---|---|
| Ovest (viale Cesare Battisti, viale Borzacchini) | si passa a Maratta |
| Sud (viale dello Stadio, corso del Popolo) | si passa a Cospea |
| Nord (dietro la stazione) | non si passa |
| Est (viale Brin, via Gramsci) | non si passa |

Quando si cambia quartiere lo schermo si spegne un attimo. Da Maratta e da Cospea si torna in città da quasi ogni bordo: non si prosegue soltanto a ovest di Maratta e a sud di Cospea.

## Se qualcosa non va

| Problema | Che cosa provare |
|---|---|
| Schermo nero | La cartuccia o l'emulatore potrebbe non riconoscere il tipo EasyFlash da 1 MB. Aggiorna il firmware e disattiva le espansioni di memoria (REU). |
| Immagine disturbata o gioco instabile | Controlla che la macchina sia in modalità PAL. |
| Il joystick non risponde | Spostalo nella porta 2. |
| Spazio non fa salire in auto | Nell'emulatore Spazio è assegnato al fuoco: cambia quel tasto. |

È un lavoro amatoriale e può avere dei bug. **Consigli e segnalazioni sono benvenuti** nelle [Issues](https://github.com/terniviolenta/terniviolenta.github.io/issues): scrivi che macchina usi, che cosa stavi facendo e, se puoi, la password e una foto dello schermo. **Correzioni al dialetto ternano comprese**: se una battuta suona sbagliata, mandaci la frase com'è nel gioco e come la diresti tu. Per scriverci in privato: [terniviolenta@gmail.com](mailto:terniviolenta@gmail.com).

## Avvertenze e crediti

**Vietato ai minori di 18 anni.** Terni Violenta è un'opera ironica, satirica e di fantasia, amatoriale e gratuita. Non è affiliata ad altri giochi, ai titolari del marchio Commodore, al Comune di Terni o ad altre aziende. Le persone reali che compaiono hanno dato il loro consenso; tutti gli altri personaggi sono inventati. Il bollino 18+ è un'indicazione dell'autore, non una classificazione PEGI. Il testo completo è in [AVVERTENZE.md](AVVERTENZE.md).

Mappa: dati © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), licenza ODbL. Ideazione e sviluppo: Cristian Subrero, con l'aiuto dell'intelligenza artificiale. La versione nel browser usa EmulatorJS e VICE: [licenze e sorgenti](emulatore/LEGGIMI.txt).

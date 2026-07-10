/**
 * Dati dei percorsi naturalistici della Calabria, provincia per provincia.
 * Lunghezze e dislivelli sono indicativi (fonte: enti gestori delle aree
 * protette e guide escursionistiche locali) e vanno sempre verificati
 * con la segnaletica CAI/ente parco prima di partire.
 *
 * Struttura pensata per crescere: si parte dalla provincia di Catanzaro,
 * le altre province vengono popolate progressivamente (vedi PROVINCE).
 */
const PROVINCE = {
  catanzaro: { label: 'Catanzaro', stato: 'attivo' },
  cosenza: { label: 'Cosenza', stato: 'in-arrivo' },
  crotone: { label: 'Crotone', stato: 'in-arrivo' },
  'reggio-calabria': { label: 'Reggio Calabria', stato: 'in-arrivo' },
  'vibo-valentia': { label: 'Vibo Valentia', stato: 'in-arrivo' }
};

const ZONE_LABELS = {
  tutti: 'Tutte le zone',
  'parchi-nazionali': 'Parchi Nazionali',
  'riserve-naturali': 'Riserve Naturali',
  'aree-urbane': 'Aree urbane e collinari',
  costa: 'Costa'
};

const TRAILS = [
  {
    id: 'valli-cupe-ninfe',
    provincia: 'catanzaro',
    zona: 'riserve-naturali',
    nome: 'Sentiero delle Ninfe',
    area: 'Riserva Naturale Regionale Valli Cupe, Sersale',
    difficolta: 'Media',
    lunghezza: '~5 km A/R',
    dislivello: '~250 m',
    durata: '3-4 ore',
    descrizione: 'Il percorso più noto della riserva, soprannominata il "Grand Canyon della Calabria": attraversa gole scavate dal torrente Crocchio tra pareti rocciose, piscine naturali e passerelle in legno immerse nella vegetazione mediterranea.',
    icona: '🏞️'
  },
  {
    id: 'valli-cupe-campanaro',
    provincia: 'catanzaro',
    zona: 'riserve-naturali',
    nome: 'Cascata di Campanaro',
    area: 'Riserva Naturale Regionale Valli Cupe, Sersale',
    difficolta: 'Media/Alta',
    lunghezza: '~7 km A/R',
    dislivello: '~350 m',
    durata: '4-5 ore',
    descrizione: 'Conduce a una delle cascate più alte della Calabria (salto di circa 90 metri), tra faggete, canyon e punti panoramici sulla vallata del Crocchio. Tratti esposti, consigliata guida escursionistica.',
    icona: '💦'
  },
  {
    id: 'valli-cupe-diavolo',
    provincia: 'catanzaro',
    zona: 'riserve-naturali',
    nome: 'Sentiero del Diavolo e Timpa dell\'Episcopio',
    area: 'Riserva Naturale Regionale Valli Cupe, Sersale',
    difficolta: 'Alta',
    lunghezza: '~6 km A/R',
    dislivello: '~300 m',
    durata: '4 ore',
    descrizione: 'Anello impegnativo tra formazioni rocciose scenografiche e balconi naturali affacciati sul canyon, con tratti attrezzati con corde e passerelle.',
    icona: '⛰️'
  },
  {
    id: 'cascate-crocchio',
    provincia: 'catanzaro',
    zona: 'riserve-naturali',
    nome: 'Cascate del Crocchio',
    area: 'San Pietro Apostolo / Cropani',
    difficolta: 'Media',
    lunghezza: '~4 km A/R',
    dislivello: '~200 m',
    durata: '2-3 ore',
    descrizione: 'Serie di piccole cascate e pozze naturali lungo il corso del torrente Crocchio, in un tratto di vegetazione ripariale ombreggiata.',
    icona: '💧'
  },
  {
    id: 'marchesale-taverna',
    provincia: 'catanzaro',
    zona: 'parchi-nazionali',
    nome: 'Riserva Naturale Biogenetica Marchesale',
    area: 'Taverna, Parco Nazionale della Sila',
    difficolta: 'Facile',
    lunghezza: '~4 km ad anello',
    dislivello: '~100 m',
    durata: '1-2 ore',
    descrizione: 'Passeggiata tra pinete secolari di pino laricio, faggete e un laghetto artificiale, adatta a famiglie. Area attrezzata con punti sosta e pannelli didattici.',
    icona: '🌲'
  },
  {
    id: 'bosco-santa-maria',
    provincia: 'catanzaro',
    zona: 'parchi-nazionali',
    nome: 'Bosco di Santa Maria',
    area: 'Taverna, Parco Nazionale della Sila',
    difficolta: 'Facile/Media',
    lunghezza: '~5 km A/R',
    dislivello: '~150 m',
    durata: '2-3 ore',
    descrizione: 'Faggeta secolare di grande valore naturalistico, tra le più suggestive della Sila Piccola, percorribile su sentiero sterrato ben tracciato.',
    icona: '🍂'
  },
  {
    id: 'gariglione',
    provincia: 'catanzaro',
    zona: 'parchi-nazionali',
    nome: 'Monte Gariglione',
    area: 'Villaggio Mancuso, Parco Nazionale della Sila',
    difficolta: 'Alta',
    lunghezza: '~10 km A/R',
    dislivello: '~500 m',
    durata: '5-6 ore',
    descrizione: 'Ascesa alla vetta più alta della Sila Piccola (1.766 m), con vista che nelle giornate limpide spazia dal Tirreno allo Ionio. Sentiero in faggeta e pineta con tratti su crinale.',
    icona: '🏔️'
  },
  {
    id: 'villaggio-mancuso-anello',
    provincia: 'catanzaro',
    zona: 'parchi-nazionali',
    nome: 'Anello panoramico di Villaggio Mancuso',
    area: 'Villaggio Mancuso, Parco Nazionale della Sila',
    difficolta: 'Facile',
    lunghezza: '~6 km ad anello',
    dislivello: '~150 m',
    durata: '2 ore',
    descrizione: 'Percorso ad anello tra le pinete della località turistica, adatto a tutti, con partenza e arrivo nel villaggio e diversi punti di sosta panoramici.',
    icona: '🌳'
  },
  {
    id: 'monte-contessa',
    provincia: 'catanzaro',
    zona: 'aree-urbane',
    nome: 'Monte Contessa',
    area: 'Catanzaro',
    difficolta: 'Media',
    lunghezza: '~8 km A/R',
    dislivello: '~350 m',
    durata: '3 ore',
    descrizione: 'Rilievo alle porte del capoluogo, meta classica degli escursionisti catanzaresi, con boschi di castagno e vista sulla città e sul Golfo di Squillace.',
    icona: '🥾'
  },
  {
    id: 'biodiversita-catanzaro',
    provincia: 'catanzaro',
    zona: 'aree-urbane',
    nome: 'Parco della Biodiversità Calabrese',
    area: 'Catanzaro',
    difficolta: 'Facile',
    lunghezza: '~3 km di percorsi interni',
    dislivello: 'Pianeggiante',
    durata: '1-2 ore',
    descrizione: 'Parco urbano attrezzato lungo il fiume Corace, con percorsi natura, laghetti, aree faunistiche e sentieri accessibili anche in famiglia o con passeggino.',
    icona: '🦌'
  },
  {
    id: 'monte-covello-tiriolo',
    provincia: 'catanzaro',
    zona: 'aree-urbane',
    nome: 'Monte Covello',
    area: 'Tiriolo',
    difficolta: 'Facile/Media',
    lunghezza: '~4 km A/R',
    dislivello: '~200 m',
    durata: '2 ore',
    descrizione: 'Uno dei punti più stretti d\'Italia tra due mari: dalla vetta, nelle giornate serene, si scorgono contemporaneamente il Tirreno e lo Ionio.',
    icona: '🧭'
  },
  {
    id: 'stagno-squillace',
    provincia: 'catanzaro',
    zona: 'costa',
    nome: 'Oasi WWF Stagno di Squillace',
    area: 'Squillace Lido',
    difficolta: 'Facile',
    lunghezza: '~2 km ad anello',
    dislivello: 'Pianeggiante',
    durata: '1 ora',
    descrizione: 'Zona umida costiera di grande interesse per il birdwatching, con passerelle e capanni di osservazione tra canneti e dune retrodunali.',
    icona: '🦆'
  },
  {
    id: 'copanello-statelli',
    provincia: 'catanzaro',
    zona: 'costa',
    nome: 'Sentiero costiero di Copanello',
    area: 'Stalettì',
    difficolta: 'Media',
    lunghezza: '~5 km A/R',
    dislivello: '~100 m',
    durata: '2-3 ore',
    descrizione: 'Cammino a picco sul mare tra macchia mediterranea, grotte marine e calette, nei pressi del complesso archeologico di Vivarium fondato da Cassiodoro.',
    icona: '🌊'
  },
  {
    id: 'costa-degli-aranci',
    provincia: 'catanzaro',
    zona: 'costa',
    nome: 'Pineta della Costa degli Aranci',
    area: 'Botricello - Simeri Crichi',
    difficolta: 'Facile',
    lunghezza: '~6 km',
    dislivello: 'Pianeggiante',
    durata: '2 ore',
    descrizione: 'Lunga pineta costiera ionica percorribile a piedi o in bici, tra dune sabbiose, macchia mediterranea e accessi diretti alla spiaggia.',
    icona: '🌴'
  }
];

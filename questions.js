// ============================================================================
// VILLAMOS ALAPISMERETEK (BMEVIETAA00) — LEKTORÁLT KÉRDÉSBANK + DINAMIKUS GENERÁTOROK
// ============================================================================
// - Teljesen offline-képes (file:// alatt is működik, nincs fetch/CORS).
// - Formázási segédek: frac(a, b), sqrt(x), x^2, x^{10}, x_{0}, ->, <=, >=, !=
// - Minden éles vizsgakérdés lektorálva van az előadásdiák és a hivatalos kulcsok alapján.
// ============================================================================

window.QUIZ_CATEGORIES = [
  { key: "all", label: "Mind" },
  { key: "t01_03", label: "01–03 Alapok & Mágnesesség" },
  { key: "t04", label: "04 Hálózatok & AC" },
  { key: "t05", label: "05 Tranziens & Vezetékek" },
  { key: "t06_08", label: "06–08 Félvezetők, BJT, FET" },
  { key: "t09", label: "09 Műveleti erősítő" },
  { key: "t10", label: "10 Digitális elektronika" },
  { key: "t11", label: "11 Konstrukció" },
  { key: "t12", label: "12 Szereléstechnológia" },
  { key: "t13", label: "13 Szenzorika & MEMS" }
];

// A valós 30 kérdéses vizsga előadás-szintű rétegzett súlyozása (összeg = 30)
window.EXAM_BLUEPRINT = {
  1: 2,
  2: 2,
  3: 2,
  4: 4,
  5: 2,
  6: 3,
  8: 3,
  9: 2,
  10: 3,
  11: 2,
  12: 2,
  13: 3
};

window.QUIZ_QUESTIONS = [
  // ==========================================================================
  // 01. BEVEZETÉS ÉS ALAPMENNYISÉGEK 1 (topic: 1, cat: "t01_03")
  // ==========================================================================
  {
    id: 1,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Rendszerek",
    source: "vizsga",
    trap: false,
    q: "Melyik példa számít nagy villamos rendszernek?",
    a: "Internet.",
    w: [
      "Villogó reklámáramkör.",
      "RFID-kulcs.",
      "LED-elemlámpa."
    ],
    why: "01. előadás 11. dia: az Internet egyedi, óriási infrastruktúrájú nagyrendszer; a többi olcsó, nagy sorozatban gyártott egyszerű rendszer."
  },
  {
    id: 2,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Rendszerek",
    source: "vizsga",
    trap: false,
    q: "Melyik példa számít egyszerű, kis villamos rendszernek?",
    a: "RFID-kulcs.",
    w: [
      "Gépjármű fedélzeti rendszere.",
      "Országos nagyfeszültségű hálózat.",
      "Internet."
    ],
    why: "01. előadás 11. dia: az RFID-kulcs (mint a villogó kártya) kis, olcsó, sorozatgyártott egyszerű rendszer."
  },
  {
    id: 3,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Elektrosztatika",
    source: "vizsga",
    trap: false,
    q: "A dörzselektromossággal ...",
    a: "elektromos töltések generálhatók.",
    w: [
      "mágneses töltések generálhatók.",
      "csak negatív mágneses töltések generálhatók.",
      "csak pozitív elektromos töltések generálhatók."
    ],
    why: "Triboelektromos hatás (2024-es vizsga): két anyag dörzsölésekor töltésszétválasztás (pozitív és negatív elektromos töltés) jön létre."
  },
  {
    id: 4,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Elektrosztatika",
    source: "vizsga",
    trap: false,
    q: "Az elektroszkóp az elektromos töltések ...",
    a: "kimutatására alkalmas eszköz.",
    w: [
      "precíz, számszerű mérésére alkalmas eszköz.",
      "földbe vezetésére alkalmas eszköz.",
      "polaritását kimutató eszköz időbeli tartományon ábrázolva."
    ],
    why: "01. előadás 18–19. dia, Mintavizsga Q1: az elektroszkóp csak azt mutatja ki, hogy egy anyag elektromosan töltött-e."
  },
  {
    id: 5,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Elektrosztatika",
    source: "vizsga",
    trap: false,
    q: "Két töltés között akkor van taszítás, ha Q_{1} és Q_{2} töltések:",
    a: "Q_{1} > 0 | Q_{2} > 0",
    w: [
      "Q_{1} > 0 | Q_{2} < 0",
      "Q_{1} = 0 | Q_{2} = 0",
      "Q_{1} = 1 | Q_{2} = 0"
    ],
    why: "01. előadás 15–16. dia: azonos előjelű töltések taszítják, ellentétesek vonzzák egymást; ha valamelyik 0, az erő 0."
  },
  {
    id: 6,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Elektrosztatika",
    source: "vizsga",
    trap: false,
    q: "Két töltés között akkor van vonzás, ha Q_{1} és Q_{2} töltések:",
    a: "Q_{1} > 0 | Q_{2} < 0",
    w: [
      "Q_{1} > 0 | Q_{2} > 0",
      "Q_{1} = 0 | Q_{2} = 0",
      "Q_{1} = 1 | Q_{2} = 0"
    ],
    why: "01. előadás 15–16. dia, Minta ZH1 Q1: ellentétes előjelű töltések vonzzák egymást."
  },
  {
    id: 7,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Dielektrikum",
    source: "vizsga",
    trap: false,
    q: "A relatív dielektromos állandó kifejezi ...",
    a: "az adott anyag vákuumhoz képesti dielektromos állandóját.",
    w: [
      "az adott anyag vashoz képesti dielektromos állandóját.",
      "az adott anyag levegőhöz képesti dielektromos állandóját.",
      "az adott anyag rézhez képesti dielektromos állandóját."
    ],
    why: "01. előadás 17. dia: ε_{r} az adott szigetelőanyag légüres térhez (vákuumhoz) viszonyított permittivitása."
  },
  {
    id: 8,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Dielektrikum",
    source: "vizsga",
    trap: true,
    q: "A relatív dielektromos állandó ...",
    a: "értéke nagyságrendileg 1 és akár 1000 között is lehet.",
    w: [
      "nulla és egy között értelmezett szám.",
      "akár végtelen is lehet valós anyagok esetében.",
      "értéke mindig 1 és 10 közé esik."
    ],
    why: "Figyelem: egyes korábbi hallgatói kártyákban hibásan végtelen szerepelt! A 01. előadás 17. diája (bárium-titanát = 1000) és a Mintavizsga hivatalos kulcsa is az 1 és 1000 közötti értéket adja meg."
  },
  {
    id: 9,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Feszültség",
    source: "vizsga",
    trap: false,
    q: "A feszültség közvetlenül számolható ...",
    a: "a munka és töltés viszonyából.",
    w: [
      "a munka és ellenállás viszonyából.",
      "a töltés és ellenállás viszonyából.",
      "a kapacitás és induktivitás viszonyából."
    ],
    why: "01. előadás 20. dia: U = frac(W, Q), mértékegysége [V] = [J]/[C]."
  },
  {
    id: 10,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Feszültség",
    source: "vizsga",
    trap: false,
    q: "Minél nagyobb a munka, fix töltésmennyiség esetében, a feszültség ...",
    a: "annál nagyobb.",
    w: [
      "független a munkától.",
      "annál kisebb.",
      "független a töltéstől."
    ],
    why: "U = frac(W, Q): fix Q mellett nagyobb W nagyobb feszültséget jelent."
  },
  {
    id: 11,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Feszültség",
    source: "vizsga",
    trap: false,
    q: "Minél nagyobb a töltésszám, fix munka mennyiség esetében, a feszültség ...",
    a: "annál kisebb.",
    w: [
      "annál nagyobb.",
      "független a munkától.",
      "független a töltéstől."
    ],
    why: "U = frac(W, Q): ha fix W mellett a nevezőben lévő Q nő, a feszültség csökken (fordítva: kisebb Q esetén nagyobb U)."
  },
  {
    id: 12,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Kondenzátor",
    source: "vizsga",
    trap: false,
    q: "A kondenzátorban tárolt töltések mennyisége (Q) hogyan függ a (C) és (U) értékektől?",
    a: "Egyenes arányban mindkettőtől.",
    w: [
      "Fordított arányban mindkettőtől.",
      "Fordított arányban (C) és egyenes arányban (U) értékektől.",
      "Fordított arányban (U) és egyenes arányban (Q) értékektől."
    ],
    why: "01. előadás 22. dia: Q = C · U, így Q mindkettővel egyenesen arányos."
  },
  {
    id: 13,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Kondenzátor",
    source: "vizsga",
    trap: true,
    q: "A kondenzátor kapacitása (C) hogyan függ a (Q) és (U) értékektől?",
    a: "Fordított arányban (U) és egyenes arányban (Q) értékektől.",
    w: [
      "Fordított arányban mindkettőtől.",
      "Egyenes arányban mindkettőtől.",
      "Fordított arányban (Q) és egyenes arányban (U) értékektől."
    ],
    why: "VIZSGACSAPDA (Minta ZH0): fizikailag C = ε·frac(A, d) független Q-tól és U-tól, de mivel nincs független opció, a Moodle kulcs a C = frac(Q, U) mechanikus leolvasását várja."
  },
  {
    id: 14,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Kondenzátor",
    source: "vizsga",
    trap: true,
    q: "A kondenzátor töltéstároló képessége egyenesen arányos ...",
    a: "a fegyverzetek felületével.",
    w: [
      "a fegyverzetek távolságával.",
      "a fegyverzetek távolságának négyzetével.",
      "a feszültség négyzetével."
    ],
    why: "01. előadás 21. dia: C = ε_{0}·ε_{r}·frac(A, d). Megjegyzés: a 2023-as elővizsgán az „abszolút dielektromos állandó” is szerepelt disztraktorként (az is arányos lenne), de a hivatalos kulcs a fegyverzetek felületét jelöli."
  },
  {
    id: 15,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Kondenzátor",
    source: "vizsga",
    trap: false,
    q: "A villamos térerősség nagysága a síkkondenzátorban ...",
    a: "a fegyverzetek távolságával fordítottan arányos.",
    w: [
      "a fegyverzetek távolságával négyzetesen arányos.",
      "a fegyverzetek felületével arányos.",
      "a feszültséggel fordítottan arányos."
    ],
    why: "01. előadás 22. dia: E = frac(U, d), így a távolsággal fordítottan arányos."
  },
  {
    id: 16,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Coulomb-törvény",
    source: "uj",
    trap: true,
    q: "Mi a két ponttöltés közötti Coulomb-erő helyes képlete?",
    a: "F = frac(1, 4·π·ε) · frac(Q_{1}·Q_{2}, r^2)",
    w: [
      "F = ε · frac(Q_{1}·Q_{2}, r^2)",
      "F = frac(1, 4·π·ε) · frac(Q_{1}·Q_{2}, r)",
      "F = 4·π·ε · frac(Q_{1}·Q_{2}, r^2)"
    ],
    why: "01. előadás 16. dia: vigyázat, a régi hallgatói jegyzetekben néha hibásan hiányzott az frac(1, 4·π) szorzó, és ε felülre került!"
  },
  {
    id: 17,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Kondenzátor",
    source: "uj",
    trap: false,
    q: "Hogyan függ a kondenzátor elektromos terében tárolt energia (W_{C}) a kondenzátor feszültségétől?",
    a: "Négyzetesen függ.",
    w: [
      "Lineárisan függ.",
      "Reciprokosan függ.",
      "Független tőle."
    ],
    why: "Képletgyűjtemény 1.8: W_{C} = frac(1, 2)·C·U^2."
  },
  {
    id: 18,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Sávszerkezet",
    source: "uj",
    trap: false,
    q: "Mi jellemzi a fémek (vezetők) sávdiagramját a félvezetőkhöz és szigetelőkhöz képest?",
    a: "A vegyérték- és a vezetési sáv átfed egymással.",
    w: [
      "Széles tiltott sáv választja el a vegyérték- és a vezetési sávot.",
      "Kizárólag lyukvezetés lehetséges benne szobahőmérsékleten.",
      "A Fermi-szint mélyen a tiltott sáv közepén van, átfedés nélkül."
    ],
    why: "01. előadás 23–25. dia: fémeknél átfed a vegyérték- és a vezetési sáv; félvezetőnél keskeny, szigetelőnél széles a tiltott sáv."
  },

  // ==========================================================================
  // 02. ALAPMENNYISÉGEK 2: ÁRAM, MÁGNESESSÉG, TELJESÍTMÉNY (topic: 2, cat: "t01_03")
  // ==========================================================================
  {
    id: 19,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Villamos áram",
    source: "vizsga",
    trap: false,
    q: "Adott töltésmennyiség esetén, az áramot növelve az átáramlási idő ...",
    a: "csökken.",
    w: [
      "növekszik.",
      "nem változik.",
      "négyzetesen növekszik."
    ],
    why: "I = frac(Q, t) => t = frac(Q, I): állandó töltésnél nagyobb áramhoz rövidebb idő kell."
  },
  {
    id: 20,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Mágneses tér",
    source: "vizsga",
    trap: false,
    q: "Áram járta vezetőnek ...",
    a: "elektromos és mágneses tere van.",
    w: [
      "csak elektromos tere van.",
      "csak mágneses tere van.",
      "nincsen se elektromos, se mágneses tere."
    ],
    why: "Minta ZH0: az áram járta vezető körül mindkét tér jelen van (feszültségkülönbség -> E, áram -> B/H)."
  },
  {
    id: 21,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Mágneses tér",
    source: "vizsga",
    trap: false,
    q: "A mágneses tér nagysága egy egyenes, áramjárta vezető körül ...",
    a: "a távolsággal fordítottan és az árammal egyenesen arányos.",
    w: [
      "a távolsággal és az árammal is egyenesen arányos.",
      "a távolsággal négyzetesen, az árammal fordítottan arányos.",
      "a távolságtól független, és csak a vezető hosszától függ."
    ],
    why: "02. előadás: H = frac(I, 2·π·r), tehát az árammal egyenesen arányos, a távolsággal fordítottan (távolodva csökken)."
  },
  {
    id: 22,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Permeabilitás",
    source: "vizsga",
    trap: false,
    q: "A relatív mágneses permeabilitás (μ_{r}) a mágneses anyag ...",
    a: "vákuumhoz képesti mágneses sűrítő képességét mutatja.",
    w: [
      "vízhez képesti mágneses sűrítő képességét mutatja.",
      "levegőhöz képesti elektromos szigetelőképességét mutatja.",
      "vashoz képesti mágneses sűrítő képességét mutatja."
    ],
    why: "02. előadás 7. dia, Minta ZH1 Q6: μ_{r} a vákuumhoz (μ_{0}) viszonyított relatív permeabilitás."
  },
  {
    id: 23,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Permeabilitás",
    source: "vizsga",
    trap: true,
    q: "A relatív mágneses permeabilitás a mágneses anyag esetében ...",
    a: "a mágneses térerősségtől függ.",
    w: [
      "időben szinuszosan oszcillál.",
      "minden anyagnál pontosan 1.",
      "kizárólag a vezető hosszától függ."
    ],
    why: "Ferromágneses anyagoknál a telítés és hiszterézis miatt μ_{r} függ a H mágneses térerősségtől (a hivatalos vizsgakulcs ezt várja, bár mértékegység nélküli is)."
  },
  {
    id: 24,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Fluxus",
    source: "vizsga",
    trap: false,
    q: "A mágneses fluxus (Φ) értéke ...",
    a: "az indukciótól és a keresztmetszettől lineárisan függ.",
    w: [
      "az indukciótól lineárisan, a keresztmetszettől reciprokosan függ.",
      "az indukciótól reciprokosan, a keresztmetszettől lineárisan függ.",
      "az indukciótól és a keresztmetszettől is reciprokosan függ."
    ],
    why: "02. előadás 11. dia: Φ = B · A, mind az indukcióval (B), mind a felülettel/keresztmetszettel (A) egyenesen arányos."
  },
  {
    id: 25,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Tekercsfluxus",
    source: "vizsga",
    trap: false,
    q: "A tekercsfluxus (Ψ) és a mágneses fluxus (Φ) közötti arányossági tényező a tekercs ...",
    a: "menetszáma.",
    w: [
      "keresztmetszete.",
      "hossza.",
      "ellenállása."
    ],
    why: "02. előadás: Ψ = N · Φ, tehát az arányossági tényező a menetszám (N)."
  },
  {
    id: 26,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Tekercsfluxus",
    source: "vizsga",
    trap: false,
    q: "A tekercsfluxus (Ψ) nagysága a tekercs ...",
    a: "áramával arányos.",
    w: [
      "áramától független.",
      "áramával négyzetesen arányos.",
      "áramával fordítottan arányos."
    ],
    why: "Minta ZH0: Ψ = L · I, az árammal lineárisan (egyenesen) arányos."
  },
  {
    id: 27,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Tekercsfluxus",
    source: "vizsga",
    trap: true,
    q: "A tekercsfluxus (Ψ) adott áram mellett a tekercs menetszámával (N) ...",
    a: "négyzetesen arányos.",
    w: [
      "négyzetesen fordítottan arányos.",
      "köbösen arányos.",
      "független tőle."
    ],
    why: "Mivel L = N^2 · μ · frac(A, l) és Ψ = L · I, fix áram mellett Ψ négyzetesen arányos N-nel."
  },
  {
    id: 28,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Tekercs",
    source: "vizsga",
    trap: false,
    q: "A tekercsfluxus (Ψ) mértéke ...",
    a: "a vasmag anyagától függ.",
    w: [
      "csak a külső hőmérséklettől függ.",
      "kizárólag a vezeték színkódjától függ.",
      "a vasmag anyagától teljesen független."
    ],
    why: "Ψ = N^2 · μ_{0} · μ_{r} · frac(A, l) · I, tehát a vasmag μ_{r} permeabilitásától erősen függ."
  },
  {
    id: 29,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Induktivitás",
    source: "vizsga",
    trap: false,
    q: "Az induktivitás (L) mértékegysége ...",
    a: "H (Henry).",
    w: [
      "Wb (Weber).",
      "C (Coulomb).",
      "T (Tesla)."
    ],
    why: "L mértékegysége Henry [H]. (Wb = fluxus, T = indukció, C = töltés.)"
  },
  {
    id: 30,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Indukció",
    source: "vizsga",
    trap: false,
    q: "Egy tekercsben indukált feszültség az áram ...",
    a: "változásának mértékével arányos.",
    w: [
      "pillanatnyi értékével arányos.",
      "változásának mértékével fordítottan arányos.",
      "négyzetével arányos."
    ],
    why: "02. előadás: U_{i} = L · frac(ΔI, Δt), tehát az áram időbeli változásának sebességével arányos."
  },
  {
    id: 31,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Tekercsenergia",
    source: "vizsga",
    trap: false,
    q: "A tekercs mágneses terében tárolt energia a tekercs menetszámától ...",
    a: "négyzetesen függ.",
    w: [
      "független.",
      "lineárisan függ.",
      "reciprokosan függ."
    ],
    why: "Mintavizsga Q3: W_{L} = frac(1, 2) L I^2, ahol L ∝ N^2, tehát W_{L} ∝ N^2."
  },
  {
    id: 32,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Tekercsenergia",
    source: "vizsga",
    trap: false,
    q: "A tekercs mágneses terében tárolt energia a tekercs áramától ...",
    a: "négyzetesen függ.",
    w: [
      "független.",
      "lineárisan függ.",
      "reciprokosan függ."
    ],
    why: "Minta ZH0 Q7: W_{L} = frac(1, 2) L I^2, az áramtól négyzetesen függ."
  },
  {
    id: 33,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Lorentz-erő",
    source: "vizsga",
    trap: false,
    q: "A Lorentz-erő nagysága két párhuzamos, áramjárta vezető között a vezetők ...",
    a: "távolságának növekedésével csökken.",
    w: [
      "távolságától független.",
      "közötti távolsággal egyenesen arányos.",
      "hosszától független."
    ],
    why: "F_{L} = μ · frac(I_{1}·I_{2}, 2·π·d) · l, tehát a d távolsággal fordítottan arányos."
  },
  {
    id: 34,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Lorentz-erő",
    source: "vizsga",
    trap: false,
    q: "Két ellentétes irányú áramjárta párhuzamos vezető közötti Lorentz-erő iránya ...",
    a: "taszító.",
    w: [
      "vonzó.",
      "a vezetők távolságától független.",
      "az áramtól független."
    ],
    why: "Ellentétes irányú áramok taszítják egymást, azonos irányú áramok vonzzák egymást."
  },
  {
    id: 35,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Teljesítmény",
    source: "vizsga",
    trap: false,
    q: "Az elektromos teljesítmény mértékegysége ...",
    a: "W.",
    w: [
      "V.",
      "A.",
      "Wb."
    ],
    why: "P = U · I, mértékegysége Watt [W]."
  },
  {
    id: 36,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Teljesítmény",
    source: "vizsga",
    trap: false,
    q: "Egy ellenálláson hővé alakuló teljesítmény az ellenállásra kapcsolt feszültség növelésével ...",
    a: "négyzetesen nő.",
    w: [
      "négyzetesen csökken.",
      "arányosan nő.",
      "arányosan csökken."
    ],
    why: "P = frac(U^2, R): a feszültség kétszeresére növelésével a hőteljesítmény négyszeresére nő."
  },
  {
    id: 37,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Mágnesesség",
    source: "uj",
    trap: false,
    q: "Milyen mágneses tulajdonságúak a szupravezetők és a réz/arany/víz, és mi jellemzi a relatív permeabilitásukat?",
    a: "Diamágnesesek, μ_{r} < 1",
    w: [
      "Ferromágnesesek, μ_{r} >> 1",
      "Paramágnesesek, μ_{r} > 1",
      "Mágnesesen semlegesek, μ_{r} = 0"
    ],
    why: "02. előadás 7–8. dia: szupravezetők, réz, arany, ezüst, víz diamágnesesek (μ_{r} < 1, enyhén gyengítik a mágneses teret)."
  },
  {
    id: 38,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Lenz-törvény",
    source: "uj",
    trap: false,
    q: "Mi a Lenz-törvény lényege tekercsben történő indukció esetén?",
    a: "Az indukált hatás az őt létrehozó változást gyengíti.",
    w: [
      "Mindig növeli a tekercsben folyó eredeti áramot.",
      "A mágneses tér a vasmagon kívül mindig nagyobb.",
      "Egyenáram esetén végtelen feszültséget indukál."
    ],
    why: "02. előadás 13–14. dia: az indukált hatás mindig akadályozza az őt kiváltó fluxusváltozást."
  },
  {
    id: 39,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Élettani hatás",
    source: "uj",
    trap: false,
    q: "Mi okozza elsődlegesen a halálos kimenetelt az áramütés AC4-es zónájában (50 Hz váltakozó áramnál)?",
    a: "Kamrafibrilláció és légzőizom-bénulás.",
    w: [
      "A bőr felületi égési sérülése.",
      "A test ellenállásának megnövekedése.",
      "Az 1 mA alatti áram miatti rángás."
    ],
    why: "02. előadás 17–18. dia (IEC 60479-1): az AC4 zónában (különösen AC4.3 >50% eséllyel) kamrafibrilláció (szívmegállás) lép fel; a veszély függ az áramtól, időtől és a testen belüli áramúttól."
  },

  // ==========================================================================
  // 03. ALAPMENNYISÉGEK 3: ELLENÁLLÁS, FORRÁSOK, LABOR 1 (topic: 3, cat: "t01_03")
  // ==========================================================================
  {
    id: 40,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Ellenállás",
    source: "vizsga",
    trap: false,
    q: "Egy vezető ellenállása ...",
    a: "anyagi tulajdonságoktól (pl. fajlagos ellenállás, keresztmetszet, hossz) függ.",
    w: [
      "az anyagi tulajdonságoktól (fajlagos ellenállás, méretek) teljesen független.",
      "ideális ohmos esetben kizárólag a vezetőn átfolyó áramerősségtől függ.",
      "ideális ohmos esetben kizárólag a vezetőre kapcsolt feszültségtől függ."
    ],
    why: "03. előadás: R = ρ · frac(l, A), tehát függ az anyagtól (ρ), hossztól (l) és keresztmetszettől (A)."
  },
  {
    id: 41,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Hőfüggés",
    source: "vizsga",
    trap: false,
    q: "Pozitív hőmérsékleti együttható (PTC) esetén a vezető ellenállása a hőmérséklet növekedésével ...",
    a: "lineárisan nő.",
    w: [
      "csökken.",
      "nem változik.",
      "négyzetesen csökken."
    ],
    why: "03. előadás: R_{T} = R_{0}(1 + α·ΔT), pozitív α esetén a hőmérséklet növekedésével nő."
  },
  {
    id: 42,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Áramforrások",
    source: "vizsga",
    trap: false,
    q: "A szárazelem ...",
    a: "csak kisüthető.",
    w: [
      "csak tölthető.",
      "tölthető és kisüthető.",
      "nem tölthető és nem kisüthető."
    ],
    why: "03. előadás 14. dia: a szárazelem primer (nem reverzibilis) elem, névleges feszültsége 1,5 V, csak kisüthető."
  },
  {
    id: 43,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Áramforrások",
    source: "vizsga",
    trap: false,
    q: "Az akkumulátor ...",
    a: "tölthető és kisüthető.",
    w: [
      "csak tölthető.",
      "csak kisüthető.",
      "nem tölthető és nem kisüthető."
    ],
    why: "03. előadás 15. dia: az akkumulátor szekunder (reverzibilis) elektrokémiai elem."
  },
  {
    id: 44,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Áramforrások",
    source: "vizsga",
    trap: false,
    q: "Az akkumulátorba töltött energia (egy töltés/kisütés ciklusban) ...",
    a: "csak részben nyerhető vissza.",
    w: [
      "teljes egészében visszanyerhető.",
      "többszörösen visszanyerhető.",
      "egyáltalán nem nyerhető vissza."
    ],
    why: "Belső ellenállás és kémiai/hőveszteségek miatt a hatásfok η < 100%."
  },
  {
    id: 45,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Áramforrások",
    source: "vizsga",
    trap: false,
    q: "Ideális feszültségforrás kapocsfeszültsége (kimenetén mérhető feszültség) ...",
    a: "egyenlő a forrásfeszültséggel.",
    w: [
      "terhelés függő.",
      "nagyobb, mint a forrásfeszültség.",
      "kisebb, mint a forrásfeszültség."
    ],
    why: "Ideális feszültséggenerátor belső ellenállása R_{b} = 0, így terheléstől függetlenül U_{k} = U_{0}."
  },
  {
    id: 46,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Áramforrások",
    source: "vizsga",
    trap: false,
    q: "Valós feszültséggenerátor kapocsfeszültségének maximuma ...",
    a: "az üresjárási feszültség.",
    w: [
      "végtelen.",
      "0 V.",
      "az üresjárási feszültség fele."
    ],
    why: "Terheléskor U_{k} = U_{0} - I·R_{b}, tehát akkor maximális (U_{0}), ha nincs terhelő áram (I = 0, üresjárás)."
  },
  {
    id: 47,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Áramforrások",
    source: "vizsga",
    trap: false,
    q: "Valós áramgenerátor kimeneti maximális árama ...",
    a: "a rövidzárási áram.",
    w: [
      "0 A.",
      "végtelen.",
      "az üresjárási feszültségtől függetlenül nulla."
    ],
    why: "Minden terhelés osztja az áramot a párhuzamos R_{b}-vel (I_{k} = I_{0}·frac(R_{b}, R_{t}+R_{b})); R_{t} = 0 rövidzárnál folyik ki a teljes I_{0} áram."
  },
  {
    id: 48,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Akkumulátorok",
    source: "uj",
    trap: false,
    q: "Melyik a legelterjedtebb Li-ion / Li-po akkumulátorcella névleges feszültsége?",
    a: "3,7 V",
    w: [
      "1,2 V",
      "1,5 V",
      "2,0 V"
    ],
    why: "03. előadás 15. dia: NiMH = 1,2 V; szárazelem = 1,5 V; ólom-savas akku = 2 V; Li-ion / Li-po = 3,7 V (és ennek a legnagyobb az energiasűrűsége)."
  },
  {
    id: 49,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Hatásfok",
    source: "uj",
    trap: true,
    q: "Hogyan definiáljuk helyesen egy villamos eszköz vagy energiaátalakító hatásfokát (η)?",
    a: "η = frac(P_{hasznos}, P_{befektetett}) = frac(P_{ki}, P_{be}) <= 1",
    w: [
      "η = frac(P_{be}, P_{ki}) = frac(P_{felvett}, P_{leadott}) >= 1",
      "η = P_{hasznos} · P_{befektetett}",
      "η = P_{befektetett} - P_{hasznos}"
    ],
    why: "03. előadás 20. dia: vigyázat, több régi hallgatói képletgyűjtemény hibásan fordítva írta! Valójában mindig Hasznos / Befektetett <= 1."
  },
  {
    id: 50,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Labor 1 (Műszerek)",
    source: "uj",
    trap: false,
    q: "Miért alkalmazunk kis ellenállások precíz méréséhez 4-vezetékes (Kelvin) mérést 2-vezetékes helyett?",
    a: "A feszültségmérő ágon nem folyik áram, így kiesik a kábelellenállás.",
    w: [
      "Négyszeresére növeli a mérendő ellenállás értékét.",
      "Megkerülhető vele a műszer belső 3 A-es biztosítéka.",
      "2-vezetékes módban csak váltakozó jel mérhető."
    ],
    why: "1. méréssegédlet 37–40. o.: a Sense vezetékeken elhanyagolható áram folyik, így nincs rajtuk mérési hibát okozó feszültségesés."
  },

  // ==========================================================================
  // 04. VILLAMOS HÁLÓZATOK ÉS SZINUSZOS JELEK (topic: 4, cat: "t04")
  // ==========================================================================
  {
    id: 51,
    topic: 4,
    cat: "t04",
    tag: "04 • Hálózatok",
    source: "vizsga",
    trap: false,
    q: "A Thevenin-tétel helyettesítő képe ...",
    a: "egy feszültségforrást és egy vele sorosan kapcsolt belső ellenállást tartalmaz.",
    w: [
      "egy feszültségforrást és egy vele párhuzamosan kapcsolt belső ellenállást tartalmaz.",
      "egy áramforrást és egy vele párhuzamosan kapcsolt belső ellenállást tartalmaz.",
      "egy áramforrást és egy vele sorosan kapcsolt belső ellenállást tartalmaz."
    ],
    why: "04. előadás 3. dia: Thevenin = U_{0} + soros R_{b} (akkor célszerű, ha R_{t} >> R_{b})."
  },
  {
    id: 52,
    topic: 4,
    cat: "t04",
    tag: "04 • Hálózatok",
    source: "vizsga",
    trap: false,
    q: "A Norton-helyettesítő kép ...",
    a: "egy áramforrást és egy vele párhuzamos belső ellenállást tartalmaz.",
    w: [
      "egy feszültségforrást és egy vele párhuzamos belső ellenállást tartalmaz.",
      "egy feszültségforrást és egy vele sorosan kapcsolt belső ellenállást tartalmaz.",
      "egy áramforrást és egy vele sorosan kapcsolt belső ellenállást tartalmaz."
    ],
    why: "04. előadás 3. dia: Norton = I_{0} + párhuzamos R_{b} (akkor célszerű, ha R_{t} << R_{b})."
  },
  {
    id: 53,
    topic: 4,
    cat: "t04",
    tag: "04 • Hálózatok",
    source: "vizsga",
    trap: false,
    q: "A Thevenin–Norton átalakítás során a belső ellenállás értéke ...",
    a: "nem változik.",
    w: [
      "feszültség függő.",
      "áram függő.",
      "teljesítmény függő."
    ],
    why: "04. előadás 4. dia: ugyanarra a valós generátorra vonatkoznak, így R_{b} mindkét helyettesítőképben azonos."
  },
  {
    id: 54,
    topic: 4,
    cat: "t04",
    tag: "04 • Hálózatok",
    source: "vizsga",
    trap: false,
    q: "A Thevenin–Norton átalakítás során az Ohm-törvényt alkalmazva a rövidzárási áram ...",
    a: "az üresjárási feszültség és a belső ellenállás hányadosa.",
    w: [
      "az üresjárási feszültség és a belső ellenállás szorzata.",
      "a kapocsfeszültség és a terhelőáram szorzata.",
      "a belső ellenállás és az üresjárási feszültség hányadosa."
    ],
    why: "04. előadás 4. dia: I_{rövidzárási} = frac(U_{0}, R_{b})."
  },
  {
    id: 55,
    topic: 4,
    cat: "t04",
    tag: "04 • Kirchhoff",
    source: "vizsga",
    trap: false,
    q: "Kirchhoff I-es törvénye ...",
    a: "a csomóponti törvény.",
    w: [
      "a huroktörvény.",
      "a QCU törvény.",
      "a csomópont potenciálját rögzíti minden elemre."
    ],
    why: "04. előadás 5. dia: Kirchhoff I = csomóponti törvény (a befolyó áramok összege egyenlő a kifolyó áramok összegével, ∑ I_{k} = 0)."
  },
  {
    id: 56,
    topic: 4,
    cat: "t04",
    tag: "04 • Kirchhoff",
    source: "vizsga",
    trap: false,
    q: "Kirchhoff II. törvénye szerint minden zárt hurokban ...",
    a: "a részfeszültségek összege 0.",
    w: [
      "a részáramok összege 0.",
      "a részteljesítmények összege végtelen.",
      "a rezisztanciák összege 0."
    ],
    why: "04. előadás 6. dia: huroktörvény szerint ∑ U_{k} = 0."
  },
  {
    id: 57,
    topic: 4,
    cat: "t04",
    tag: "04 • Eredő ellenállás",
    source: "vizsga",
    trap: false,
    q: "Sorba kapcsolt ellenállások eredője ...",
    a: "az egyes ellenállások értékének összege.",
    w: [
      "az egyes ellenállások értékének összegének reciproka.",
      "az egyes ellenállások vezetőképességének összegének reciproka.",
      "az egyes ellenállások vezetőképességének összege."
    ],
    why: "04. előadás: soros kapcsolásnál az eredő ellenállás az egyes ellenállások összege: R_{e} = R_{1} + R_{2} + ... (a vezetőképességek összegének reciproka a párhuzamos kapcsolás eredője!)."
  },
  {
    id: 58,
    topic: 4,
    cat: "t04",
    tag: "04 • Feszültségosztó",
    source: "vizsga",
    trap: false,
    q: "Két ellenállásos feszültségosztó esetén a leosztás mértékét ...",
    a: "a kimeneten lévő ellenállás és az eredő ellenállás aránya határozza meg.",
    w: [
      "kizárólag a két sorba kapcsolt ellenállás eredő összege határozza meg.",
      "kizárólag a feszültségosztóba befolyó bemeneti áram értéke határozza meg.",
      "a két ellenállás számtani különbsége és a tápfeszültség szorzata adja meg."
    ],
    why: "04. előadás 7. dia: U_{2} = U · frac(R_{2}, R_{1}+R_{2}) — „Az arány a lényeg!”"
  },
  {
    id: 59,
    topic: 4,
    cat: "t04",
    tag: "04 • Potenciométer",
    source: "vizsga",
    trap: false,
    q: "A potenciométer alkalmazása például:",
    a: "fokozatos szabályzás állítása.",
    w: [
      "kétállású kapcsoló alkalmazás.",
      "háromállású kapcsoló alkalmazás.",
      "multiméter helyett áramerősség mérése méréstechnikában."
    ],
    why: "04. előadás 10. dia: a potenciométer változtatható ellenállásos feszültségosztó fokozatos szabályozásra (pl. fényerő, hangerő)."
  },
  {
    id: 60,
    topic: 4,
    cat: "t04",
    tag: "04 • Csomóponti potenciálok",
    source: "vizsga",
    trap: false,
    q: "Csomóponti potenciálok módszerét alkalmazva az áramkör minden áramköri elemének ...",
    a: "árama, feszültsége és teljesítménye is meghatározható.",
    w: [
      "csak az árama meghatározható.",
      "csak a feszültsége meghatározható.",
      "árama és feszültsége meghatározható, de teljesítménye nem."
    ],
    why: "04. előadás 11. dia és Mintavizsga Q8: a potenciálokból megvan minden U, Ohm-törvénnyel minden I, így P = U·I is."
  },
  {
    id: 61,
    topic: 4,
    cat: "t04",
    tag: "04 • Szinuszos jelek",
    source: "vizsga",
    trap: false,
    q: "Egy megközelítőleg tiszta szinuszos jel például ...",
    a: "a hangvilla A hangja (440 Hz-en).",
    w: [
      "bármely függvénygenerátorból lehívott jelalak.",
      "a processzor négyszögjel alakú órajele.",
      "egy fúrógép hangjának felvett jelalakja."
    ],
    why: "Mintavizsga Q10: a tiszta szinuszjelnek nincs felharmonikusa (ilyen pl. a hangvilla 440 Hz-es tiszta hangja)."
  },
  {
    id: 62,
    topic: 4,
    cat: "t04",
    tag: "04 • Szinuszos jelek",
    source: "vizsga",
    trap: false,
    q: "Szinuszosan változó áram esetén mikor lesz az egy irányban elfolyó össztöltés összege zérus?",
    a: "Egy periódus alatt.",
    w: [
      "Egy félperiódus alatt.",
      "Egy negyedperiódus alatt.",
      "Soha nem lesz zérus."
    ],
    why: "04. előadás 15. dia szó szerint: „Egy irányban elfolyó össztöltés összege zéró egy periódusidő alatt.”"
  },
  {
    id: 63,
    topic: 4,
    cat: "t04",
    tag: "04 • Szinuszos jelek",
    source: "vizsga",
    trap: false,
    q: "Egy szinuszos jel periódusideje definíció szerint ...",
    a: "a két nem szomszédos nullátmenet közötti idő.",
    w: [
      "a két szomszédos nullátmenet közötti idő.",
      "a jel amplitúdójának reciproka.",
      "a jel effektív értékének reciproka."
    ],
    why: "A két szomszédos nullátmenet közötti idő csak félperiódus (T/2); a teljes periódus (T) két nem szomszédos (azonos irányú) nullátmenet közti idő, T = frac(1, f)."
  },
  {
    id: 64,
    topic: 4,
    cat: "t04",
    tag: "04 • Szinuszos jelek",
    source: "vizsga",
    trap: false,
    q: "Egy szinuszos jel félperiódus ideje ...",
    a: "a két szomszédos nullátmenet közötti idő.",
    w: [
      "a két nem szomszédos nullátmenet közötti idő.",
      "a két nem szomszédos pozitív csúcsérték közötti idő.",
      "a két nem szomszédos negatív csúcsérték közötti idő."
    ],
    why: "Minta ZH0 Q17: két szomszédos nullátmenet között pontosan egy félperiódus telik el."
  },
  {
    id: 65,
    topic: 4,
    cat: "t04",
    tag: "04 • Szinuszos jelek",
    source: "vizsga",
    trap: false,
    q: "Egy szinuszos jel frekvenciája ...",
    a: "a jel periódusidejének reciproka.",
    w: [
      "a jel körfrekvenciájának reciproka.",
      "a jel csúcstól csúcsig értékének reciproka.",
      "a jel amplitúdójának reciproka."
    ],
    why: "04. előadás 15. dia: f = frac(1, T)."
  },
  {
    id: 66,
    topic: 4,
    cat: "t04",
    tag: "04 • Effektív érték",
    source: "vizsga",
    trap: false,
    q: "Mit jelent a Root Mean Square kifejezés (RMS) váltakozó feszültség esetén?",
    a: "Négyzetes középérték.",
    w: [
      "Amplitúdó.",
      "Csúcstól-csúcsig érték.",
      "Egyenáramú számtani átlagérték."
    ],
    why: "Minta ZH0 Q20: RMS = négyzetes középérték = effektív érték (U_{eff} = frac(U_{max}, sqrt(2)))."
  },
  {
    id: 67,
    topic: 4,
    cat: "t04",
    tag: "04 • Effektív érték",
    source: "vizsga",
    trap: false,
    q: "Egy szinuszos jel csúcsértéke a jel effektív értékének ...",
    a: "gyök kettő szerese.",
    w: [
      "gyök kettede.",
      "gyök három szorosa.",
      "gyök harmada."
    ],
    why: "04. előadás 15. dia: U_{max} = sqrt(2) · U_{eff} (pl. 230 V eff -> 325,2 V csúcs)."
  },
  {
    id: 68,
    topic: 4,
    cat: "t04",
    tag: "04 • Impedancia",
    source: "vizsga",
    trap: false,
    q: "Mit jelöl az X_{L} egy váltakozó áramú körben?",
    a: "Induktív reaktancia.",
    w: [
      "Kapacitív reaktancia.",
      "Impedancia.",
      "Meddőteljesítmény."
    ],
    why: "X_{L} = ω · L az induktív reaktancia (Z az impedancia, X_{C} a kapacitív reaktancia)."
  },
  {
    id: 69,
    topic: 4,
    cat: "t04",
    tag: "04 • Impedancia",
    source: "vizsga",
    trap: false,
    q: "Mit jelöl az X_{C} egy váltakozó áramú körben?",
    a: "Kapacitív reaktancia.",
    w: [
      "Induktív reaktancia.",
      "Impedancia.",
      "Meddőteljesítmény."
    ],
    why: "X_{C} = frac(1, ω · C) a kapacitív reaktancia."
  },
  {
    id: 70,
    topic: 4,
    cat: "t04",
    tag: "04 • Impedancia",
    source: "vizsga",
    trap: false,
    q: "Mit jelöl a Z egy váltakozó áramú körben?",
    a: "Impedancia.",
    w: [
      "Induktív reaktancia.",
      "Kapacitív reaktancia.",
      "Meddőteljesítmény."
    ],
    why: "04. előadás 16–17. dia: Z = frac(u, i) a komplex impedancia."
  },
  {
    id: 71,
    topic: 4,
    cat: "t04",
    tag: "04 • Fázisviszonyok",
    source: "vizsga",
    trap: false,
    q: "Szinuszos gerjesztés esetén az ellenálláson átfolyó áram az ellenálláson levő feszültséghez képest ...",
    a: "fázisban van.",
    w: [
      "90 fokot késik.",
      "90 fokot siet.",
      "ellenfázisban van (180°)."
    ],
    why: "Ohmos ellenálláson nincs fáziseltolás (Δφ = 0°)."
  },
  {
    id: 72,
    topic: 4,
    cat: "t04",
    tag: "04 • Fázisviszonyok",
    source: "vizsga",
    trap: false,
    q: "Szinuszos gerjesztés esetén a kondenzátoron átfolyó áram a kondenzátoron levő feszültséghez képest ...",
    a: "90 fokot siet.",
    w: [
      "90 fokot késik.",
      "fázisban van.",
      "ellenfázisban van."
    ],
    why: "04. előadás 16–17. dia: i_{C} = j·ω·C·U_{C}, a j szorzó +90°-os fázissietést jelent."
  },
  {
    id: 73,
    topic: 4,
    cat: "t04",
    tag: "04 • Fázisviszonyok",
    source: "uj",
    trap: false,
    q: "Szinuszos gerjesztés esetén a tekercsen (induktivitáson) átfolyó áram a tekercsen levő feszültséghez képest ...",
    a: "90 fokot késik.",
    w: [
      "90 fokot siet.",
      "fázisban van.",
      "ellenfázisban van."
    ],
    why: "04. előadás 16–17. dia: u_{L} = j·ω·L·I_{L}, vagyis a feszültség 90°-ot siet, az áram 90°-ot késik."
  },
  {
    id: 74,
    topic: 4,
    cat: "t04",
    tag: "04 • AC Teljesítmény",
    source: "vizsga",
    trap: false,
    q: "Váltakozó áramú teljesítmények között mit jelöl a P?",
    a: "Hatásos teljesítmény.",
    w: [
      "Meddő teljesítmény.",
      "Látszólagos teljesítmény.",
      "Teljesítménytényező."
    ],
    why: "P = U·I·cos(φ) [W] hatásos teljesítmény; Q [var] meddő; S [VA] látszólagos; cos(φ) teljesítménytényező."
  },
  {
    id: 75,
    topic: 4,
    cat: "t04",
    tag: "04 • Háromfázis",
    source: "vizsga",
    trap: false,
    q: "Mekkora a szinuszjelek fáziseltolása egymáshoz képest a háromfázisú rendszerben?",
    a: "120 fok.",
    w: [
      "60 fok.",
      "30 fok.",
      "180 fok."
    ],
    why: "2024-es vizsga, előadás táblajegyzet: a három fázis szimmetrikusan frac(360°, 3) = 120°-kal van eltolva."
  },
  {
    id: 76,
    topic: 4,
    cat: "t04",
    tag: "04 • Háromfázis",
    source: "vizsga",
    trap: false,
    q: "Mit jelent a fázisfeszültség a háromfázisú rendszerben?",
    a: "Egy fázisvezető és a csillagpont között mért feszültség.",
    w: [
      "Két fázisvezető között mért feszültség.",
      "A transzformátor primer oldalán mért csúcsfeszültség.",
      "A védőföld és a transzformátor vasmagja közti feszültség."
    ],
    why: "Fázisfeszültség U_{f} = 230 V (fázis és nulla/csillagpont közt); két fázisvezető közt a vonali feszültség mérhető (U_{v} = sqrt(3)·U_{f} ≈ 400 V)."
  },
  {
    id: 77,
    topic: 4,
    cat: "t04",
    tag: "04 • Rezgőkör",
    source: "vizsga",
    trap: false,
    q: "Egy rezgőkör rezonancia frekvenciája a rezgőkör ...",
    a: "kapacitásától és induktivitásától függ.",
    w: [
      "kapacitásától és veszteségétől függ.",
      "kizárólag a veszteségétől függ.",
      "induktivitásától és ellenállásától függ."
    ],
    why: "04. előadás 18. dia (Thomson-képlet): f_{0} = frac(1, 2·π·sqrt(L·C))."
  },
  {
    id: 78,
    topic: 4,
    cat: "t04",
    tag: "04 • Transzformátor",
    source: "vizsga",
    trap: false,
    q: "Egy transzformátor feszültség áttételének aránya ...",
    a: "a menetszámokkal egyenesen arányos.",
    w: [
      "a menetszámokkal fordítottan arányos.",
      "a menetszámoktól független.",
      "a primer áram négyzetével arányos."
    ],
    why: "Képletgyűjtemény 7.1: frac(U_{primer}, U_{szekunder}) = frac(N_{primer}, N_{szekunder}) = frac(I_{szekunder}, I_{primer})."
  },
  {
    id: 79,
    topic: 4,
    cat: "t04",
    tag: "04 • Szűrők / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Soros R–L–C elemekből felépített frekvenciafüggő feszültségosztóban a kimeneti feszültséget az ellenálláson (U_{R}) vesszük le. Milyen szűrő karakterisztikát kapunk?",
    a: "Sáváteresztő szűrő",
    w: [
      "Sávzáró szűrő",
      "Aluláteresztő szűrő",
      "Felüláteresztő szűrő"
    ],
    why: "Minta ZH1 IMSC: f_{0}-nál X_{L} = X_{C} kiejti egymást, áram maximális => U_{R} = U_{be}; míg 0-n C szakadás, ∞-ben L szakadás => U_{R} = 0."
  },
  {
    id: 80,
    topic: 4,
    cat: "t04",
    tag: "04 • Szűrők / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Soros R–L–C elemekből felépített feszültségosztóban a kimenet a kondenzátor és a tekercs sorbakapcsolt feszültsége (U_{L} + U_{C}). Milyen átviteli karakterisztikát kapunk?",
    a: "Sávzáró szűrő",
    w: [
      "Sáváteresztő szűrő",
      "Aluláteresztő szűrő",
      "Frekvenciafüggetlen osztó"
    ],
    why: "Minta ZH0 IMSC: f_{0}-nál Z_{L} + Z_{C} = 0 => U_{L} + U_{C} = 0; míg DC-n és f -> ∞ esetén nem folyik áram => teljes bemeneti feszültség megjelenik."
  },

  // ==========================================================================
  // 05. TRANZIENS VISELKEDÉS ÉS VEZETÉKEK (topic: 5, cat: "t05")
  // ==========================================================================
  {
    id: 81,
    topic: 5,
    cat: "t05",
    tag: "05 • Négyszögjel",
    source: "vizsga",
    trap: false,
    q: "Az ideális négyszögjelnek ...",
    a: "... végtelen meredek a jelváltása.",
    w: [
      "... ideálisan ellapul a tranziense.",
      "... kellően lapos a tranziense.",
      "... végtelen ideig tart a jelváltása."
    ],
    why: "05. előadás 3. dia, 2024-es vizsga: az ideális négyszögjel végtelen sok páratlan harmonikusból áll, felfutása végtelen meredek (a valóságban nem megvalósítható)."
  },
  {
    id: 82,
    topic: 5,
    cat: "t05",
    tag: "05 • Négyszögjel",
    source: "vizsga",
    trap: false,
    q: "A CPU-k órajele ...",
    a: "... nem ideális négyszögjel.",
    w: [
      "... ideális négyszögjel.",
      "... ideális tranziensekkel rendelkezik.",
      "... tiszta háromszögjel."
    ],
    why: "Mintavizsga Q12: minden valós fizikai jelnek van véges fel- és lefutási ideje (tehát nem ideális, hanem valós négyszögjel)."
  },
  {
    id: 83,
    topic: 5,
    cat: "t05",
    tag: "05 • Négyszögjel",
    source: "vizsga",
    trap: false,
    q: "A lefutási idő definíció szerint a jel lefutó élénél a jel ...",
    a: "90 és 10 százaléka közötti idő.",
    w: [
      "66 és 33 százaléka közötti idő.",
      "100 és 50 százaléka közötti idő.",
      "50 és 0 százaléka közötti idő."
    ],
    why: "05. előadás 4. dia: mind a felfutási, mind a lefutási időt 10% és 90% között mérjük."
  },
  {
    id: 84,
    topic: 5,
    cat: "t05",
    tag: "05 • Tranziensek",
    source: "vizsga",
    trap: false,
    q: "Hirtelen feszültségváltozás esetén (tranziens) az ellenállás ...",
    a: "ellenállásként viselkedik.",
    w: [
      "szakadásként viselkedik.",
      "rövidzárként viselkedik.",
      "kondenzátorként viselkedik."
    ],
    why: "05. előadás 5. dia: u = R · i azonnal érvényes, nincs időbeli energiatárolási tehetetlensége."
  },
  {
    id: 85,
    topic: 5,
    cat: "t05",
    tag: "05 • Tranziensek",
    source: "vizsga",
    trap: true,
    q: "Hirtelen feszültségváltozás esetén (tranziens, t = 0+) a kondenzátor ...",
    a: "rövidzárként viselkedik.",
    w: [
      "szakadásként viselkedik.",
      "ellenállásként viselkedik.",
      "tekercsként viselkedik."
    ],
    why: "05. előadás 5. dia: i_{C} = C·frac(Δu_{C}, Δt). Gyors feszültségváltozáskor (és f -> ∞ frekvencián) a kondenzátor rövidzár! (Figyelem: egyes régi összefoglalók félrevezetően általános AC esetnek írták!)"
  },
  {
    id: 86,
    topic: 5,
    cat: "t05",
    tag: "05 • Tranziensek",
    source: "uj",
    trap: false,
    q: "Hirtelen feszültségváltozás esetén (tranziens, t = 0+) a tekercs (induktivitás) ...",
    a: "szakadásként viselkedik.",
    w: [
      "rövidzárként viselkedik.",
      "ellenállásként viselkedik.",
      "kondenzátorként viselkedik."
    ],
    why: "05. előadás 5. dia: u_{L} = L·frac(Δi_{L}, Δt). A tekercsben az áram nem tud ugrani, így hirtelen változáskor és f -> ∞ esetén szakadás."
  },
  {
    id: 87,
    topic: 5,
    cat: "t05",
    tag: "05 • DC állandósult",
    source: "vizsga",
    trap: false,
    q: "Időben állandó (pl. DC) gerjesztés esetén a kondenzátor ...",
    a: "szakadásként viselkedik.",
    w: [
      "ellenállásként viselkedik.",
      "rövidzárként viselkedik.",
      "tekercsként viselkedik."
    ],
    why: "05. előadás 5. dia: állandó feszültségnél Δu/Δt = 0 => i_{C} = 0 (szakadás)."
  },
  {
    id: 88,
    topic: 5,
    cat: "t05",
    tag: "05 • DC állandósult",
    source: "vizsga",
    trap: false,
    q: "Időben állandó (pl. DC) gerjesztés esetén a tekercs ...",
    a: "rövidzárként viselkedik.",
    w: [
      "szakadásként viselkedik.",
      "ellenállásként viselkedik.",
      "kondenzátorként viselkedik."
    ],
    why: "05. előadás 5. dia, Mintavizsga Q11: állandó áramnál Δi/Δt = 0 => u_{L} = 0 (ideális tekercs rövidzár)."
  },
  {
    id: 89,
    topic: 5,
    cat: "t05",
    tag: "05 • Időállandó",
    source: "vizsga",
    trap: false,
    q: "Egy R–C tag időállandójának mértékegysége ...",
    a: "s (másodperc).",
    w: [
      "V (Volt).",
      "T (Tesla).",
      "W (Watt)."
    ],
    why: "05. előadás 6. dia: τ = R · C [Ω · F = s]."
  },
  {
    id: 90,
    topic: 5,
    cat: "t05",
    tag: "05 • Időállandó",
    source: "vizsga",
    trap: false,
    q: "Egy R–C tag időállandója ...",
    a: "az ellenállástól és a kondenzátortól is egyenes arányban függ.",
    w: [
      "az ellenállástól egyenes, a kondenzátortól fordított arányban függ.",
      "az ellenállástól fordított, a kondenzátortól egyenes arányban függ.",
      "az ellenállástól és a kondenzátortól is fordított arányban függ."
    ],
    why: "τ = R · C, mindkettővel lineárisan (egyenesen) arányos. (Vigyázat: RL tagnál τ = frac(L, R)!)"
  },
  {
    id: 91,
    topic: 5,
    cat: "t05",
    tag: "05 • Szűrők",
    source: "vizsga",
    trap: false,
    q: "Egy RC aluláteresztő szűrő törésponti frekvenciája ...",
    a: "az ellenállás és a kapacitás szorzatától függ.",
    w: [
      "a kapacitásától és veszteségétől függ.",
      "az induktivitásától és veszteségétől függ.",
      "az ellenállás és a kapacitás arányától függ."
    ],
    why: "05. előadás 8–9. dia, 2024-es vizsga: f_{c} = frac(1, 2·π·R·C)."
  },
  {
    id: 92,
    topic: 5,
    cat: "t05",
    tag: "05 • Vezetékek",
    source: "vizsga",
    trap: false,
    q: "A rézvezeték, mint váltakozó jelek átviteli módszere ...",
    a: "nem ideális átviteli közeg: van szűrőhatása, és nem lehet végtelen meredekségű jelalakokat vele átvinni.",
    w: [
      "ideális átviteli közeg: végtelen sávszélességű, és bármilyen jelalak torzítás nélkül átvihető rajta.",
      "van ugyan szűrőhatása, de a végtelen meredekségű négyszögjelek is veszteség nélkül átvihetők rajta.",
      "egyáltalán nincs szűrőhatása, ezért a frekvencia növelésével sem csillapítja a felharmonikusokat."
    ],
    why: "05. előadás 11. dia, 2024-es vizsga: az elosztott L' és C' miatt aluláteresztő szűrőként viselkedik."
  },
  {
    id: 93,
    topic: 5,
    cat: "t05",
    tag: "05 • RC Lépésválasz (Labor 3)",
    source: "uj",
    trap: false,
    q: "Ugrásjel hatására egy soros RC tag kondenzátorának feszültsége mennyi idő alatt éri el a végső feszültségváltozás 63,2%-át?",
    a: "1·τ = R · C időállandó alatt.",
    w: [
      "5·τ = 5 · R · C idő alatt.",
      "0,5·τ idő alatt.",
      "2·π·R·C idő alatt."
    ],
    why: "05. előadás 7. dia és 3. mérés: 1τ -> 63,2%; 2τ -> 86,5%; 3τ -> 95%; 5τ -> 99,3%."
  },
  {
    id: 94,
    topic: 5,
    cat: "t05",
    tag: "05 • Decibel & -3 dB",
    source: "uj",
    trap: false,
    q: "Mit jelent a -3 dB-es vágási (törésponti) frekvencia feszültség és teljesítmény szempontjából?",
    a: "A kimeneti feszültség ~70,7%-ra, a teljesítmény 50%-ra csökken.",
    w: [
      "A feszültség 50%-ra, a teljesítmény 25%-ra csökken.",
      "A feszültség és a teljesítmény is 63,2%-ra csökken.",
      "A feszültség 10%-ra, a teljesítmény 1%-ra csökken."
    ],
    why: "05. előadás 8–9. dia: 10·log_{10}(0,5) ≈ -3 dB teljesítményben, ami feszültségben frac(1, sqrt(2)) ≈ 0,707."
  },
  {
    id: 95,
    topic: 5,
    cat: "t05",
    tag: "05 • Ethernet kábelek",
    source: "uj",
    trap: false,
    q: "Melyik sodort érpáras UTP szabvány képes a teljes 100 méteres kábelhosszon átvinni a 10GBASE-T sebességet?",
    a: "Cat 6A (500 MHz sávszélesség)",
    w: [
      "Cat 6 (250 MHz sávszélesség)",
      "Cat 5e (100 MHz sávszélesség)",
      "Cat 3 (16 MHz sávszélesség)"
    ],
    why: "05. előadás 12–15. dia: Cat 6 = 250 MHz (10G max 55 m), Cat 6A = 500 MHz (teljes 100 m); az UTP kábel hullámimpedanciája jellemzően 100 Ω."
  },
  {
    id: 181,
    topic: 5,
    cat: "t05",
    tag: "05 • AWG & Skin-hatás",
    source: "uj",
    trap: false,
    q: "Mit jelöl a nagyobb AWG szám a rézvezetékeknél, és mit okoz a skin-hatás nagy frekvencián?",
    a: "Vékonyabb vezetéket, az áram pedig a felületére szorul.",
    w: [
      "Vastagabb vezetéket, az áram pedig a felületére szorul.",
      "Vékonyabb vezetéket, az áram pedig a közepébe húzódik.",
      "Vastagabb vezetéket, és megszűnik a vezeték ellenállása."
    ],
    why: "05. előadás 12–15. dia: nagyobb AWG = vékonyabb huzal; a skin-hatás nagy frekvencián a vezető külső felületére szorítja az áramot."
  },

  // ==========================================================================
  // 06 & 08. AKTÍV ALKATRÉSZEK 1–2: FÉLVEZETŐK, DIÓDÁK, BJT, FET (topic: 6, 8, cat: "t06_08")
  // ==========================================================================
  {
    id: 96,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Félvezetők",
    source: "vizsga",
    trap: false,
    q: "Mit nevezünk „p” típusú félvezetőnek?",
    a: "Melyben a lyukak vannak túlsúlyban.",
    w: [
      "Melyben az elektronok vannak túlsúlyban.",
      "Teljesen tiszta, adalékolatlan szilíciumot.",
      "Kizárólag nyitóirányban működő fémet."
    ],
    why: "06. előadás 10. dia: a p-típusú félvezetőben III. csoportú akceptor adalékkal lyuktöbblet keletkezik."
  },
  {
    id: 97,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Félvezetők",
    source: "vizsga",
    trap: false,
    q: "Hány vegyérték elektronja van a p-típusú adalékoknak (pl. galliumnak, bórnak)?",
    a: "3",
    w: [
      "5",
      "4",
      "2"
    ],
    why: "06. előadás 6., 10. dia: az akceptorok a periódusos rendszer III. főcsoportjába tartoznak (B, Al, Ga, In -> 3 vegyérték-e-)."
  },
  {
    id: 98,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Félvezetők / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Melyek a jellemző akceptor adalékok félvezetőknél?",
    a: "B, Ga",
    w: [
      "B, P",
      "As, Sb",
      "In, Bi"
    ],
    why: "2023-as elővizsga IMSC: B és Ga is III. csoportú akceptor (P, As, Sb, Bi = V. csoportú donorok!)."
  },
  {
    id: 99,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Dióda",
    source: "vizsga",
    trap: false,
    q: "Hogyan nevezzük, amikor a dióda anódja a katódhoz képest pozitívabb?",
    a: "Nyitóirányú előfeszítés.",
    w: [
      "Kikapcsolt állapot.",
      "Záróirányú előfeszítés.",
      "Potenciálgát növekedése."
    ],
    why: "06. előadás 12. dia: anód (+) pozitívabb katódnál (-) -> nyitóirányú előfeszítés (potenciálgát csökken)."
  },
  {
    id: 100,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Dióda",
    source: "vizsga",
    trap: false,
    q: "Hogyan nevezzük, amikor a dióda katódja az anódhoz képest pozitívabb?",
    a: "Záróirányú előfeszítés.",
    w: [
      "Nyitóirányú előfeszítés.",
      "Kikapcsolt állapot.",
      "Potenciálgát eltűnése."
    ],
    why: "06. előadás 13. dia, 2023-as elővizsga: katód pozitívabb anódnál -> záróirányú előfeszítés."
  },
  {
    id: 101,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Dióda",
    source: "vizsga",
    trap: false,
    q: "Mekkora a szilícium (Si) dióda jellemző nyitófeszültsége?",
    a: "0,7 V",
    w: [
      "4 V",
      "2 V",
      "0,1 V"
    ],
    why: "06. előadás 14. dia: Si ≈ 0,7 V (Ge ≈ 0,2 V, Schottky ≈ 0,3 V, LED ≈ 2–3 V)."
  },
  {
    id: 102,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Speciális diódák",
    source: "vizsga",
    trap: false,
    q: "Melyik diódát használjuk elsősorban feszültségstabilizálásra?",
    a: "Zener-dióda.",
    w: [
      "Fotodióda.",
      "LED.",
      "Alagút-dióda."
    ],
    why: "06. előadás 16. dia: a Zener-dióda záróirányú letörési feszültségét használják feszültségstabilizálásra és referenciának."
  },
  {
    id: 103,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Speciális diódák",
    source: "vizsga",
    trap: true,
    q: "Az alábbiak közül melyik diódánál lehet a záróirányt is effektíven használni?",
    a: "Zener-dióda.",
    w: [
      "LED.",
      "Fotodióda.",
      "Schottky-dióda."
    ],
    why: "VIZSGACSAPDA (2024-es vizsga): bár a 06. ea 21. dián a fotodióda is záróirányban működik, a hivatalos Moodle kulcs itt egyértelműen a Zener-diódát várja el!"
  },
  {
    id: 104,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Speciális diódák",
    source: "vizsga",
    trap: false,
    q: "Hogyan épül fel a Schottky-dióda?",
    a: "Fém és félvezető között létesített átmenetből.",
    w: [
      "Két erősen adalékolt szilícium réteg között.",
      "Gallium-arzenid p-n átmenetből.",
      "Germánium p-n-p szerkezetből."
    ],
    why: "06. előadás 15. dia: fém–félvezető átmenet (alacsony nyitófeszültség 0,2–0,4 V, gyors kapcsolás)."
  },
  {
    id: 105,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Speciális diódák",
    source: "vizsga",
    trap: false,
    q: "Melyik dióda működése alapul a foton emissziós hatáson?",
    a: "LED.",
    w: [
      "Fotodióda.",
      "Alagút-dióda.",
      "Schottky-dióda."
    ],
    why: "06. előadás 20. dia, Mintavizsga Q14: LED = fénykibocsátó dióda (fotonemisszió)."
  },
  {
    id: 106,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Speciális diódák",
    source: "vizsga",
    trap: false,
    q: "Melyik dióda működése alapul a belső fényelektromos hatáson?",
    a: "Fotodióda.",
    w: [
      "LED.",
      "Schottky-dióda.",
      "Alagút-dióda."
    ],
    why: "06. előadás 21. dia: a fotodióda fény hatására keletkező töltéshordozókkal (belső fényelektromos hatás) vezet."
  },
  {
    id: 107,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Speciális diódák",
    source: "vizsga",
    trap: false,
    q: "Milyen modellt ad a fotodióda, ha külső feszültség nélkül használjuk?",
    a: "Napelem.",
    w: [
      "Kapcsolóüzemű fojtótekercs.",
      "Ideális rövidzár.",
      "Lézerdióda."
    ],
    why: "06. előadás 21–22. dia: külső táp nélkül fotovoltaikus üzemmódban feszültséget generál (napelem / fényelem)."
  },
  {
    id: 108,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Speciális diódák",
    source: "uj",
    trap: false,
    q: "Hogyan változik egy kapacitásdióda (varikap) kapacitása, ha növeljük rajta a záróirányú feszültséget?",
    a: "A kiürített réteg szélesedik, ezért a kapacitása csökken.",
    w: [
      "A kiürített réteg keskenyedik, ezért a kapacitása nő.",
      "A kapacitás állandó marad, csak a nyitófeszültség nő.",
      "Rövidzárként kezd viselkedni."
    ],
    why: "06. előadás: nagyobb zárófeszültség = nagyobb fegyverzettávolság (d) => C = ε·frac(A, d) csökken."
  },
  {
    id: 109,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Speciális diódák",
    source: "uj",
    trap: false,
    q: "Melyik speciális dióda rendelkezik nyitóirányban negatív dinamikus ellenállású szakasszal?",
    a: "Alagút-dióda.",
    w: [
      "Zener-dióda.",
      "Szupresszor-dióda.",
      "Schottky-dióda."
    ],
    why: "06. előadás: az Esaki- (alagút-) dióda különleges nyitókarakterisztikájában van negatív meredekségű szakasz (több 10 GHz-es oszcillátorok); a szupresszor impulzusos túlfeszültség-védelemre szolgál."
  },
  {
    id: 110,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Bipoláris tranzisztor",
    source: "vizsga",
    trap: false,
    q: "Hány félvezető rétegből áll a bipoláris tranzisztor?",
    a: "3",
    w: [
      "1",
      "2",
      "4"
    ],
    why: "08. előadás 4. dia: NPN vagy PNP (3 réteg)."
  },
  {
    id: 111,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Bipoláris tranzisztor",
    source: "vizsga",
    trap: false,
    q: "Hogyan nevezzük a bipoláris tranzisztor közrefogott, belső rétegét?",
    a: "Bázis.",
    w: [
      "Kollektor.",
      "Emitter.",
      "Gate."
    ],
    why: "08. előadás 3–4. dia: középen a keskeny Bázis (B) helyezkedik el."
  },
  {
    id: 112,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Bipoláris tranzisztor",
    source: "vizsga",
    trap: false,
    q: "A munkapont jelentése bipoláris tranzisztor kimeneti karakterisztikája alapján:",
    a: "a működési U_{CE} és az I_{C} és I_{B} meghatározása.",
    w: [
      "a működési U_{CB} és az I_{E} és I_{B} meghatározása.",
      "a működési U_{BC} és az I_{B} és I_{C} meghatározása.",
      "a működési U_{BE} és az I_{B} és I_{C} meghatározása."
    ],
    why: "08. előadás 6–7. dia, Mintavizsga Q16: kimeneti karakterisztika = I_{C}(U_{CE}) görbesereg I_{B} paraméterrel."
  },
  {
    id: 113,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Darlington",
    source: "vizsga",
    trap: true,
    q: "Mekkora lehet jellemzően egy Darlington-kapcsolás áramerősítési tényezője nagyságrendileg?",
    a: "1000..10000",
    w: [
      "10",
      "100",
      "1..5"
    ],
    why: "FIGYELEM: A régi vizsgabankban a 1000..10000 a hivatalos kulcs, míg az újabb 08. előadás 9. diáján már 100 000 – 250 000 szerepel (β = β_{1}·β_{2}). Vizsgán válaszd a legnagyobb nagyságrendű opciót!"
  },
  {
    id: 114,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Optocsatoló",
    source: "vizsga",
    trap: true,
    q: "Az optokapcsoló ...",
    a: "optikai transzformátorként viselkedik.",
    w: [
      "galvanikusan közösíti az áramkör különálló részeit.",
      "a relét semmilyen szempontból sem helyettesítheti.",
      "közvetlen fémes kontaktust hoz létre."
    ],
    why: "VIZSGACSAPDA (Mintavizsga Q18): a hivatalos kulcs „optikai transzformátorként viselkedik”, de ha megjelenik a „vezetés szempontból leválasztja az áramkör különálló részeit” opció, az a 08. előadás 10. diája szerint (galvanikus leválasztás, nincs fémes kapcsolat) tartalmilag szintén igaz!"
  },
  {
    id: 115,
    topic: 8,
    cat: "t06_08",
    tag: "08 • FET",
    source: "vizsga",
    trap: false,
    q: "A FET-ekre (különösen a MOSFET-re) jellemző:",
    a: "Inkább kapcsolóüzemben használjuk.",
    w: [
      "Inkább nagy teljesítményű áramerősítésre alkalmazzuk.",
      "Bemeneti ellenállása közel nulla.",
      "Egyáltalán nem használjuk kapcsolóüzemben."
    ],
    why: "08. előadás 18. dia, 2023-as elővizsga: „MOSFET: zömében kapcsolóüzemben használják.”"
  },
  {
    id: 116,
    topic: 8,
    cat: "t06_08",
    tag: "08 • FET",
    source: "vizsga",
    trap: false,
    q: "A térvezérlésű tranzisztorra (FET) jellemző:",
    a: "Unipoláris eszköz, közel végtelen bemeneti ellenállással.",
    w: [
      "Bemeneti ellenállása pontosan nulla.",
      "Erősen aszimmetrikus, bázisárammal vezérelt eszköz.",
      "Bemeneti vezérlésénél jelentős teljesítményt igényel."
    ],
    why: "08. előadás 16–17. dia, 2024-es vizsga: feszültségvezérelt, unipoláris (csak egyféle töltéshordozó vezet), kvázi szimmetrikus, elhanyagolható vezérlési teljesítmény."
  },
  {
    id: 117,
    topic: 8,
    cat: "t06_08",
    tag: "08 • FET",
    source: "vizsga",
    trap: false,
    q: "Az n-csatornás és p-csatornás FET-ben milyen töltéshordozók hozzák létre a vezetést?",
    a: "n-csatornásban elektronok, p-csatornásban lyukak vezetnek.",
    w: [
      "Mindkettőben egyformán elektronok és lyukak is vezetnek.",
      "n-csatornásban lyukak, p-csatornásban elektronok vezetnek.",
      "Csak a gate-en befolyó bázisáram ionjai."
    ],
    why: "08. előadás 16. dia: unipoláris eszköz, típusonként egyféle töltéshordozóval."
  },
  {
    id: 118,
    topic: 8,
    cat: "t06_08",
    tag: "08 • BJT vs FET",
    source: "vizsga",
    trap: false,
    q: "Melyik állítás igaz a bipoláris tranzisztor (BJT) és a FET alapvető működésére?",
    a: "A BJT áramvezérelt és bipoláris, a FET feszültségvezérelt és unipoláris.",
    w: [
      "A BJT feszültségvezérelt és unipoláris, a FET áramvezérelt.",
      "Mindkettőnél a bemeneti ellenállás pontosan nulla.",
      "A BJT kvázi szimmetrikus, a FET erősen aszimmetrikus."
    ],
    why: "08. előadás 3–4., 16. dia: BJT áramvezérelt + bipoláris (elektron és lyuk) + aszimmetrikus; FET feszültségvezérelt + unipoláris + közel szimmetrikus."
  },
  {
    id: 119,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Digitális kapuk",
    source: "vizsga",
    trap: false,
    q: "Melyik tranzisztortípust szeretik alkalmazni a digitális logikai kapukhoz inkább?",
    a: "FET",
    w: [
      "BJT",
      "Egyiket sem.",
      "Mindkettőt."
    ],
    why: "08. előadás 19. dia, 2023-as elővizsga: kis statikus fogyasztása és könnyű integrálhatósága miatt a FET (CMOS) az uralkodó."
  },
  {
    id: 120,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Logikai szintek",
    source: "vizsga",
    trap: false,
    q: "A bipoláris tranzisztor bemeneti logikai szintek TTL (5 V) U_{t} tápfeszültség esetén:",
    a: "U_{low} = 0 V | U_{high} = 2,4 V",
    w: [
      "U_{low} = 0 V | U_{high} = U_{t}",
      "U_{low} = 1 V | U_{high} = 2,4 V",
      "U_{low} = 2 V | U_{high} = 4 V"
    ],
    why: "08. előadás 24. dia, 2024-es vizsga: a bemenet 0–0,8 V-ig 0, 2,4–5 V-ig 1 (közötte tiltott)."
  },
  {
    id: 121,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Logikai szintek",
    source: "vizsga",
    trap: true,
    q: "A CMOS kimeneti logikai szintek U_{t} tápfeszültség esetén:",
    a: "U_{low} = 0 V | U_{high} = U_{t}",
    w: [
      "U_{low} = 0,8 V | U_{high} = 2 V",
      "U_{low} = 25% U_{t} | U_{high} = 70% U_{t}",
      "U_{low} = 25% U_{t} | U_{high} = U_{t}"
    ],
    why: "08. előadás 25. dia, Mintavizsga Q17: kimeneten ~0 V és ~U_{t} (a 25% / 70% a BEMENETI küszöbszintek!)."
  },
  {
    id: 122,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Labor 2 (LED)",
    source: "uj",
    trap: false,
    q: "Hogyan védhető meg a LED a tönkremeneteltől és mitől függ a fényerőssége?",
    a: "Soros ellenállással védhető meg, a fénye áramfüggő.",
    w: [
      "Párhuzamos rövidzárral védhető, a fénye független.",
      "Záróirányú 230 V-ra kötve működik biztonságosan.",
      "Csak a környezeti hőmérséklettől függ a fényáram."
    ],
    why: "06. előadás és 2. mérés 48. o.: LED zárófeszültség-tűrése csak ~5–6 V, nyitóirányban soros áramkorlátozó ellenállás kell, fényereje az átfolyó árammal arányos."
  },
  {
    id: 123,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Labor 2 (Határfrekvencia)",
    source: "uj",
    trap: false,
    q: "Hogyan definiáljuk egy BJT erősítő alsó és felső határfrekvenciáját?",
    a: "Ahol az erősítés a maximum 70%-ára esik vissza.",
    w: [
      "Ahol a feszültségerősítés pontosan nullára csökken.",
      "Ahol a feszültségerősítés a sávközép kétszeresére nő.",
      "Ahol a kimeneti jel eléri a teljes tápfeszültséget."
    ],
    why: "08. előadás és 2. mérés: határfrekvencián -3 dB-re, azaz a sávközépi maximum frac(sqrt(2), 2) ≈ 70,7%-ára esik a feszültségerősítés."
  },

  // ==========================================================================
  // 09. MŰVELETI ERŐSÍTŐ (topic: 9, cat: "t09")
  // ==========================================================================
  {
    id: 124,
    topic: 9,
    cat: "t09",
    tag: "09 • Műveleti erősítő",
    source: "vizsga",
    trap: false,
    q: "Egy klasszikus (ideális) műveleti erősítő kapui a következők:",
    a: "U_{be}+, U_{be}-, U_{ki}, U_{t}+, U_{t}-",
    w: [
      "U_{be}, U_{ki}, U_{t}",
      "U_{be}+, U_{be}-, U_{ki}+, U_{ki}-, U_{t}",
      "U_{be}+, U_{be}-, U_{ki}+, U_{ki}-, U_{t}+, U_{t}-"
    ],
    why: "09. előadás 3. dia, Mintavizsga Q20: két bemenet (+ és -), egy kimenet, és szimmetrikus tápok (+U_{t}, -U_{t})."
  },
  {
    id: 125,
    topic: 9,
    cat: "t09",
    tag: "09 • Műveleti erősítő",
    source: "vizsga",
    trap: false,
    q: "Visszacsatolt műveleti erősítő esetében az erősítés értéke:",
    a: "A visszacsatoló hálózat paramétereitől függ.",
    w: [
      "A visszacsatoló hálózat paramétereitől nem függ.",
      "Kizárólag a tápfeszültségtől függ.",
      "Csak a műveleti erősítő belső paramétereitől függ."
    ],
    why: "09. előadás 4. dia: negatív visszacsatolással A_{U} ≈ frac(1, β), tehát a külső visszacsatoló ellenállások határozzák meg."
  },
  {
    id: 126,
    topic: 9,
    cat: "t09",
    tag: "09 • Komparátor",
    source: "vizsga",
    trap: false,
    q: "Műveleti erősítővel készítünk komparátort, milyen kimeneti eset lehetséges?",
    a: "U_{be}+ < U_{be}- -> U_{ki} = -U_{t}",
    w: [
      "U_{be}+ > U_{be}- -> U_{ki} = -U_{t}",
      "U_{be}+ < U_{be}- -> U_{ki} = +U_{t}",
      "Mindig U_{ki} = 0 V"
    ],
    why: "09. előadás 15. dia: nyílthurkú komparátornál, ha az invertáló (-) bemenet a nagyobb, a kimenet -U_{t}-re szaturál; ha a (+) nagyobb, +U_{t}-re."
  },
  {
    id: 127,
    topic: 9,
    cat: "t09",
    tag: "09 • Alapkapcsolások",
    source: "vizsga",
    trap: false,
    q: "Neminvertáló alapkapcsolás esetében: R_{v} (visszacsatoló) = 200 kΩ, R_{1} = 5 kΩ. Mekkora az erősítés (A)?",
    a: "41",
    w: [
      "40",
      "6",
      "0,025"
    ],
    why: "09. előadás 6. dia, 2024-es vizsga: A = 1 + frac(R_{v}, R_{1}) = 1 + frac(200, 5) = 41."
  },
  {
    id: 128,
    topic: 9,
    cat: "t09",
    tag: "09 • Oszcillátor",
    source: "vizsga",
    trap: false,
    q: "RC oszcillátort készítünk műveleti erősítővel és R valamint C alkatrészekből. Mivel arányos a periódusidő?",
    a: "Az RC szorzatával.",
    w: [
      "U_{t}-vel (tápfeszültséggel).",
      "U_{ki}-vel (kimeneti feszültséggel).",
      "Kizárólag a kondenzátor értékével."
    ],
    why: "09. előadás 20. dia, Mintavizsga Q19: T ~ R · C (az időállandóval arányos)."
  },
  {
    id: 129,
    topic: 9,
    cat: "t09",
    tag: "09 • Oszcillátor / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Az alábbiak közül mi az RC oszcillátor legfontosabb tervezési célparamétere?",
    a: "időállandó",
    w: [
      "R értéke önmagában",
      "C értéke önmagában",
      "tápfeszültség"
    ],
    why: "2023-as elővizsga IMSC: a periódusidőt és frekvenciát a τ = R · C időállandó szabja meg."
  },
  {
    id: 130,
    topic: 9,
    cat: "t09",
    tag: "09 • Alapkapcsolások",
    source: "uj",
    trap: false,
    q: "Mi az invertáló műveleti erősítős alapkapcsolás feszültségerősítésének képlete?",
    a: "A_{u} = -frac(R_{v}, R_{1})",
    w: [
      "A_{u} = 1 + frac(R_{v}, R_{1})",
      "A_{u} = -frac(R_{1}, R_{v})",
      "A_{u} = frac(R_{v}, R_{1}) - 1"
    ],
    why: "09. előadás és 2. mérés: invertálónál A = -frac(R_{v}, R_{1}) (a negatív előjel 180°-os fázisfordítást jelent)."
  },
  {
    id: 131,
    topic: 9,
    cat: "t09",
    tag: "09 • Negatív visszacsatolás",
    source: "uj",
    trap: false,
    q: "Mire törekszik az ideális műveleti erősítő negatív visszacsatolás esetén?",
    a: "A két bemenet közti feszültségkülönbség lenullázására.",
    w: [
      "A kimenet állandó tápfeszültségre ültetésére.",
      "A bemeneti áram maximális értékre növelésére.",
      "A nyílthurkú erősítés nullára csökkentésére."
    ],
    why: "09. előadás 4–10. dia: negatív visszacsatolásnál a kimenet úgy szabályoz, hogy U_{be}+ = U_{be}- teljesüljön (virtuális rövidzár)."
  },
  {
    id: 182,
    topic: 9,
    cat: "t09",
    tag: "09 • Schmitt-trigger",
    source: "uj",
    trap: false,
    q: "Milyen visszacsatolást alkalmaz a Schmitt-trigger, és mi a fő előnye?",
    a: "Pozitív visszacsatolást, ami hiszterézises zavarszűrést ad.",
    w: [
      "Negatív visszacsatolást, ami lineáris erősítést biztosít.",
      "Pozitív visszacsatolást, ami 180°-os fázisfordítást végez.",
      "Visszacsatolás nélküli fokozatot, ami DC-t csatol le."
    ],
    why: "09. előadás 18–19. dia: a Schmitt-trigger pozitív visszacsatolású komparátor, amely a hiszterézise miatt kiváló zavarszűrő."
  },

  // ==========================================================================
  // 10. DIGITÁLIS ELEKTRONIKA ALAPJAI (topic: 10, cat: "t10")
  // ==========================================================================
  {
    id: 132,
    topic: 10,
    cat: "t10",
    tag: "10 • Digitális jelek",
    source: "vizsga",
    trap: false,
    q: "Elektronikában digitális jeleken ...",
    a: "két állapotú rendszert értünk.",
    w: [
      "egyállapotú rendszert értünk.",
      "kizárólag ideális négyszögjeleket értünk.",
      "négy állapotú rendszert értünk."
    ],
    why: "10. előadás 4. dia, Mintavizsga Q22: „0” vagy „1” (van jel vagy nincs jel)."
  },
  {
    id: 133,
    topic: 10,
    cat: "t10",
    tag: "10 • Diódás kapuk",
    source: "vizsga",
    trap: false,
    q: "Két dióda és egy ellenállás segítségével felépíthető ...",
    a: "az ÉS kapu és a VAGY kapu.",
    w: [
      "bármelyik logikai kapu.",
      "a VAGY kapu és az inverter.",
      "a VAGY kapu és a NAND kapu."
    ],
    why: "10. előadás 8–32. dia, Mintavizsga Q23: diódás-ellenállásos logikával csak ÉS és VAGY építhető; az invertáláshoz (NEM/NAND/NOR) tranzisztor szükséges."
  },
  {
    id: 134,
    topic: 10,
    cat: "t10",
    tag: "10 • XOR kapu",
    source: "vizsga",
    trap: false,
    q: "Egy két bemenetű XOR kapu kimenete akkor igaz, ha a bemenetei közül ...",
    a: "különbözők.",
    w: [
      "legalább az egyik hamis.",
      "mindkettő igaz.",
      "legalább az egyik igaz."
    ],
    why: "10. előadás 48. dia: XOR (kizáró VAGY) = 1, ha A != B."
  },
  {
    id: 135,
    topic: 10,
    cat: "t10",
    tag: "10 • CMOS kapuk",
    source: "vizsga",
    trap: false,
    q: "Kizárólag CMOS tranzisztorok segítségével felépíthető ...",
    a: "bármelyik logikai kapu.",
    w: [
      "kizárólag az ÉS kapu és a VAGY kapu.",
      "kizárólag a NAND és a XOR kapu.",
      "kizárólag az inverter."
    ],
    why: "10. előadás 50–63. dia, 2024-es vizsga: CMOS-ból inverter, NAND, NOR, AND, OR, XOR és flip-flop is építhető (ellenállás nélkül)."
  },
  {
    id: 136,
    topic: 10,
    cat: "t10",
    tag: "10 • SRAM cella",
    source: "vizsga",
    trap: false,
    q: "Melyik állítás igaz a statikus RAM (SRAM) cellára? (A: A bipoláris tranzisztoros változata statikus logikai állapot esetén is mindig fogyaszt. B: A CMOS változata statikus logikai állapot esetén nem fogyaszt.)",
    a: "Mindkét állítás igaz.",
    w: [
      "Csak az A állítás igaz.",
      "Csak a B állítás igaz.",
      "Pont fordítva igaz: a CMOS mindig fogyaszt, a bipoláris nem."
    ],
    why: "10. előadás 64–66. dia, 2023-as elővizsga: bipoláris SRAM-ban az egyik tranzisztor mindig vezet, míg a CMOS SRAM-ban statikusan nincs DC áramút."
  },
  {
    id: 137,
    topic: 10,
    cat: "t10",
    tag: "10 • CMOS bemeneti szintek",
    source: "uj",
    trap: false,
    q: "Mik a CMOS bemeneti logikai feszültségszintek U_{t} tápfeszültség esetén?",
    a: "U_{low} <= 25% U_{t} | U_{high} >= 70% U_{t}",
    w: [
      "U_{low} = 0 V | U_{high} = U_{t}",
      "U_{low} <= 0,4 V | U_{high} >= 4,5 V",
      "U_{low} <= 50% U_{t} | U_{high} >= 90% U_{t}"
    ],
    why: "08. előadás 25. dia: 0–0,25 U_{t} a logikai 0, 0,7(0,75) U_{t}–U_{t} a logikai 1; a 0 V / U_{t} a CMOS KIMENETI szintje."
  },
  {
    id: 138,
    topic: 10,
    cat: "t10",
    tag: "10 • NÉV & De Morgan",
    source: "uj",
    trap: false,
    q: "Mi a De Morgan-azonosság eredménye a NAND (overline(A·B)) és a NOR (overline(A+B)) műveletekre?",
    a: "overline(A·B) = overline(A) + overline(B) és overline(A+B) = overline(A) · overline(B)",
    w: [
      "overline(A·B) = overline(A) · overline(B) és overline(A+B) = overline(A) + overline(B)",
      "overline(A·B) = A + B és overline(A+B) = A · B",
      "overline(A·B) = A ⊕ B"
    ],
    why: "10. előadás 7. dia: negálásnál az ÉS és a VAGY felcserélődik; bármely kombinációs hálózat felépíthető NÉV (NEM-ÉS-VAGY) rendszerrel."
  },
  {
    id: 139,
    topic: 10,
    cat: "t10",
    tag: "10 • CMOS szerkezet",
    source: "uj",
    trap: false,
    q: "Hogyan épül fel a 4 tranzisztoros CMOS NAND kapu?",
    a: "Felül 2 párhuzamos PMOS, alul 2 soros NMOS.",
    w: [
      "Felül 2 soros PMOS, alul 2 párhuzamos NMOS.",
      "Felül 2 párhuzamos NMOS, alul 2 soros PMOS.",
      "2 dióda és 2 lehúzó ellenállás."
    ],
    why: "10. előadás 57–60. dia: CMOS NAND = párhuzamos PMOS (+U_{t} felé) + soros NMOS (GND felé); CMOS NOR = soros PMOS + párhuzamos NMOS."
  },
  {
    id: 140,
    topic: 10,
    cat: "t10",
    tag: "10 • Technológia (Csíkszélesség)",
    source: "uj",
    trap: false,
    q: "Mit jelöl napjainkban a „csíkszélesség” a modern FinFET processzoroknál?",
    a: "A 3D-s pikkelyek szélességét.",
    w: [
      "A NYÁK sávszélességét.",
      "A BGA golyóátmérőt.",
      "A szilícium vastagságot."
    ],
    why: "10. előadás 69–70. dia: 1994-ig a gate-hosszt jelentette, napjainkban a 3D-s FinFET „pikkelyeinek” (fin) szélességét, a jövőben nm helyett Angstrom (Å) lesz a jelölés."
  },

  // ==========================================================================
  // 11. ELEKTRONIKAI KONSTRUKCIÓ (topic: 11, cat: "t11") — TELJES 45 DIÁS KÉSZLET
  // ==========================================================================
  {
    id: 141,
    topic: 11,
    cat: "t11",
    tag: "11 • IP Védelem",
    source: "vizsga",
    trap: false,
    q: "Melyik IP szabvány szerint tervezett eszköz a legjobb a vízvédelem szempontjából?",
    a: "IP 67.",
    w: [
      "IP 66.",
      "IP 32.",
      "IP 44."
    ],
    why: "11. előadás 19. dia, Mintavizsga Q24: a 2. számjegy a vízvédelem (7 = időszakos vízbe merítés > 6 erős vízsugár > 4 fröccsenő > 2 csepegő)."
  },
  {
    id: 142,
    topic: 11,
    cat: "t11",
    tag: "11 • EMC",
    source: "vizsga",
    trap: true,
    q: "Mit jelent az EMC fogalmi körében az összeférhetőségi tartomány?",
    a: "A zavarkibocsátási határ és a zavartűrési határ közötti tartomány.",
    w: [
      "A zavarkibocsátási szint és a zavartűrési szint közötti tartomány.",
      "A zavarkibocsátási határ feletti tartomány.",
      "A zavarkibocsátási határ alatti tartomány."
    ],
    why: "11. előadás 15. dia, Mintavizsga Q25: vigyázz a csapdára — HATÁR (nem „szint”) közötti tartomány!"
  },
  {
    id: 143,
    topic: 11,
    cat: "t11",
    tag: "11 • Megbízhatóság",
    source: "vizsga",
    trap: false,
    q: "A Weibull eloszlású hibaráta függvény:",
    a: "kád alakú.",
    w: [
      "exponenciális alakú.",
      "harang alakú.",
      "négyzetes alakú."
    ],
    why: "11. előadás 44. dia, 2023-as elővizsga: korai hibák (csökken) -> normál üzem (stagnál) -> elhasználódás (nő) = kádgörbe."
  },
  {
    id: 144,
    topic: 11,
    cat: "t11",
    tag: "11 • Redundancia",
    source: "vizsga",
    trap: false,
    q: "A sorosan, redundanciamentesen rendszerezett rendszer megbízhatósági jellemzői:",
    a: "Ha egy elem leáll, az összes többi elem is leáll.",
    w: [
      "Ha egy elem leáll, akkor a tartalékot be kell kapcsolni.",
      "Ha egy elem leáll, azonnal átveszi a helyét egy másik.",
      "Az elemek nem fogyasztanak folyamatosan."
    ],
    why: "11. előadás 31. dia, 2023-as elővizsga: soros, redundanciamentes felépítésben egy elem meghibásodása az egész rendszer leállásához vezet."
  },
  {
    id: 145,
    topic: 11,
    cat: "t11",
    tag: "11 • Redundancia",
    source: "vizsga",
    trap: false,
    q: "A melegtartalékolt párhuzamos rendszer megbízhatósági jellemzői:",
    a: "Ha egy elem leáll, azonnal átveszi a helyét egy másik.",
    w: [
      "Ha egy elem leáll, az összes többi elem is leáll.",
      "Ha egy elem leáll, a tartalékot be kell kapcsolni (időt vesz igénybe).",
      "Az elemek nem fogyasztanak folyamatosan."
    ],
    why: "11. előadás 31. dia, 2024-es vizsga: a melegtartalék aktív/fogyaszt, így nincs bekapcsolási késleltetés; a nem fogyasztó a hidegtartalék."
  },
  {
    id: 146,
    topic: 11,
    cat: "t11",
    tag: "11 • Áramkörtervezés",
    source: "vizsga",
    trap: false,
    q: "Mi az általános munkafolyamata az áramkörtervezésnek (balról jobbra haladva)?",
    a: "sematikus terv – szimuláció – layout – szimuláció – gyártófile generálás",
    w: [
      "gyártófile generálás – szimuláció – layout – szimuláció – sematikus terv",
      "sematikus terv – layout – gyártófile generálás – szimuláció",
      "szimuláció – sematikus terv – layout – gyártófile generálás"
    ],
    why: "11. előadás 10. dia, 2024-es vizsga: CAE (sematikus + szim.) -> CAD (layout + szim.) -> CAM (gyártófileok)."
  },
  {
    id: 147,
    topic: 11,
    cat: "t11",
    tag: "11 • Fejlesztési fázisok",
    source: "uj",
    trap: false,
    q: "A készülékfejlesztés fázisai közül melyik bír a legnagyobb szereparánnyal (kb. 50%-kal) a termék végső sikerességében?",
    a: "A műszaki specifikáció meghatározása.",
    w: [
      "A prototípus kifejlesztése.",
      "A gyártástechnológia kidolgozása.",
      "A sorozatgyártás minőségellenőrzése."
    ],
    why: "11. előadás 3. dia: specifikáció 50%, prototípus 30%, gyártástechnológia 10%, próbagyártás 10%, gyártás ~1%."
  },
  {
    id: 148,
    topic: 11,
    cat: "t11",
    tag: "11 • CE jelölés",
    source: "uj",
    trap: false,
    q: "Mit tanúsít egy elektronikai terméken feltüntetett CE jelölés (Conformité Européenne)?",
    a: "Megfelel az európai előírásoknak és szabadon forgalmazható.",
    w: [
      "Kizárólag Kínában történő exportra készült eszköz.",
      "Teljesíti a katonai (Mil-HDBK) előírásokat.",
      "A termék III. érintésvédelmi osztályú."
    ],
    why: "11. előadás 8. dia: Conformité Européenne (EGT szabad forgalmazhatóság, nem China Export)."
  },
  {
    id: 149,
    topic: 11,
    cat: "t11",
    tag: "11 • EDA / Netlista",
    source: "uj",
    trap: false,
    q: "Az áramkörtervezési munkafolyamat során milyen állomány köti össze a terv különböző szintjeit (a sematikus tervet és a layoutot)?",
    a: "A netlista file.",
    w: [
      "A Bill of Materials (BOM) táblázat.",
      "A gyártási SPC jegyzőkönyv.",
      "Az FMEA elemzési mátrix."
    ],
    why: "11. előadás 10–11. dia: a szinteket a netlista file köti össze (kétirányú kapcsolat: előre/hátra annotáció)."
  },
  {
    id: 150,
    topic: 11,
    cat: "t11",
    tag: "11 • CAD & Keepout",
    source: "uj",
    trap: false,
    q: "A PCB layout tervezés (CAD) során mi határozza meg elsődlegesen a nyomtatott áramkör külső alakzatát és a kizáró (keepout) területeket?",
    a: "A készülékház gépészeti kialakítása.",
    w: [
      "A netlista file alkatrészlistája.",
      "Az autorouter grid-rácsának osztásköze.",
      "A sematikus ábrában használt szimbólumkönyvtár."
    ],
    why: "11. előadás 12. dia: „Gépészeti alapok: nyák alakzat, kizáró területek (keepout) meghatározása a készülékházból.”"
  },
  {
    id: 151,
    topic: 11,
    cat: "t11",
    tag: "11 • Termikus tervezés",
    source: "uj",
    trap: false,
    q: "Melyik tartozik a termikus tervezés hardveres eszközei közé?",
    a: "Termikus interface, hűtőborda, ventilátor és heat pipe.",
    w: [
      "Termikus végeselemes szimuláció és autorouter.",
      "Netlista file és keepout zónák kijelölése.",
      "In-Circuit Test (ICT) és automatikus röntgenes vizsgálat (AXI)."
    ],
    why: "11. előadás 14. dia: szoftver eszköz a termikus szimuláció; hardver eszközök a termikus interface, hűtőbordák, ventilátorok, heat pipe."
  },
  {
    id: 152,
    topic: 11,
    cat: "t11",
    tag: "11 • Ergonómia",
    source: "uj",
    trap: false,
    q: "Az ergonómiai tervezési elvek szerint hova célszerű elhelyezni az előlap legfontosabb indikátorát és a hálózati főkapcsolót?",
    a: "Az indikátort a bal felső sarokba, a főkapcsolót valamelyik szélre.",
    w: [
      "Az indikátort középre, a főkapcsolót a hátlapra.",
      "Az indikátort a jobb alsó sarokba, a kapcsolót középre.",
      "Mindkettőt a készülék aljára, egymás mellé."
    ],
    why: "11. előadás 16. dia: hálózati főkapcsoló az előlap valamelyik szélén, legfontosabb indikátor a bal felső sarokban."
  },
  {
    id: 153,
    topic: 11,
    cat: "t11",
    tag: "11 • Üzembiztonság",
    source: "uj",
    trap: false,
    q: "Üzembiztonsági szempontból ki viseli a felelősséget a készülék rendeltetésszerű vagy meghibásodott állapotában bekövetkező kárért?",
    a: "A tervező és a gyártó.",
    w: [
      "Kizárólag a végfelhasználó.",
      "Csak a forgalmazó kereskedő, a CE jelölés kiadása után.",
      "Kizárólag az alapanyag-beszállító."
    ],
    why: "11. előadás 17. dia: sem rendeltetésszerű, sem meghibásodott állapotban nem okozhat veszélyt; felelős a tervező és a gyártó."
  },
  {
    id: 154,
    topic: 11,
    cat: "t11",
    tag: "11 • Érintésvédelem",
    source: "uj",
    trap: false,
    q: "Mi jellemzi a II. érintésvédelmi osztályú készülékeket (pl. telefontöltő, hajszárító)?",
    a: "Szigetelő burkolat védi a fémrészeket, jele a dupla négyzet.",
    w: [
      "A megérinthető fémrészeket zöld-sárga éren földelik.",
      "Csak 24–50 V_{eff} törpefeszültséggel működtethető.",
      "Nincs szigetelése, csak védőföld kapoccsal bír."
    ],
    why: "11. előadás 18. dia: I. osztály = védőföld (zöld-sárga); II. osztály = szigetelő burkolat (dupla négyzet); III. osztály = 24–50 V_{eff} AC (rombuszban III)."
  },
  {
    id: 155,
    topic: 11,
    cat: "t11",
    tag: "11 • IP Védelem",
    source: "uj",
    trap: false,
    q: "Mi a különbség az IP5x és az IP6x védettségi fokozat között a por elleni védelemben?",
    a: "Az IP5x porlerakódás ellen védett, az IP6x teljesen porálló.",
    w: [
      "Az IP5x ujjak ellen, az IP6x szerszámok ellen véd.",
      "Az IP5x vízbe merítés, az IP6x gőzsugár ellen véd.",
      "Mindkettő pormentes, csak a ház anyaga tér el."
    ],
    why: "11. előadás 19. dia: 5 = porlerakódás ellen védett (kevés por bejuthat, de nem zavar); 6 = por behatolása ellen teljesen védett."
  },
  {
    id: 156,
    topic: 11,
    cat: "t11",
    tag: "11 • Szabványos konstrukció",
    source: "uj",
    trap: false,
    q: "Mi a helyes növekvő strukturális sorrend az IEC TC 48 szabvány szerinti modulrendszerű készülékfelépítésben?",
    a: "szerelőlemez – subrack – rack – doboz vagy szekrény",
    w: [
      "rack – subrack – szerelőlemez – doboz vagy szekrény",
      "doboz – szerelőlemez – rack – subrack",
      "subrack – szerelőlemez – szekrény – rack"
    ],
    why: "11. előadás 29. dia: szerelőlemez -> subrack -> rack -> doboz / szekrény (hátránya a szabványosnak: kötött kéz, túltervezettség, nagy tételben drága)."
  },
  {
    id: 157,
    topic: 11,
    cat: "t11",
    tag: "11 • DFM",
    source: "uj",
    trap: false,
    q: "Melyik állítás felel meg a gyárthatóságra tervezés (DFM) irányelveinek?",
    a: "Kevés szerelési sík és önmegvezető elemek használata.",
    w: [
      "Sok egyedi szerszámfej és kézi finomállítás.",
      "Mély, szűk furatok és rejtett rögzítések.",
      "Az alkatrészek és kézi műveletek növelése."
    ],
    why: "11. előadás 30. dia: DFM = kevesebb alkatrész, kevés sík (Z-axis) / szerelési irány, önpozicionáló elemek, nincs utólagos állítás."
  },
  {
    id: 158,
    topic: 11,
    cat: "t11",
    tag: "11 • Minőség (6 sigma)",
    source: "uj",
    trap: false,
    q: "Mekkora maximális selejtarány elérése a „6 sigma” minőségbiztosítási célkitűzés?",
    a: "Egymillió termékből 3,4 hibás.",
    w: [
      "Százezerből 6 hibás.",
      "Egymillióból 340 hibás.",
      "Tízezerből 1 hibás."
    ],
    why: "11. előadás 33. dia: 6 sigma = legfeljebb 3,4 hiba / 10^6 termék."
  },
  {
    id: 183,
    topic: 11,
    cat: "t11",
    tag: "11 • Folyamatszabályozás (SPC)",
    source: "uj",
    trap: false,
    q: "Mit jelent az SPC kifejezés a modern elektronikai tömeggyártásban?",
    a: "Statisztikai folyamatszabályozást mérések alapján.",
    w: [
      "Automatikus röntgenes ellenőrzést rejtett hibákra.",
      "Ólommentes forraszpaszta felvitelt fém stencillel.",
      "Alkatrész-katalogizálási rendszert a raktárkészlethez."
    ],
    why: "11. előadás 34. dia: SPC = Statistical Process Control (folyamat-minősítés mérések alapján)."
  },
  {
    id: 159,
    topic: 11,
    cat: "t11",
    tag: "11 • Hideg vs Melegtartalék",
    source: "uj",
    trap: false,
    q: "Melyik jellemző igaz kifejezetten a hidegtartalékolt (nem pedig a melegtartalékolt) megbízhatósági rendszerre?",
    a: "Álló helyzetben nem fogyaszt, átkapcsolása időigényes.",
    w: [
      "Folyamatosan fogyaszt energiát és öregszik.",
      "Nincs szükség hibafelismerőre az aktiváláshoz.",
      "Egy elem hibájánál a teljes rendszer leáll."
    ],
    why: "11. előadás 31. dia: hidegtartalék nincs bekapcsolva, nem fogyaszt és nem hibásodik tartalékban, de átkapcsolása időigényes és kapcsolóelem kell hozzá."
  },
  {
    id: 160,
    topic: 11,
    cat: "t11",
    tag: "11 • Exponenciális hibaráta",
    source: "uj",
    trap: false,
    q: "Mit jelent az exponenciális meghibásodási eloszlás „örökifjú tulajdonsága” (pl. ellenállás, IC esetén)?",
    a: "A λ(t) hibaráta az időben állandó, vagyis az alkatrész a működés során nem öregszik.",
    w: [
      "A hibaráta az időben monoton nő a mechanikai kopás miatt (mint az izzólámpánál).",
      "A hibaráta görbe kád alakú.",
      "Az alkatrész élettartama végtelen."
    ],
    why: "11. előadás 42–44. dia: Normál/Gauss = λ nő (izzólámpa, relé, kapcsoló); Exponenciális = λ állandó (ellenállás, IC); Weibull = kádgörbe."
  },
  {
    id: 161,
    topic: 11,
    cat: "t11",
    tag: "11 • Meghibásodások",
    source: "uj",
    trap: false,
    q: "Mi a különbség a „whisker” és a „dendrit” jellegű elektronikai meghibásodás között?",
    a: "A whisker fémes egykristály, a dendrit elektrokémiai kiválás.",
    w: [
      "A whisker ESD hőhatás, a dendrit mechanikai törés.",
      "A dendrit oxidáció, a whisker a NYÁK repedése.",
      "Mindkettő kizárólag nyitott szakadást okoz."
    ],
    why: "11. előadás 45. dia: mindkét jelenség fémes áthidalást (zárlatot) okozhat hosszú távon: a whisker fémekből kinövő tűszerű egykristály, a dendrit elektródok közt elektrokémiai úton kiváló fém."
  },

  // ==========================================================================
  // 12. ELEKTRONIKAI SZERELÉSTECHNOLÓGIA (topic: 12, cat: "t12")
  // ==========================================================================
  {
    id: 162,
    topic: 12,
    cat: "t12",
    tag: "12 • Felületszerelés",
    source: "vizsga",
    trap: false,
    q: "A felületszerelési (SMT) technológia fő előnye:",
    a: "nagyobb alkatrészsűrűség adott felületen.",
    w: [
      "kisebb alkatrészsűrűség nagyobb felületen.",
      "nagyobb méretű alkatrészek, amelyek több kivezetést tartalmaznak.",
      "kisebb méretű alkatrészek, kevesebb kivezetéssel."
    ],
    why: "12. előadás 24. dia, Mintavizsga Q27: kisebb alkatrészméret, nagyobb integráltság, könnyű automatizálhatóság."
  },
  {
    id: 163,
    topic: 12,
    cat: "t12",
    tag: "12 • Interconnect",
    source: "vizsga",
    trap: false,
    q: "Mit jelent a chipeknél a „second level interconnect”?",
    a: "A chip tartó és a nyák hordozó közötti összeköttetést.",
    w: [
      "A chip tartó és a szilícium chip közötti összeköttetést.",
      "A szilícium chipen belüli fémezési rétegek összeköttetését.",
      "A két nyomtatott áramköri kártya közötti rack-kábelezést."
    ],
    why: "12. előadás 20. dia, 2023-as elővizsga: 1. szint = chip és chiptartó között; 2. szint = chiptartó és szerelőlemez (NYÁK) között."
  },
  {
    id: 164,
    topic: 12,
    cat: "t12",
    tag: "12 • BGA tokozás",
    source: "vizsga",
    trap: true,
    q: "Általánosságban hány kivezetése lehet nagyságrendileg egy BGA tokozású alkatrésznek? (Legfeljebb)",
    a: "100..200",
    w: [
      "1..5",
      "10..20",
      "1000..2000"
    ],
    why: "Figyelem: több hallgatói kártyában hibásan 1000..2000 szerepelt! A 12. ea 21. dián BGA = 16–256 kivezetés (az 1000..2000 az LGA-ra igaz!), és a Mintavizsga, valamint a 2023/2024 vizsga kulcsa is 100..200!"
  },
  {
    id: 165,
    topic: 12,
    cat: "t12",
    tag: "12 • Forrasztás",
    source: "vizsga",
    trap: false,
    q: "Körülbelül mekkora a csúcshőmérséklete egy jellemző ólommentes forrasztásnak?",
    a: "250 °C",
    w: [
      "180 °C",
      "210 °C",
      "220 °C"
    ],
    why: "12. előadás 36. dia, 2024-es vizsga: a SAC ólommentes forrasz olvadáspontja ~217–221 °C, a reflow kemence csúcshőmérséklete 230–255 °C (~250 °C)."
  },
  {
    id: 166,
    topic: 12,
    cat: "t12",
    tag: "12 • Értéksorok / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Egy 5%-os tűrésű alkatrész (pl. ellenállás) értéksora hány elemet tartalmaz egy dekádon belül?",
    a: "24",
    w: [
      "6",
      "12",
      "48"
    ],
    why: "12. előadás 8. dia, 2023-as elővizsga IMSC: E6 (±20%), E12 (±10%), E24 (±5%), E48 (±2%), E96 (±1%), E192 (±0,5%)."
  },
  {
    id: 167,
    topic: 12,
    cat: "t12",
    tag: "12 • Tokozások",
    source: "uj",
    trap: false,
    q: "Melyik területi (area array) IC tokozás képes akár 16–2000 kivezetést fogadni rugós foglalatban (pl. CPU-knál)?",
    a: "LGA (Land Grid Array).",
    w: [
      "BGA (Ball Grid Array).",
      "SOIC.",
      "TO-220."
    ],
    why: "12. előadás 21. dia: LGA = 16–2000 kivezetés (~0,8 mm raszter); BGA = 16–256 kivezetés."
  },
  {
    id: 168,
    topic: 12,
    cat: "t12",
    tag: "12 • SMD Kódok",
    source: "uj",
    trap: false,
    q: "Mekkora ellenállásértéket jelöl az SMD ellenállásra nyomtatott „102”, illetve „4R7” kód?",
    a: "1 kΩ és 4,7 Ω.",
    w: [
      "102 Ω és 47 Ω.",
      "10 kΩ és 4,7 kΩ.",
      "100 Ω és 470 Ω."
    ],
    why: "12. előadás 12., 18. dia: az első két jegy az érték, az utolsó a 10 hatványa (10·10^2 = 1000 Ω); az R a tizedesvesszőt jelöli (4R7 = 4,7 Ω)."
  },
  {
    id: 169,
    topic: 12,
    cat: "t12",
    tag: "12 • Hullámforrasztás",
    source: "uj",
    trap: false,
    q: "Mi a szerepe a kettős hullámnak (chip hullám + λ hullám) THT hullámforrasztás során?",
    a: "Az első a jó nedvesítést adja, a második eltávolítja a zárlatokat.",
    w: [
      "Mindkét hullám az SMD paszta felvitelét végzi kemencében.",
      "Az első csak hűtésre szolgál, a második röntgenes vizsgálatot végez.",
      "Az első tisztítja a panelt, a második kivágja a furatokat."
    ],
    why: "12. előadás 29–35. dia: THT hullámforrasztásnál a turbulens chip hullám biztosítja a jó nedvesítést, a lamináris λ hullám eltávolítja a zárlatokat."
  },
  {
    id: 184,
    topic: 12,
    cat: "t12",
    tag: "12 • SMD beültetés",
    source: "uj",
    trap: false,
    q: "Miben jeleskedik a „collect&place” (chip-shooter) SMD beültetőgép a „pick&place”-hez képest?",
    a: "Nagy sebességgel helyez be sok apró passzív alkatrészt.",
    w: [
      "Lassabban pozicionál nagy BGA tokozású IC-ket.",
      "Kizárólag furatszerelt csatlakozókat ültet be.",
      "Csak az ólommentes paszta felvitelét végzi."
    ],
    why: "12. előadás 30–32. dia: pick&place (pontos nagy IC-k) vs collect&place / chip-shooter (gyors kis SMD-k, 40–90e alk./h)."
  },

  // ==========================================================================
  // 13. ÉRZÉKELÉS, SZENZORIKA, MEMS (topic: 13, cat: "t13")
  // ==========================================================================
  {
    id: 170,
    topic: 13,
    cat: "t13",
    tag: "13 • Szenzorillesztés",
    source: "vizsga",
    trap: false,
    q: "Jellemzően feszültségforrásos (osztó) típusú passzív analóg szenzor illesztésénél hogy történik a mérés?",
    a: "Párhuzamos (változó) ellenálláson mért feszültséggel.",
    w: [
      "Soros (változó) ellenálláson mért árammal.",
      "Soros (változó) ellenálláson mért feszültséggel.",
      "Kizárólag Wheatstone-hídon mért induktivitással."
    ],
    why: "13. előadás 9. dia, Mintavizsga Q28: a kimeneti U_{e} feszültséget a változó R_{e} ellenállással párhuzamosan mérjük."
  },
  {
    id: 171,
    topic: 13,
    cat: "t13",
    tag: "13 • Optikai jelátvitel",
    source: "vizsga",
    trap: false,
    q: "A szenzorok optikai jeltovábbításánál a fénytranszmisszió a legelemibb módon felfogható úgy, mint ...",
    a: "100%-os amplitúdómoduláció.",
    w: [
      "100%-os frekvenciamoduláció.",
      "100%-os pulzusszélesség moduláció.",
      "100%-os pulzus-amplitúdó moduláció."
    ],
    why: "13. előadás 18. dia, Mintavizsga Q29: fény vagy sötétség = 100%-os amplitúdómoduláció."
  },
  {
    id: 172,
    topic: 13,
    cat: "t13",
    tag: "13 • Kommunikáció",
    source: "vizsga",
    trap: false,
    q: "A szenzoros jelátviteli módszernél melyik kommunikációt jellemzi a „szimultán” kifejezés?",
    a: "Duplex.",
    w: [
      "Szimplex.",
      "Félduplex.",
      "Egyiket sem."
    ],
    why: "13. előadás 16. dia, 2024-es vizsga: szimplex = egyirányú; félduplex = megosztott; duplex = szimultán kétirányú."
  },
  {
    id: 173,
    topic: 13,
    cat: "t13",
    tag: "13 • MEMS",
    source: "vizsga",
    trap: false,
    q: "Mozgó rugókra illesztett fésűfogakat mikromechanikus szenzor rendszerekben milyen módszerrel lehet létrehozni?",
    a: "Felületi mikromechanikával.",
    w: [
      "Tömbi mikromechanikával.",
      "Árok/membrán technológiával.",
      "Konzolra függesztett mozgó tömeg technológiával."
    ],
    why: "13. előadás 25–26. dia, 2023-as elővizsga: áldozati rétegen poliszilícium marással készülő fésűs szerkezet = felületi mikromechanika."
  },
  {
    id: 174,
    topic: 13,
    cat: "t13",
    tag: "13 • MEMS",
    source: "vizsga",
    trap: false,
    q: "Milyen nagyságrendbe tartozik a felületi mikromechanikával készült kapacitás értéke egy gyorsulásérzékelőben?",
    a: "n · 10 fF",
    w: [
      "n · 10 pF",
      "n · 10 nF",
      "n · 10 μF"
    ],
    why: "13. előadás 26. dia, Mintavizsga Q30: felületi mikromechanika ~60 fF (n·10 fF); tömbi mikromechanika 200–400 fF (n·100 fF)."
  },
  {
    id: 175,
    topic: 13,
    cat: "t13",
    tag: "13 • Mozgásérzékelés",
    source: "vizsga",
    trap: false,
    q: "Hány tengelye van egy általános, térbeli felhasználói interfészt alkalmazó perifériának, ha a fúziós elven működik (giro + gyorsulás)?",
    a: "6",
    w: [
      "2",
      "4",
      "3"
    ],
    why: "13. előadás 27–30. dia, 2024-es vizsga: 3 tengely gyorsulás + 3 tengely forgás (giroszkóp) = 6 tengely."
  },
  {
    id: 176,
    topic: 13,
    cat: "t13",
    tag: "13 • Szenzorfúzió",
    source: "vizsga",
    trap: true,
    q: "A giroszkóp és a gyorsulásérzékelő szenzorfúziójánál melyik érzékelési tartományon melyik szenzor jelét alkalmazza a fúziós algoritmus?",
    a: "A giroszkópot a döntés/forgatás/finommozgatáshoz, a gyorsulásérzékelőt a hirtelen mozgások követéséhez alkalmazza.",
    w: [
      "A gyorsulásérzékelőt a döntés/forgatás/finommozgatáshoz, a giroszkópot a hirtelen mozgások követéséhez alkalmazza.",
      "A gyorsulásérzékelőt a döntés/forgatáshoz, a giroszkópot a további finom mozgások követéséhez alkalmazza.",
      "A giroszkópot az ütések, hirtelen mozdulatok követésére, a gyorsulásérzékelőt csak a finommozgatáshoz alkalmazza."
    ],
    why: "Figyelem: korábbi hallgatói kártyákban ez pontosan fordítva szerepelt! A 13. előadás 30. dián és a 2023-as elővizsgán is a GIROSZKÓP pontosabb a döntés/elfordulás (<0,5 Hz) mérésében, a GYORSULÁSMÉRŐ pedig a hirtelen, sebes mozgásoknál (>0,5 Hz)!"
  },
  {
    id: 177,
    topic: 13,
    cat: "t13",
    tag: "13 • Hőelem / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Egy hőelem típusú szenzor kimeneti feszültségének nagyságrendi tartománya:",
    a: "mV",
    w: [
      "V",
      "MV",
      "μV"
    ],
    why: "13. előadás 21. dia, 2023-as elővizsga IMSC: Seebeck-effektus, pl. K-típusnál az ábrán 40,0 mV."
  },
  {
    id: 178,
    topic: 13,
    cat: "t13",
    tag: "13 • Integráció / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Hányadik szenzor integrációs szintnél érkezik a busz-kompatibilitás?",
    a: "2",
    w: [
      "1",
      "3",
      "4"
    ],
    why: "13. előadás 13. dia, 2023-as elővizsga IMSC: a 2. integrációs szint ([SE][SC][A/D]) tartalmazza az A/D átalakítót, innentől digitális, adatbusz-kompatibilis."
  },
  {
    id: 179,
    topic: 13,
    cat: "t13",
    tag: "13 • Szenzor vs Távadó",
    source: "uj",
    trap: true,
    q: "Mi a különbség az aktív szenzor és az aktív távadó (transducer) elnevezése között?",
    a: "Az aktív szenzor tápot kér, az aktív távadó termel.",
    w: [
      "Mindkettőhöz külön külső tápegység kell.",
      "Egyik sem igényel semmilyen energiát.",
      "A passzív szenzor termel, az aktív nem."
    ],
    why: "13. előadás 8. vs 19. dia: klasszikus terminológiai csapda! Az aktív szenzornak külső táp kell, míg az aktív távadó maga állít elő villamos feszültséget (a passzív távadóhoz kell külön táp)."
  },
  {
    id: 180,
    topic: 13,
    cat: "t13",
    tag: "13 • MEMS gyorsulásmérő",
    source: "uj",
    trap: false,
    q: "Mekkora nagyságrendű a tömbi mikromechanikával (bulk MEMS) készült gyorsulásérzékelő kapacitása?",
    a: "200–400 fF",
    w: [
      "20–60 fF",
      "2–4 μF",
      "200–400 pF"
    ],
    why: "13. előadás 25–26. dia: tömbi MEMS = 200–400 fF (n·100 fF, nedves maratás + anódos bondolás), DC mérésre is jó; felületi MEMS = ~60 fF."
  },
  {
    id: 185,
    topic: 13,
    cat: "t13",
    tag: "13 • Termisztorok (NTC vs PTC)",
    source: "uj",
    trap: false,
    q: "Hogyan változik az NTC és a PTC termisztor ellenállása növekvő hőmérséklet hatására?",
    a: "Az NTC ellenállása csökken, a PTC-é pedig nő.",
    w: [
      "Mindkét termisztor ellenállása nő.",
      "Az NTC-é nő, a PTC-é csökken.",
      "Mindkettő ellenállása állandó marad."
    ],
    why: "13. előadás 22. dia: NTC (Negatív Hőfoktényező, metál-oxid) ellenállása hőre csökken; PTC (bárium-titanát / fémek) ellenállása nő."
  },
  // ==========================================================================
  // BŐVÍTÉS: 01–13. ELŐADÁS ÉS 1–3. LABOR VALÓS VIZSGATÍPUSÚ KÉRDÉSEI (186–282)
  // ==========================================================================
  {
    id: 186,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Konstrukciós szintek",
    source: "uj",
    trap: false,
    q: "Mi az elektronikai rendszerek konstrukciós szintjeinek helyes növekvő sorrendje?",
    a: "tokozás szint – kártya szint – középszint – rack szint",
    w: [
      "kártya szint – tokozás szint – rack szint – középszint",
      "középszint – kártya szint – tokozás szint – rack szint",
      "tokozás szint – középszint – rack szint – kártya szint"
    ],
    why: "01. előadás: a konstrukciós hierarchia az alkatrész/tokozás szinttől indul a PCB kártya és középszint felé, végül a rack szintig épül fel."
  },
  {
    id: 187,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Elektromos töltés",
    source: "uj",
    trap: false,
    q: "Mi az elektromos töltés (Q) SI mértékegysége és alapegységekkel felírt alakja?",
    a: "C, ami A · s",
    w: [
      "V, ami J / s",
      "J, ami W · C",
      "A, ami C · s"
    ],
    why: "01. előadás: a töltés mértékegysége a coulomb [C], definíció szerint 1 C = 1 A · s (Q = I · t)."
  },
  {
    id: 188,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Elemi töltés",
    source: "uj",
    trap: false,
    q: "Mekkora nagyságrendű az elemi töltés (e) értéke?",
    a: "1,6 · 10^{-19} C",
    w: [
      "8,85 · 10^{-12} C",
      "1,6 · 10^{-12} C",
      "6,02 · 10^{23} C"
    ],
    why: "01. előadás: e ≈ 1,602 · 10^{-19} C (a protoné +e, az elektroné -e)."
  },
  {
    id: 189,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Síkkondenzátor",
    source: "uj",
    trap: false,
    q: "Ha egy síkkondenzátor fegyverzeteinek távolságát kétszeresére növeljük, a kapacitása ...",
    a: "a felére csökken.",
    w: [
      "kétszeresére nő.",
      "négyszeresére csökken.",
      "változatlan marad."
    ],
    why: "01. előadás: C = ε · frac(A, d), tehát a lemeztávolság (d) duplázásakor a kapacitás a felére esik."
  },
  {
    id: 190,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Dielektrikumok",
    source: "uj",
    trap: false,
    q: "Melyik anyag relatív dielektromos állandója (ε_{r}) éri el az 1000-es nagyságrendet?",
    a: "Bárium-titanát.",
    w: [
      "Desztillált víz.",
      "Üveg és porcelán.",
      "Száraz levegő."
    ],
    why: "01. előadás 17. dia: levegő ~1, üveg 5–16, víz ~81, míg a bárium-titanát ε_{r} ≈ 1000."
  },
  {
    id: 191,
    topic: 1,
    cat: "t01_03",
    tag: "01 • Sávszerkezet",
    source: "uj",
    trap: false,
    q: "Mi jellemzi a villamos szigetelőanyagok energiasáv-diagramját?",
    a: "Széles tiltott sáv választja el a vegyérték- és a vezetési sávot.",
    w: [
      "A vegyértéksáv és a vezetési sáv teljesen átfedi egymást.",
      "Keskeny tiltott sávja miatt szobahőmérsékleten is jól vezet.",
      "Nincs benne vegyértéksáv, csak szabad protonok mozognak."
    ],
    why: "01. és 06. előadás: szigetelőben széles a tiltott sáv; hőgerjesztésre előbb olvad/bomlik, mintsem vezessen."
  },
  {
    id: 192,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Lorentz-erő",
    source: "uj",
    trap: false,
    q: "Két azonos irányú áramjárta párhuzamos vezető közötti Lorentz-erő iránya ...",
    a: "vonzó.",
    w: [
      "taszító.",
      "merőleges a vezetők síkjára.",
      "mindig pontosan nulla."
    ],
    why: "02. előadás: azonos irányú áramok vonzzák egymást, az ellentétes irányú áramok pedig taszítják egymást."
  },
  {
    id: 193,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Toroid tekercs",
    source: "uj",
    trap: false,
    q: "Milyen az ideális toroid tekercs külső mágneses tere?",
    a: "Szórt tere minimális, kívül közel nulla.",
    w: [
      "Kívül nagyobb, mint a vasmag belsejében.",
      "Kizárólag a környező levegőben záródik.",
      "Egyenáramnál végtelen messzire kiterjed."
    ],
    why: "02. előadás 12. dia: a zárt gyűrűs toroid mágneses fluxusa belül záródik, így a szórt külső tere minimális."
  },
  {
    id: 194,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Mértékegységek",
    source: "uj",
    trap: false,
    q: "Mi a mágneses indukció (B) SI mértékegysége?",
    a: "T",
    w: [
      "Wb",
      "H",
      "A/m"
    ],
    why: "02. előadás: mágneses indukció B [T = Vs/m^2, Tesla]; fluxus Φ [Wb]; induktivitás L [H]; térerősség H [A/m]."
  },
  {
    id: 195,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Mértékegységek",
    source: "uj",
    trap: false,
    q: "Mi a mágneses fluxus (Φ) SI mértékegysége?",
    a: "Wb",
    w: [
      "T",
      "H",
      "F"
    ],
    why: "02. előadás: Φ = B · A mértékegysége a Weber [Wb = V·s]."
  },
  {
    id: 196,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Mágneses anyagok",
    source: "uj",
    trap: false,
    q: "Melyik mágneses anyagcsoportba tartozik a vas, a nikkel és a kobalt?",
    a: "Ferromágneses anyagok, μ_{r} >> 1.",
    w: [
      "Paramágneses anyagok, μ_{r} > 1.",
      "Diamágneses anyagok, μ_{r} < 1.",
      "Mágnesesen semlegesek, μ_{r} = 0."
    ],
    why: "02. előadás 7. dia: Fe, Ni, Co ferromágnesesek (μ_{r} >> 1), erősen sűrítik a mágneses teret."
  },
  {
    id: 197,
    topic: 2,
    cat: "t01_03",
    tag: "02 • Teljesítmény",
    source: "uj",
    trap: false,
    q: "Egy ellenálláson hővé alakuló teljesítmény az átfolyó áramerősség növelésével ...",
    a: "négyzetesen nő.",
    w: [
      "lineárisan nő.",
      "fordítottan arányos.",
      "változatlan marad."
    ],
    why: "02. előadás: P = I^2 · R, tehát az áramerősség négyzetével arányos a disszipált hőteljesítmény."
  },
  {
    id: 198,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Vezetékellenállás",
    source: "uj",
    trap: false,
    q: "Ha egy homogén fémes vezető hosszát kétszeresére növeljük azonos keresztmetszet mellett, az ellenállása ...",
    a: "kétszeresére nő.",
    w: [
      "a felére csökken.",
      "négyszeresére nő.",
      "változatlan marad."
    ],
    why: "03. előadás: R = ρ · frac(l, A), így az ellenállás egyenesen arányos a vezető hosszával."
  },
  {
    id: 199,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Vezetékellenállás",
    source: "uj",
    trap: false,
    q: "Ha egy homogén fémes vezető keresztmetszetét kétszeresére növeljük azonos hossz mellett, az ellenállása ...",
    a: "a felére csökken.",
    w: [
      "kétszeresére nő.",
      "négyszeresére csökken.",
      "változatlan marad."
    ],
    why: "03. előadás: R = ρ · frac(l, A), tehát az ellenállás fordítottan arányos a keresztmetszettel."
  },
  {
    id: 200,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Vezetőképesség",
    source: "uj",
    trap: false,
    q: "Mi a villamos vezetőképesség (G = frac(1, R)) SI mértékegysége?",
    a: "S",
    w: [
      "Ω",
      "F",
      "H"
    ],
    why: "03. előadás: a konduktancia (vezetőképesség) mértékegysége a Siemens [S = 1/Ω]."
  },
  {
    id: 201,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Szárazelem",
    source: "uj",
    trap: false,
    q: "Mekkora egy hagyományos primer szárazelem névleges cellafeszültsége?",
    a: "1,5 V",
    w: [
      "1,2 V",
      "2,0 V",
      "3,7 V"
    ],
    why: "03. előadás 14. dia: szárazelem = 1,5 V; NiMH = 1,2 V; ólom-sav = 2 V; Li-ion/Li-po = 3,7 V."
  },
  {
    id: 202,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Akkumulátorok",
    source: "uj",
    trap: false,
    q: "Mekkora az ólom-sav, illetve a NiMH akkumulátorcella névleges feszültsége?",
    a: "Ólom-sav: 2 V | NiMH: 1,2 V",
    w: [
      "Ólom-sav: 1,2 V | NiMH: 2 V",
      "Ólom-sav: 3,7 V | NiMH: 1,5 V",
      "Ólom-sav: 1,5 V | NiMH: 3,7 V"
    ],
    why: "03. előadás 15. dia: ólom-sav cella ~2 V (autóakkuban 6 db sorosan = 12 V), NiMH = 1,2 V."
  },
  {
    id: 203,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Energiasűrűség",
    source: "uj",
    trap: false,
    q: "Az alábbi akkumulátor-technológiák közül melyik rendelkezik a legnagyobb fajlagos energiasűrűséggel?",
    a: "Li-ion akkumulátor.",
    w: [
      "Ólom-sav akkumulátor.",
      "Ni-Cd akkumulátor.",
      "Ni-MH akkumulátor."
    ],
    why: "03. előadás 15. dia: növekvő energiasűrűségi sorrend: Ólom-sav < Ni-Cd < Ni-MH < Li-ion."
  },
  {
    id: 204,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Ideális források",
    source: "uj",
    trap: false,
    q: "Mekkora az ideális feszültségforrás és az ideális áramforrás belső ellenállása (R_{b})?",
    a: "U-forrásnál R_{b} = 0, I-forrásnál R_{b} = ∞.",
    w: [
      "U-forrásnál R_{b} = ∞, I-forrásnál R_{b} = 0.",
      "Mindkét ideális forrásnál pontosan R_{b} = 0.",
      "Mindkét ideális forrásnál pontosan R_{b} = 50 Ω."
    ],
    why: "03. előadás: az ideális feszültségforrás soros R_{b}-je nulla (terhelésfüggetlen feszültség), az ideális áramforrás párhuzamos R_{b}-je végtelen."
  },
  {
    id: 205,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Labor 1 (Tápegység)",
    source: "uj",
    trap: false,
    q: "Mi történik a programozható DC tápegységgel, ha a terhelés eléri a beállított áramkorlátot?",
    a: "Áramgenerátoros módba vált a kimeneti feszültség csökkentésével.",
    w: [
      "A kimeneti feszültséget megemeli a beállított áram tartásához.",
      "Minden terheléstől függetlenül állandó 230 V AC-re vált.",
      "Mechanikusan lekapcsolja a hálózati védőföldelést."
    ],
    why: "1. méréssegédlet: túláram/zárlat esetén a tápegység áramgenerátoros üzembe lép és visszaveszi a feszültséget."
  },
  {
    id: 206,
    topic: 3,
    cat: "t01_03",
    tag: "03 • Labor 1 (Oszcilloszkóp)",
    source: "uj",
    trap: false,
    q: "Mire szolgál az oszcilloszkópon a trigger beállítása?",
    a: "Periodikus jelek stabil, állóképszerű megjelenítésére.",
    w: [
      "A bemeneti ellenállás 4-vezetékes Kelvin-mérésre váltására.",
      "A tápfeszültség rövidzár elleni áramkorlátjának beállítására.",
      "A multiméter olvadóbiztosítékának szoftveres kioldására."
    ],
    why: "1. méréssegédlet: a trigger egy komparálási feszültségszint és élirány, amelyhez igazítva a szkóp állóképet ad periodikus jelekről."
  },
  {
    id: 207,
    topic: 4,
    cat: "t04",
    tag: "04 • Eredő ellenállás",
    source: "uj",
    trap: false,
    q: "Mekkora két párhuzamosan kapcsolt, egyenként R értékű ellenállás eredője?",
    a: "frac(R, 2)",
    w: [
      "2·R",
      "R^2",
      "frac(R, 4)"
    ],
    why: "04. előadás: párhuzamos eredő frac(R · R, R + R) = frac(R, 2)."
  },
  {
    id: 208,
    topic: 4,
    cat: "t04",
    tag: "04 • Áramosztó",
    source: "uj",
    trap: false,
    q: "Párhuzamosan kapcsolt két különböző ellenállás közül melyiken folyik nagyobb áram?",
    a: "A kisebb ellenállású ágon.",
    w: [
      "A nagyobb ellenállású ágon.",
      "Mindkettőn pontosan ugyanakkora áram folyik.",
      "Csak azon, amelyik közelebb van a generátorhoz."
    ],
    why: "04. előadás: párhuzamos ágakban I = U / R, azonos U mellett a kisebb ellenálláson nagyobb áram folyik."
  },
  {
    id: 209,
    topic: 4,
    cat: "t04",
    tag: "04 • Thevenin vs Norton",
    source: "uj",
    trap: false,
    q: "Milyen terhelési viszonyok mellett célszerű Thevenin-, illetve Norton-helyettesítőképet használni?",
    a: "Thevenint R_{t} >> R_{b}, Nortont R_{t} << R_{b} esetén.",
    w: [
      "Thevenint R_{t} << R_{b}, Nortont R_{t} >> R_{b} esetén.",
      "Mindkettő kizárólag R_{t} = 0 rövidzárnál érvényes.",
      "Csak váltakozó áramú transzformátoroknál választható."
    ],
    why: "03. előadás 24–26. dia: nagy teljesítményű/kis R_{b}-jű rendszereknél (R_{t} >> R_{b}) Thevenin, nagy belső ellenállású forrásoknál (R_{t} << R_{b}) Norton praktikus."
  },
  {
    id: 210,
    topic: 4,
    cat: "t04",
    tag: "04 • AC teljesítmények",
    source: "uj",
    trap: false,
    q: "Váltakozó áramú körökben mit jelöl a Q és az S teljesítmény?",
    a: "Q: meddő, S: látszólagos teljesítmény.",
    w: [
      "Q: hatásos, S: pillanatnyi teljesítmény.",
      "Q: látszólagos, S: veszteségi teljesítmény.",
      "Q: statikus töltés, S: soros impedancia."
    ],
    why: "04. előadás: P = hatásos [W], Q = meddő [var], S = látszólagos [VA]."
  },
  {
    id: 211,
    topic: 4,
    cat: "t04",
    tag: "04 • Háromfázis",
    source: "uj",
    trap: false,
    q: "Mit jelent a vonali feszültség a háromfázisú hálózatban, és mekkora a hazai kisfeszültségű értéke?",
    a: "Két fázisvezető között mért feszültség, ~400 V.",
    w: [
      "Egy fázisvezető és a nulla között mért feszültség, ~230 V.",
      "A nullavezető és a védőföld között mért feszültség, ~120 V.",
      "Egyetlen fázisvezető csúcsfeszültsége, ~325 V."
    ],
    why: "04. előadás: fázisfeszültség U_{f} = 230 V, vonali feszültség U_{v} = sqrt(3)·U_{f} ≈ 400 V két fázisvezető között."
  },
  {
    id: 212,
    topic: 4,
    cat: "t04",
    tag: "04 • Reaktancia",
    source: "uj",
    trap: false,
    q: "Hogyan változik egy kondenzátor kapacitív reaktanciája (X_{C}), ha a szinuszos jel frekvenciáját növeljük?",
    a: "Fordított arányban csökken.",
    w: [
      "Egyenes arányban növekszik.",
      "Négyzetesen növekszik.",
      "Független a frekvenciától."
    ],
    why: "04. előadás: X_{C} = frac(1, 2·π·f·C), így f növelésével csökken (nagy frekvencián jobban vezet)."
  },
  {
    id: 213,
    topic: 4,
    cat: "t04",
    tag: "04 • Reaktancia",
    source: "uj",
    trap: false,
    q: "Hogyan változik egy tekercs induktív reaktanciája (X_{L}), ha a szinuszos jel frekvenciáját növeljük?",
    a: "Egyenes arányban növekszik.",
    w: [
      "Fordított arányban csökken.",
      "Négyzetesen csökken.",
      "Független a frekvenciától."
    ],
    why: "04. előadás: X_{L} = 2·π·f·L, így a frekvencia növelésével lineárisan nő."
  },
  {
    id: 214,
    topic: 5,
    cat: "t05",
    tag: "05 • Négyszögjel",
    source: "uj",
    trap: false,
    q: "A felfutási idő (t_{r}) definíció szerint a jel felfutó élénél a jel ...",
    a: "10 és 90 százaléka közötti idő.",
    w: [
      "0 és 50 százaléka közötti idő.",
      "20 és 80 százaléka közötti idő.",
      "33 és 66 százaléka közötti idő."
    ],
    why: "05. előadás és 3. mérés: mind a felfutási (10% -> 90%), mind a lefutási (90% -> 10%) időt 10% és 90% között mérjük."
  },
  {
    id: 215,
    topic: 5,
    cat: "t05",
    tag: "05 • Időállandó",
    source: "uj",
    trap: false,
    q: "Mi egy soros R–L tag időállandójának (τ) helyes képlete?",
    a: "τ = frac(L, R)",
    w: [
      "τ = R · L",
      "τ = frac(R, L)",
      "τ = sqrt(L · R)"
    ],
    why: "05. előadás: RC tagnál τ = R · C, míg RL tagnál τ = frac(L, R)."
  },
  {
    id: 216,
    topic: 5,
    cat: "t05",
    tag: "05 • Tranziens",
    source: "uj",
    trap: false,
    q: "Hány időállandó (τ) alatt tekinthető gyakorlatilag teljesen (>99%) befejezettnek egy RC tag feltöltődése?",
    a: "5·τ idő alatt.",
    w: [
      "1·τ idő alatt.",
      "2·τ idő alatt.",
      "10·τ idő alatt."
    ],
    why: "05. előadás: 1τ = 63,2%, 3τ = 95,0%, 5τ = 99,3%."
  },
  {
    id: 217,
    topic: 5,
    cat: "t05",
    tag: "05 • Decibel",
    source: "uj",
    trap: false,
    q: "Hány decibelnek (dB) felel meg közelítőleg a teljesítmény kétszeresére növekedése?",
    a: "+3 dB",
    w: [
      "+6 dB",
      "+10 dB",
      "+20 dB"
    ],
    why: "05. előadás 9. dia: 10·log_{10}(2) ≈ +3,01 dB."
  },
  {
    id: 218,
    topic: 5,
    cat: "t05",
    tag: "05 • Hullámimpedancia",
    source: "uj",
    trap: false,
    q: "Mekkora az UTP Ethernet kábel, illetve a szabad tér jellemző hullámimpedanciája?",
    a: "UTP kábel: 100 Ω | szabad tér: 377 Ω",
    w: [
      "UTP kábel: 50 Ω | szabad tér: 100 Ω",
      "UTP kábel: 377 Ω | szabad tér: 100 Ω",
      "UTP kábel: 75 Ω | szabad tér: 50 Ω"
    ],
    why: "05. előadás és órajegyzet 8. o.: UTP Z_{0} = 100 Ω, szabad tér Z = 120·π ≈ 377 Ω."
  },
  {
    id: 219,
    topic: 5,
    cat: "t05",
    tag: "05 • Fourier-sor",
    source: "uj",
    trap: false,
    q: "Milyen szinuszos harmonikusokból áll egy szimmetrikus ideális négyszögjel Fourier-sora?",
    a: "Az alapharmonikusból és végtelen sok páratlan felharmonikusából.",
    w: [
      "Kizárólag az alapharmonikusból és páros felharmonikusokból.",
      "Csak véges számú egyenfeszültségű lépcsőből, harmonikus nélkül.",
      "Mindössze az első két páros szinuszos komponensből."
    ],
    why: "05. előadás és órajegyzet 6. o.: az ideális szimmetrikus négyszögjel csak 1., 3., 5., ... páratlan felharmonikusok végtelen összegéből áll."
  },
  {
    id: 220,
    topic: 5,
    cat: "t05",
    tag: "05 • Szűrők / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Soros R–C tagban a kimeneti feszültséget az ellenálláson (U_{R}) vesszük le. Milyen szűrőkarakterisztikát kapunk?",
    a: "Felüláteresztő szűrő",
    w: [
      "Aluláteresztő szűrő",
      "Sáváteresztő szűrő",
      "Sávzáró szűrő"
    ],
    why: "05. előadás és órajegyzet 7. o.: C DC-n szakadás (U_{R} = 0), nagy frekvencián rövidzár (U_{R} = U_{be}), tehát CR tagként felüláteresztő."
  },
  {
    id: 221,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Félvezetők",
    source: "uj",
    trap: false,
    q: "Mit nevezünk „n” típusú félvezetőnek?",
    a: "Melyben a szabad elektronok vannak túlsúlyban.",
    w: [
      "Melyben a pozitív lyukak vannak túlsúlyban.",
      "Melyben egyáltalán nincsenek töltéshordozók.",
      "Melyben csak III. csoportú akceptorok találhatók."
    ],
    why: "06. előadás: V. csoportú donor adalékolással elektronfelesleg keletkezik -> n típusú félvezető."
  },
  {
    id: 222,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Adalékolás",
    source: "uj",
    trap: false,
    q: "Hány vegyértékelektronja van a szilíciumnak, illetve az n-típusú donor adalékoknak?",
    a: "A szilíciumnak 4, a donor adalékoknak 5.",
    w: [
      "A szilíciumnak 3, a donor adalékoknak 4.",
      "A szilíciumnak 4, a donor adalékoknak 3.",
      "A szilíciumnak 5, a donor adalékoknak 6."
    ],
    why: "06. előadás: az elemi félvezetők (Si, Ge) IV. csoportúak (4 e^-), a donorok V. csoportúak (5 e^-), az akceptorok III. csoportúak (3 e^-)."
  },
  {
    id: 223,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Félvezetők / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Melyek a jellemző donor adalékanyagok szilícium félvezetőknél?",
    a: "P, As, Sb",
    w: [
      "B, Al, Ga",
      "B, P, In",
      "Ga, In, Al"
    ],
    why: "06. előadás: V. főcsoportú donorok = P, As, Sb, Bi (III. főcsoportú akceptorok = B, Al, Ga, In)."
  },
  {
    id: 224,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Diódák",
    source: "uj",
    trap: false,
    q: "Mekkora a germánium és a Schottky-dióda jellemző nyitófeszültsége?",
    a: "Ge: ~0,2 V | Schottky: ~0,3 V",
    w: [
      "Ge: ~0,7 V | Schottky: ~1,2 V",
      "Ge: ~2,0 V | Schottky: ~3,3 V",
      "Ge: ~5,0 V | Schottky: ~0,7 V"
    ],
    why: "06. előadás és 2. mérés: Ge ≈ 0,2 V, Schottky ≈ 0,2–0,4 V (~0,3 V), Si ≈ 0,6–0,7 V, LED ≈ 2–3 V."
  },
  {
    id: 225,
    topic: 6,
    cat: "t06_08",
    tag: "06 • LED",
    source: "uj",
    trap: false,
    q: "Mekkora egy látható fényű LED jellemző nyitófeszültsége, és mitől függ a színe?",
    a: "2–3 V, a színe az anyagától és adalékától függ.",
    w: [
      "0,2–0,3 V, a színe csak a soros ellenállástól függ.",
      "5–12 V, a színe az áramerősség négyzetétől függ.",
      "0,7 V, a színe kizárólag a tok átmérőjétől függ."
    ],
    why: "06. előadás és 2. mérés: LED U_{ny} ≈ 2–3 V (piros ~1,8 V, zöld ~2,4 V, kék/fehér ~2,7 V), hullámhosszát a félvezető anyaga/adaléka határozza meg."
  },
  {
    id: 226,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Speciális diódák",
    source: "uj",
    trap: false,
    q: "Melyik dióda szolgál rövid, nagyenergiájú túlfeszültség-impulzusok levezetésére?",
    a: "Szupresszor-dióda.",
    w: [
      "Varikap-dióda.",
      "Alagút-dióda.",
      "Fotodióda."
    ],
    why: "06. előadás: a szupresszor-dióda impulzusszerű túlfeszültségnél rövidzárba megy át (védi az áramkört, akár az olvadóbiztosítékot kioldva)."
  },
  {
    id: 227,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Diódaegyenlet",
    source: "uj",
    trap: false,
    q: "Hogyan változik egy nyitóirányú dióda dinamikus ellenállása (r_{d} = frac(U_{T}, I)) a munkaponti áram növelésekor?",
    a: "Fordított arányban csökken.",
    w: [
      "Egyenes arányban növekszik.",
      "Négyzetesen növekszik.",
      "Teljesen állandó marad."
    ],
    why: "06. előadás: r_{d} = frac(U_{T}, I) (ahol U_{T} ≈ 25 mV), így nagyobb munkaponti áramnál kisebb a dinamikus ellenállás."
  },
  {
    id: 228,
    topic: 6,
    cat: "t06_08",
    tag: "06 • Fotodióda",
    source: "uj",
    trap: false,
    q: "Milyen előfeszítéssel használják a fotodiódát külső táppal történő gyors fényérzékeléshez?",
    a: "Záróirányú előfeszítéssel.",
    w: [
      "Nagyáramú nyitóirányú előfeszítéssel.",
      "Váltakozó feszültségű túlfeszítéssel.",
      "Külső rövidzárral átkötve."
    ],
    why: "06. előadás 21. dia: a fotodióda fényérzékelőként mindig záróirányban működik (külső feszültség nélkül pedig napelemként)."
  },
  {
    id: 229,
    topic: 8,
    cat: "t06_08",
    tag: "08 • BJT áramok",
    source: "uj",
    trap: false,
    q: "Mi a helyes összefüggés egy aktív tartományban működő bipoláris tranzisztor áramai között?",
    a: "I_{E} = I_{B} + I_{C} és I_{C} = β · I_{B}",
    w: [
      "I_{B} = I_{E} + I_{C} és I_{E} = β · I_{C}",
      "I_{C} = I_{B} - I_{E} és I_{B} = β · I_{C}",
      "I_{E} = I_{C} - I_{B} és I_{E} = β · I_{B}"
    ],
    why: "08. előadás: az emitteráram a bázis- és kollektoráram összege, az áramerősítés pedig I_{C} = β · I_{B}."
  },
  {
    id: 230,
    topic: 8,
    cat: "t06_08",
    tag: "08 • BJT erősítő",
    source: "uj",
    trap: false,
    q: "Milyen fázisviszonyban van a földelt emitteres BJT erősítő kimeneti jele a bemenetihez képest?",
    a: "180°-os fázisfordításban van.",
    w: [
      "Azonos fázisban van vele.",
      "90°-ot siet a kimenet.",
      "90°-ot késik a kimenet."
    ],
    why: "08. előadás és 2. mérés: közös emitteres alapkapcsolásban a bemenet emelkedése nyitja a tranzisztort, így csökken a kollektorfeszültség (180° fázisfordítás)."
  },
  {
    id: 231,
    topic: 8,
    cat: "t06_08",
    tag: "08 • FET",
    source: "uj",
    trap: false,
    q: "Hogyan nevezzük a térvezérlésű tranzisztor (FET) három kivezetését?",
    a: "Gate, Drain, Source.",
    w: [
      "Bázis, Kollektor, Emitter.",
      "Anód, Katód, Gate.",
      "Primer, Szekunder, Bázis."
    ],
    why: "08. előadás 16. dia: a FET kivezetései Gate (vezérlő), Drain és Source."
  },
  {
    id: 232,
    topic: 8,
    cat: "t06_08",
    tag: "08 • MOSFET",
    source: "uj",
    trap: false,
    q: "Melyik FET-típus a legelterjedtebb napjaink ipari és digitális áramköreiben?",
    a: "A növekményes MOSFET.",
    w: [
      "A kiürítéses JFET.",
      "A germánium alapú kiürítéses MOSFET.",
      "A ponttűs bipoláris tranzisztor."
    ],
    why: "08. előadás: az iparban és a digitális CMOS technikában a növekményes (önzáró) MOSFET az uralkodó."
  },
  {
    id: 233,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Logikai szintek",
    source: "uj",
    trap: false,
    q: "Mik a TTL (5 V) áramkörök kimeneti logikai feszültségszintjei?",
    a: "U_{low}: 0–0,4 V | U_{high}: 4,5–5 V",
    w: [
      "U_{low}: 0–0,8 V | U_{high}: 2,4–5 V",
      "U_{low}: 0–2,0 V | U_{high}: 3,3–5 V",
      "U_{low}: 1,2–2,4 V | U_{high}: 4,0–5 V"
    ],
    why: "08. előadás 24. dia: a TTL kimenet 0–0,4 V (Low) és 4,5–5 V (High); a 0–0,8 V és 2,4–5 V a bemeneti szintek!"
  },
  {
    id: 234,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Optocsatoló",
    source: "uj",
    trap: false,
    q: "Milyen két belső elemet egyesít egy közös tokban az optocsatoló?",
    a: "LED-et és fototranzisztort.",
    w: [
      "Két sorba kötött Zener-diódát.",
      "BJT tranzisztort és relétekercset.",
      "Varikap-diódát és induktivitást."
    ],
    why: "08. előadás 10. dia és 3. mérés: belső fényforrás (LED) és fényérzékelő (fototranzisztor/fotodióda) biztosítja a galvanikus leválasztást."
  },
  {
    id: 235,
    topic: 8,
    cat: "t06_08",
    tag: "08 • Tranzisztor üzemmódok",
    source: "uj",
    trap: false,
    q: "Melyik két alapvető üzemmódban alkalmazzuk a tranzisztorokat az elektronikában?",
    a: "Erősítő és kapcsolóüzemben.",
    w: [
      "Egyenirányító és hőelemes üzemben.",
      "Kizárólag transzformátoros üzemben.",
      "Fényelemként és szupravezetőként."
    ],
    why: "08. előadás és 2. mérés: a két alapvető üzemmód a lineáris erősítőüzem és a kapcsolóüzem."
  },
  {
    id: 236,
    topic: 8,
    cat: "t06_08",
    tag: "08 • BJT katalógusadat / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Mit jelöl egy tranzisztor adatlapján az f_{T} határfrekvencia?",
    a: "Ahol az áramerősítés 1-re csökken.",
    w: [
      "Ahol az áramerősítés a 70%-ára esik.",
      "Ahol a maximális tápfeszültség nullázódik.",
      "Ahol az erősítés kétszeresére növekszik."
    ],
    why: "08. előadás: f_{β}-nál -3 dB-lel (70%-ra) csökken az áramerősítés, míg f_{T} (tranzitfrekvencia, f_{1}) ott van, ahol |β| = 1-re esik."
  },
  {
    id: 237,
    topic: 9,
    cat: "t09",
    tag: "09 • Ideális OPA",
    source: "uj",
    trap: false,
    q: "Mik az ideális műveleti erősítő bemeneti (R_{be}) és kimeneti (R_{ki}) ellenállásának értékei?",
    a: "R_{be} = ∞ és R_{ki} = 0",
    w: [
      "R_{be} = 0 és R_{ki} = ∞",
      "R_{be} = 50 Ω és R_{ki} = 50 Ω",
      "R_{be} = 1 kΩ és R_{ki} = 1 MΩ"
    ],
    why: "09. előadás: ideális OPA modellnél végtelen nagy bemeneti ellenállás, nulla kimeneti ellenállás és végtelen nyílthurkú erősítés van."
  },
  {
    id: 238,
    topic: 9,
    cat: "t09",
    tag: "09 • Neminvertáló OPA",
    source: "uj",
    trap: false,
    q: "Mi a neminvertáló műveleti erősítős alapkapcsolás feszültségerősítésének képlete?",
    a: "A_{u} = 1 + frac(R_{v}, R_{1})",
    w: [
      "A_{u} = -frac(R_{v}, R_{1})",
      "A_{u} = 1 - frac(R_{v}, R_{1})",
      "A_{u} = frac(R_{1}, R_{v})"
    ],
    why: "09. előadás: neminvertálónál az erősítés mindig >= 1 és pozitív előjelű: A_{u} = 1 + frac(R_{v}, R_{1})."
  },
  {
    id: 239,
    topic: 9,
    cat: "t09",
    tag: "09 • Feszültségkövető",
    source: "uj",
    trap: false,
    q: "Mekkora a műveleti erősítős feszültségkövető (buffer) erősítése, és mire használják?",
    a: "A_{u} = 1, impedanciaillesztésre szolgál.",
    w: [
      "A_{u} = -1, fázisfordításra szolgál.",
      "A_{u} = ∞, oszcillátor építésére szolgál.",
      "A_{u} = 0,5, feszültségosztásra szolgál."
    ],
    why: "09. előadás: közvetlen negatív visszacsatolással (R_{v} = 0, R_{1} -> ∞) U_{ki} = U_{be}, nagy bemeneti és kicsi kimeneti ellenállással illeszt."
  },
  {
    id: 240,
    topic: 9,
    cat: "t09",
    tag: "09 • Komparátor",
    source: "uj",
    trap: false,
    q: "Ideális nyílthurkú komparátornál mekkora a kimeneti feszültség, ha U_{be}+ > U_{be}-?",
    a: "U_{ki} = +U_{t}",
    w: [
      "U_{ki} = -U_{t}",
      "U_{ki} = 0 V",
      "U_{ki} = U_{be}+"
    ],
    why: "09. előadás: nyílthurkú komparátornál a pozitív bemeneti különbség a pozitív tápfeszültségre (+U_{t}) szaturálja a kimenetet."
  },
  {
    id: 241,
    topic: 9,
    cat: "t09",
    tag: "09 • Invertáló OPA",
    source: "uj",
    trap: false,
    q: "Mekkora az invertáló műveleti erősítős alapkapcsolás bemeneti ellenállása (R_{be})?",
    a: "R_{be} = R_{1}",
    w: [
      "R_{be} = ∞",
      "R_{be} = R_{v}",
      "R_{be} = R_{1} + R_{v}"
    ],
    why: "09. előadás: az invertáló bemenet virtuális földponton van (U_{be}- = 0 V), így a forrás az R_{1} bemeneti ellenállást látja."
  },
  {
    id: 242,
    topic: 9,
    cat: "t09",
    tag: "09 • Különbségképző OPA",
    source: "uj",
    trap: false,
    q: "Melyik műveleti erősítős alapkapcsolás állítja elő az U_{ki} = frac(R_{2}, R_{1})·(U_{1} - U_{2}) kimenetet?",
    a: "Különbségképző erősítő.",
    w: [
      "Feszültségkövető erősítő.",
      "Relaxációs RC oszcillátor.",
      "Nyílthurkú komparátor."
    ],
    why: "09. előadás: szimmetrikus ellenálláspárokkal (R_{1}=R_{3}, R_{2}=R_{4}) a két bemenet különbségét erősíti."
  },
  {
    id: 243,
    topic: 9,
    cat: "t09",
    tag: "09 • Oszcillátor",
    source: "uj",
    trap: false,
    q: "Milyen kimeneti jelalakot állít elő a Schmitt-triggerből és RC tagból felépített oszcillátor?",
    a: "Periodikus négyszögjelet.",
    w: [
      "Tiszta szinuszjelet.",
      "Állandó egyenfeszültséget.",
      "Egyetlen egyszeri impulzust."
    ],
    why: "09. előadás: a hiszterézises komparátor kimenete ±U_{t} között billen oda-vissza, négyszögjelet adva."
  },
  {
    id: 244,
    topic: 9,
    cat: "t09",
    tag: "09 • Schmitt-trigger / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Mekkora az invertáló hiszterézises komparátor (Schmitt-trigger, R_{1} a földre, R_{v} a kimenetre kötve) átbillenési küszöbszintje ±U_{t} tápfeszültségnél?",
    a: "±U_{t} · frac(R_{1}, R_{1} + R_{v})",
    w: [
      "±U_{t} · frac(R_{v}, R_{1})",
      "±U_{t} · (1 + frac(R_{v}, R_{1}))",
      "±U_{t} · frac(R_{1}, R_{v})"
    ],
    why: "09. előadás 16–17. dia: a pozitív visszacsatolás feszültségosztót alkot a kimenet és a föld között: U_{be}+ = ±U_{t}·frac(R_{1}, R_{1}+R_{v})."
  },
  {
    id: 245,
    topic: 10,
    cat: "t10",
    tag: "10 • Boole-algebra",
    source: "uj",
    trap: false,
    q: "Melyik három logikai alapművelet alkotja a bármely kombinációs hálózat felépítésére alkalmas NÉV-rendszert?",
    a: "NEM, ÉS, VAGY",
    w: [
      "XOR, XNOR, D-tároló",
      "Buffer, Schmitt, RC-tag",
      "Csak az ÉS és a VAGY"
    ],
    why: "10. előadás 6. dia: bármilyen digitális kombinációs logikai hálózat felépíthető a NEM–ÉS–VAGY (NÉV) rendszerrel."
  },
  {
    id: 246,
    topic: 10,
    cat: "t10",
    tag: "10 • DRL kapuk",
    source: "uj",
    trap: false,
    q: "Miért nem építhető meg kizárólag két diódával és egy ellenállással a NEM, NAND vagy NOR kapu?",
    a: "Az invertáláshoz aktív tranzisztor kell.",
    w: [
      "A diódák csak váltakozó áramot engednek át.",
      "Az ellenállás miatt a logikai jel mindig nulla.",
      "Ehhez legalább négy dióda lenne szükséges."
    ],
    why: "10. előadás 31–47. dia: diódából és ellenállásból ÉS és VAGY építhető, de a jel invertálásához tranzisztor szükséges."
  },
  {
    id: 247,
    topic: 10,
    cat: "t10",
    tag: "10 • CMOS szerkezet",
    source: "uj",
    trap: false,
    q: "Hogyan épül fel a 4 tranzisztoros CMOS NOR kapu?",
    a: "Felül 2 soros PMOS, alul 2 párhuzamos NMOS.",
    w: [
      "Felül 2 párhuzamos PMOS, alul 2 soros NMOS.",
      "Felül 2 soros NMOS, alul 2 párhuzamos PMOS.",
      "1 párhuzamos diódapár és 2 lehúzó ellenállás."
    ],
    why: "10. előadás 60. dia: CMOS NOR = felül soros PMOS, alul párhuzamos NMOS (a NAND-dal pont fordítva)."
  },
  {
    id: 248,
    topic: 10,
    cat: "t10",
    tag: "10 • CMOS inverter",
    source: "uj",
    trap: false,
    q: "Hány tranzisztorból áll egy alap CMOS inverter, és mekkora a statikus áramfogyasztása?",
    a: "1 PMOS és 1 NMOS, statikusan nem fogyaszt.",
    w: [
      "2 NPN BJT és 1 ellenállás, mindig fogyaszt.",
      "2 NMOS tranzisztor, statikusan mindig fogyaszt.",
      "4 tranzisztor és 2 dióda, állandóan fogyaszt."
    ],
    why: "10. előadás 51–56. dia: a CMOS inverterben állandósult állapotban mindig csak az egyik MOS vezet, így nincs DC áramút a táp és GND között."
  },
  {
    id: 249,
    topic: 10,
    cat: "t10",
    tag: "10 • CMOS működés",
    source: "uj",
    trap: false,
    q: "Mikor vezet az NMOS, illetve a PMOS tranzisztor a CMOS logikai kapcsolómodellben?",
    a: "NMOS: magas, PMOS: alacsony Gate-jelnél.",
    w: [
      "NMOS: alacsony, PMOS: magas Gate-jelnél.",
      "Mindkettő csak magas Gate-jelnél vezet.",
      "Mindkettő kizárólag negatív Gate-nél vezet."
    ],
    why: "10. előadás 50. dia: az NMOS akkor rövidzár, ha G = +U_{t} (1), a PMOS akkor, ha G = 0 V (0)."
  },
  {
    id: 250,
    topic: 10,
    cat: "t10",
    tag: "10 • Igazságtáblázat",
    source: "uj",
    trap: false,
    q: "Egy kétbemenetű NAND kapu kimenete mikor vesz fel logikai „0” értéket?",
    a: "Csak ha mindkét bemenet „1”.",
    w: [
      "Csak ha mindkét bemenet „0”.",
      "Ha a bemenetek különbözőek.",
      "Ha legalább egyik bemenet „0”."
    ],
    why: "10. előadás 47. dia: a NAND az ÉS tagadása, így csak az (1, 1) bemenetre ad 0-t."
  },
  {
    id: 251,
    topic: 10,
    cat: "t10",
    tag: "10 • Igazságtáblázat",
    source: "uj",
    trap: false,
    q: "Egy kétbemenetű NOR kapu kimenete mikor vesz fel logikai „1” értéket?",
    a: "Csak ha mindkét bemenet „0”.",
    w: [
      "Csak ha mindkét bemenet „1”.",
      "Ha a bemenetek különbözőek.",
      "Ha legalább egyik bemenet „1”."
    ],
    why: "10. előadás 45. dia: a NOR a VAGY tagadása, ezért csak a (0, 0) bemenetre ad 1-et."
  },
  {
    id: 252,
    topic: 10,
    cat: "t10",
    tag: "10 • Univerzális kapuk",
    source: "uj",
    trap: false,
    q: "Hogyan hozható létre ÉS (AND) kapu kizárólag kétbemenetű NAND kapukból?",
    a: "Két NAND sorban, a második két lába összekötve.",
    w: [
      "Két NAND párhuzamosan, egy közös lehúzó ellenállással.",
      "Egyetlen NAND két bemenetét közvetlenül összekötve.",
      "Három NAND csillagkapcsolásban, diódás lezárással."
    ],
    why: "10. előadás 58–59. dia: a bemeneteit összekötve a második NAND inverterként működik, így NAND + NOT = AND."
  },
  {
    id: 253,
    topic: 10,
    cat: "t10",
    tag: "10 • CMOS SRAM",
    source: "uj",
    trap: false,
    q: "Hány visszacsatolt CMOS inverter alkotja az 1 bites CMOS SRAM cella tárolóhurkát?",
    a: "2 inverter, 4 tranzisztorral.",
    w: [
      "1 inverter, 2 diódával.",
      "4 inverter, 8 ellenállással.",
      "3 BJT, egy kondenzátorral."
    ],
    why: "10. előadás 65–66. dia: két keresztbecsatolt CMOS inverter (4 MOS tranzisztor) alkotja a bistabil tárolóhurkot (ehhez kapcsolódik még 2 címző tranzisztor a 6T cellában)."
  },
  {
    id: 254,
    topic: 10,
    cat: "t10",
    tag: "10 • D Flip-Flop",
    source: "uj",
    trap: false,
    q: "Milyen kapuk vezérlik az adatbeírást és tárolást a CMOS D flip-flop áramkörben?",
    a: "CMOS átviteli kapukkal.",
    w: [
      "Szupresszor-diódákkal.",
      "Induktív relétekercsekkel.",
      "Optikai transzformátorral."
    ],
    why: "10. előadás 68. dia: párhuzamos NMOS+PMOS tranzisztorpárból épülő CMOS átviteli (transmission) kapukat vezérel a CLK és negált CLK."
  },
  {
    id: 255,
    topic: 10,
    cat: "t10",
    tag: "10 • DRL jelszint",
    source: "uj",
    trap: false,
    q: "Diódás-ellenállásos VAGY kapuban +5 V táp és 0,6 V dióda nyitófeszültség mellett mekkora a kimeneti magas („1”) szint?",
    a: "4,4 V",
    w: [
      "5,0 V",
      "0,6 V",
      "2,5 V"
    ],
    why: "10. előadás 14. dia: a nyitó diódán esik 0,6 V, így a kimenet 5 V - 0,6 V = 4,4 V."
  },
  {
    id: 256,
    topic: 10,
    cat: "t10",
    tag: "10 • Modern CMOS",
    source: "uj",
    trap: false,
    q: "Milyen hosszegység váltja fel a nanométert a jövőbeli félvezető technológiai csomópontok jelölésében?",
    a: "Angstrom",
    w: [
      "Pikométer",
      "Mikrométer",
      "Milliméter"
    ],
    why: "10. előadás 70. dia: az N3, N2 jelölések után az A14, A10, A7, A5, A3, A2 csomópontok Angstrom (Å = 0,1 nm) alapúak."
  },
  {
    id: 257,
    topic: 11,
    cat: "t11",
    tag: "11 • CAE / BOM",
    source: "uj",
    trap: false,
    q: "Mit tartalmaz az áramkörtervezés CAE fázisában készülő BOM lista?",
    a: "A beépítendő alkatrészek tételes listáját.",
    w: [
      "A nyomtatott áramkör rézmaratási raszterét.",
      "A késztermék IP vízvédelmi minősítését.",
      "Az alkatrészek Weibull-hibagörbéjét."
    ],
    why: "11. előadás 11. dia: Bill of Materials (BOM) = az áramkör alkatrészeinek és paramétereinek „bevásárlólistája”."
  },
  {
    id: 258,
    topic: 11,
    cat: "t11",
    tag: "11 • EDA folyamat",
    source: "uj",
    trap: false,
    q: "Mit nevezünk az áramkörtervezésben előre/hátra annotációnak?",
    a: "Oda-vissza módosítást a terv fázisai között.",
    w: [
      "A NYÁK külső méretének gépi maratását.",
      "Az alkatrészek kézi beültetési sorrendjét.",
      "A hálózati főkapcsoló elhelyezési szabályát."
    ],
    why: "11. előadás 10. dia: iteratív folyamatként a layout és a sematikus terv közti kétirányú változás-átvezetést jelenti."
  },
  {
    id: 259,
    topic: 11,
    cat: "t11",
    tag: "11 • EMC zavarforrások",
    source: "uj",
    trap: false,
    q: "Az EMC tervezésben az alábbiak közül melyik minősül természetes zavarforrásnak?",
    a: "Villámlás és naptevékenység.",
    w: [
      "Teljesítményrelék és motorok.",
      "Rádióadók és radarberendezések.",
      "Kapcsolóüzemű egyenirányítók."
    ],
    why: "11. előadás 15. dia: természetes = villámlás, kozmikus sugárzás, naptevékenység; a relék, motorok, adók mesterségesek."
  },
  {
    id: 260,
    topic: 11,
    cat: "t11",
    tag: "11 • Érintésvédelem",
    source: "uj",
    trap: false,
    q: "Mi jellemzi az I., illetve a III. érintésvédelmi osztályú készülékeket?",
    a: "I.: védőföldelt | III.: törpefeszültségű",
    w: [
      "I.: kettős szigetelésű | III.: védőföldelt",
      "I.: burkolatlan | III.: nagyfeszültségű",
      "I.: törpefeszültségű | III.: kettős szigetelésű"
    ],
    why: "11. előadás 18. dia: I. = zöld-sárga védőföldelés; II. = kettős szigetelő burkolat; III. = 24–50 V_{eff} AC törpefeszültség."
  },
  {
    id: 261,
    topic: 11,
    cat: "t11",
    tag: "11 • Szabványos konstrukció",
    source: "uj",
    trap: false,
    q: "Mi a fő hátránya a teljesen szabványokra épülő (IEC TC 48) készülékmegvalósításnak?",
    a: "Kötött tervezés, túltervezettség és drágább nagy szériában.",
    w: [
      "Nem teszi lehetővé szabványos dobozok kiválasztását.",
      "Növeli a rejtett mechanikai hibák előfordulását.",
      "Kizárólag egyedi tömegtermékeknél alkalmazható."
    ],
    why: "11. előadás 22. dia: kevesebb a rejtett hiba, de megköti a tervező kezét, túltervezett és nagy sorozatban gazdaságtalan."
  },
  {
    id: 262,
    topic: 11,
    cat: "t11",
    tag: "11 • Hibaráta eloszlások",
    source: "uj",
    trap: false,
    q: "Mely alkatrészek meghibásodását írja le a növekvő hibarátájú Normál (Gauss) eloszlás?",
    a: "Izzólámpa, relé és kapcsoló.",
    w: [
      "Szilícium integrált áramkörök.",
      "Réteg- és fémfilm-ellenállások.",
      "Optikai fénykábelek és üvegcsövek."
    ],
    why: "11. előadás 42–43. dia: a bekapcsolva gyorsan öregedő, kopó alkatrészek (izzólámpa, relé, kapcsoló) Normál eloszlásúak; az IC/ellenállás exponenciális."
  },
  {
    id: 263,
    topic: 11,
    cat: "t11",
    tag: "11 • Megbízhatóság",
    source: "uj",
    trap: false,
    q: "Mi az összefüggés a megbízhatósági függvény R(t) és a meghibásodási függvény F(t) között?",
    a: "R(t) = 1 - F(t)",
    w: [
      "R(t) = 1 + F(t)",
      "R(t) = -F(t)",
      "R(t) = frac(1, F(t))"
    ],
    why: "11. előadás 36–37. dia: R(t) = 1 - F(t), amely 1-ről indul és 0-hoz tart (nem idő dimenziójú valószínűség)."
  },
  {
    id: 264,
    topic: 11,
    cat: "t11",
    tag: "11 • Minőségellenőrzés",
    source: "uj",
    trap: false,
    q: "Mire szolgál a gyártásközi minőségellenőrzésben az AXI (Automatic X-ray Inspection)?",
    a: "Rejtett forraszkötések röntgenes ellenőrzésére.",
    w: [
      "A termék várható élettartamának szimulációjára.",
      "A nyomtatott áramkör rétegeinek kifúrására.",
      "A késztermékek érintésvédelmi osztályozására."
    ],
    why: "11. előadás 33. dia: AXI = automatikus röntgenes vizsgálat (pl. BGA golyók alatti zárlat/üreg feltárása); AOI = optikai; ICT = áramköri teszt."
  },
  {
    id: 265,
    topic: 12,
    cat: "t12",
    tag: "12 • NYÁK felépítése",
    source: "uj",
    trap: false,
    q: "Milyen anyag a legelterjedtebb FR4 NYÁK-hordozó, és mi a „via” szerepe?",
    a: "Üvegszálas epoxigyanta; a via rétegeket köt össze.",
    w: [
      "Tiszta szilíciumlapka; a via az alkatrész hőelvezetője.",
      "Kerámia szigetelő; a via a tápfeszültség olvadóbiztosítéka.",
      "Poliamid fólia; a via a forrasztásgátló zöld lakk."
    ],
    why: "12. előadás 3. dia: az FR4 üvegszál-erősítésű epoxigyanta, a via pedig a több réteg rézfóliáját összekötő fémezett furat."
  },
  {
    id: 266,
    topic: 12,
    cat: "t12",
    tag: "12 • Interconnect",
    source: "uj",
    trap: false,
    q: "Mit jelent a chipeknél az első szintű összeköttetés („first level interconnect”)?",
    a: "A chip és a chiptartó közötti összeköttetést.",
    w: [
      "A chiptartó és a NYÁK hordozó közötti összeköttetést.",
      "Két nyomtatott áramköri kártya közötti kábelezést.",
      "A tápegység és a hálózati konnektor összekötését."
    ],
    why: "12. előadás 20. dia: 1. szint = szilícium chip és tokozás/chiptartó között; 2. szint = chiptartó és szerelőlemez között."
  },
  {
    id: 267,
    topic: 12,
    cat: "t12",
    tag: "12 • THT vs SMT",
    source: "uj",
    trap: false,
    q: "Mi a furatszerelt (THT) technológia fő hátránya a felületszerelt (SMT) technológiához képest?",
    a: "Mindkét oldalt igényli, nagy helyet foglal.",
    w: [
      "Egyáltalán nem forrasztható ólommentesen.",
      "Kizárólag rugós foglalatban rögzíthető.",
      "Csak egyetlen huzalozási réteggel működik."
    ],
    why: "12. előadás: a THT átmenő furatai a NYÁK mindkét oldalát elfoglalják, nagyobb az alkatrész, és ~40 kivezetés felett nehéz gépesíteni."
  },
  {
    id: 268,
    topic: 12,
    cat: "t12",
    tag: "12 • Tokozások",
    source: "uj",
    trap: false,
    q: "Mely tokozások tartoznak a kerület menti (perimeter) felületszerelt IC-tokok közé?",
    a: "SOIC, QFP és QFN.",
    w: [
      "BGA, LGA és PGA.",
      "DIP, TO-220 és TO-3.",
      "FR4, SAC és Type 6."
    ],
    why: "12. előadás 21. dia: perimeter (széleken kivezetett) SMD = SOIC, PLCC, QFP, QFN; területi (area array) = BGA, LGA."
  },
  {
    id: 269,
    topic: 12,
    cat: "t12",
    tag: "12 • Forraszötvözetek",
    source: "uj",
    trap: false,
    q: "Mekkora a hagyományos ólmos Sn63/Pb37, illetve az ólommentes SAC forraszötvözet olvadáspontja?",
    a: "Ólmos: 183 °C | Ólommentes SAC: ~217–221 °C",
    w: [
      "Ólmos: 250 °C | Ólommentes SAC: ~139 °C",
      "Ólmos: 100 °C | Ólommentes SAC: ~183 °C",
      "Ólmos: 320 °C | Ólommentes SAC: ~400 °C"
    ],
    why: "12. előadás: az eutektikus Sn63/Pb37 olvadáspontja 183 °C, az ólommentes SAC (Sn/Ag/Cu) 217–221 °C, az újraömlesztés csúcsa ~250 °C."
  },
  {
    id: 270,
    topic: 12,
    cat: "t12",
    tag: "12 • Folyasztószer",
    source: "uj",
    trap: false,
    q: "Mi a folyasztószer (flux) elsődleges feladata forrasztás során?",
    a: "A fémfelületek oxidmentesítése.",
    w: [
      "A kész áramkör vízálló lakkozása.",
      "A NYÁK furatainak mechanikus maratása.",
      "Az ólommentes ötvözet lehűtése."
    ],
    why: "12. előadás: a flux eltávolítja az oxidréteget a fémfelületekről és elősegíti a megolvadt forrasz terülését."
  },
  {
    id: 271,
    topic: 12,
    cat: "t12",
    tag: "12 • Reflow gyártás",
    source: "uj",
    trap: false,
    q: "Mi az újraömlesztéses (reflow) SMD gyártás fő lépéseinek helyes sorrendje?",
    a: "Pasztafelvitel – beültetés – újraömlesztés.",
    w: [
      "Beültetés – pasztafelvitel – hullámforrasztás.",
      "Újraömlesztés – stencilnyomtatás – beültetés.",
      "Furatkészítés – THT beültetés – pasztamosás."
    ],
    why: "12. előadás: stencilnyomtatás (pasztafelvitel) -> pick&place / collect&place beültetés -> konvekciós kemencés újraömlesztés."
  },
  {
    id: 272,
    topic: 12,
    cat: "t12",
    tag: "12 • Hőprofil",
    source: "uj",
    trap: false,
    q: "Mi a reflow forrasztási hőprofil négy egymást követő szakasza?",
    a: "Melegítés – hőntartás – újraömlesztés – hűlés.",
    w: [
      "Hűlés – hőntartás – melegítés – szitázás.",
      "Mosás – maratás – beültetés – röntgenezés.",
      "Előfeszítés – letörés – vágás – hűlés."
    ],
    why: "12. előadás 36. dia: a 4 szakasz sorrendben: melegítés (előmelegítés), hőntartás (soak), újraömlesztés (reflow peak ~250 °C), hűlés."
  },
  {
    id: 273,
    topic: 12,
    cat: "t12",
    tag: "12 • Értéksorok / IMSC",
    source: "imsc",
    imsc: true,
    trap: false,
    q: "Hány elemet tartalmaz egy dekádon belül a 10%-os, illetve az 1%-os tűrésű szabványos értéksor?",
    a: "10%: 12 elem | 1%: 96 elem",
    w: [
      "10%: 6 elem | 1%: 24 elem",
      "10%: 24 elem | 1%: 48 elem",
      "10%: 10 elem | 1%: 100 elem"
    ],
    why: "12. előadás 8. dia: E6 (±20%), E12 (±10%), E24 (±5%), E48 (±2%), E96 (±1%), E192 (±0,5%)."
  },
  {
    id: 274,
    topic: 12,
    cat: "t12",
    tag: "12 • SMD méretek",
    source: "uj",
    trap: false,
    q: "Az alábbi szabványos SMD méretkódok közül melyik jelöli a legnagyobb fizikai méretű és teljesítményű ellenállást?",
    a: "1206",
    w: [
      "0805",
      "0603",
      "0402"
    ],
    why: "12. előadás 18. dia: 1206 (1/4 W) > 0805 (1/8 W) > 0603 (1/10 W) > 0402 (1/16 W) > 0201 > 01005."
  },
  {
    id: 275,
    topic: 13,
    cat: "t13",
    tag: "13 • Hőérzékelők",
    source: "uj",
    trap: false,
    q: "Milyen fizikai hatáson alapul a hőelem (thermocouple) feszültségkeltése?",
    a: "A Seebeck-effektuson két különböző fémnél.",
    w: [
      "A piezoelektromos kristály összenyomásán.",
      "A belső fotoelektromos töltésszétválasztáson.",
      "A félvezető átmenet Zener-letörésén."
    ],
    why: "13. előadás 21. dia: két különböző fém melegpontján a Seebeck-hatás mV nagyságrendű termofeszültséget kelt."
  },
  {
    id: 276,
    topic: 13,
    cat: "t13",
    tag: "13 • Kommunikáció",
    source: "uj",
    trap: false,
    q: "Mi a különbség a szimplex és a félduplex szenzoros jelátvitel között?",
    a: "A szimplex egyirányú, a félduplex váltakozó kétirányú.",
    w: [
      "A szimplex szimultán kétirányú, a félduplex csak analóg.",
      "Mindkettő egyszerre ad és vesz azonos csatornán.",
      "A félduplex csak optikai szálon működik."
    ],
    why: "13. előadás 16. dia: szimplex = egyirányú; félduplex = időben megosztott kétirányú; duplex = szimultán kétirányú."
  },
  {
    id: 277,
    topic: 13,
    cat: "t13",
    tag: "13 • Szenzorillesztés",
    source: "uj",
    trap: false,
    q: "Miért előnyös a passzív ellenállásos szenzorok Wheatstone-hidas illesztése?",
    a: "Nagy pontosságot és jó zavar- és hőkompenzációt ad.",
    w: [
      "Közvetlenül optikai fénykábelre csatlakoztatható.",
      "Csökkenti a szenzor mechanikai tömegét.",
      "Nincs szüksége semmilyen külső tápfeszültségre."
    ],
    why: "13. előadás 9. dia: a hídáramkör kiegyenlítése révén pontos és kiválóan védett a közös módusú zavarokkal szemben."
  },
  {
    id: 278,
    topic: 13,
    cat: "t13",
    tag: "13 • Tömbi MEMS",
    source: "uj",
    trap: false,
    q: "Milyen gyártási eljárással készül a tömbi (bulk) mikromechanikai MEMS gyorsulásérzékelő?",
    a: "Nedves maratással és anódos bondolással.",
    w: [
      "Hullámforrasztással és szitanyomtatással.",
      "Áldozati rétegen növesztett műanyag fóliával.",
      "Ólommentes reflow kemencés öntéssel."
    ],
    why: "13. előadás 25. dia: tömbi MEMS = szilíciumból nedves kémiai maratás + anódos bondolás (200–400 fF); felületi MEMS = áldozati réteg."
  },
  {
    id: 279,
    topic: 13,
    cat: "t13",
    tag: "13 • MEMS giroszkóp",
    source: "uj",
    trap: false,
    q: "Milyen fizikai erőhatás mérésén alapul a rezgetett MEMS giroszkóp működése?",
    a: "A Coriolis-erő mérésén.",
    w: [
      "A Coulomb-erő mérésén.",
      "A Hall-feszültség mérésén.",
      "A Seebeck-effektuson."
    ],
    why: "13. előadás 28–29. dia: a rezgetett hangvilla elvű giroszkóp elfordulásakor fellépő Coriolis-erő téríti ki a kapacitív érzékelőt."
  },
  {
    id: 280,
    topic: 13,
    cat: "t13",
    tag: "13 • Térbeli UI (Wii)",
    source: "uj",
    trap: false,
    q: "Milyen optikai eljárást használ a Wiimote az abszolút irányzékkövetéshez a gyorsulásmérő mellett?",
    a: "IR kamerás háromszögelést.",
    w: [
      "Lézeres időrepülési mérést.",
      "Ultrahangos Doppler-radart.",
      "Fémérintkezős potenciométert."
    ],
    why: "13. előadás 27. dia: a kontroller elején lévő PixArt IR kamera a Sensor Bar két oldalán világító IR LED pontokból háromszögel."
  },
  {
    id: 281,
    topic: 13,
    cat: "t13",
    tag: "13 • Szenzortípusok",
    source: "uj",
    trap: false,
    q: "Mi a különbség a generátor típusú és a modulátor típusú szenzor működése között?",
    a: "A generátor feszültséget termel, a modulátor jelet módosít.",
    w: [
      "A generátor csak digitális jelet ad, a modulátor csak analógot.",
      "A generátorhoz mindig külön külső tápfeszültség szükséges.",
      "A modulátor maga állítja elő a tápfeszültséget fényből."
    ],
    why: "13. előadás 5. dia: generátor (pl. hőelem) közvetlenül feszültséget ad; modulátor (pl. termisztor) a ráküldött segédjelet módosítja."
  },
  {
    id: 282,
    topic: 13,
    cat: "t13",
    tag: "13 • Integrációs szintek",
    source: "uj",
    trap: false,
    q: "Milyen egységgel bővül az integrált szenzor a 3. integrációs szinten a 2. szintű A/D átalakító után?",
    a: "Beépített digitális jelfeldolgozóval.",
    w: [
      "Analóg RC oszcillátorral.",
      "Hálózati transzformátorral.",
      "Külső potenciométeres osztóval."
    ],
    why: "13. előadás 13. dia: 1. szint [SE][SC] -> 2. szint [SE][SC][A/D] (busz-kompatibilis) -> 3. szint [SE][SC][A/D][DSP]."
  }
];

// ============================================================================
// DINAMIKUS, RANDOM SZÁMOLÓS KÉRDÉS-GENERÁTOROK (minden új vizsgán friss számokkal!)
// ============================================================================
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function uniqueWrongs(correct, candidates) {
  const out = [];
  const seen = new Set([correct]);
  for (const c of candidates) {
    if (!seen.has(c)) {
      seen.add(c);
      out.push(c);
      if (out.length === 3) break;
    }
  }
  let bump = 1;
  while (out.length < 3) {
    const fallback = `${correct} (variáns ${bump++})`;
    if (!seen.has(fallback)) {
      seen.add(fallback);
      out.push(fallback);
    }
  }
  return out;
}

window.DYNAMIC_QUESTION_TEMPLATES = [
  // 1. Feszültségosztó (Topic 4)
  {
    key: "dyn_feszultsegoszto",
    topic: 4,
    cat: "t04",
    tag: "04 • Feszültségosztó (Számolás)",
    generate() {
      const pairs = [
        [5, 5, 10], [10, 10, 5], [10, 30, 12], [20, 10, 15],
        [4, 12, 16], [10, 40, 10], [15, 5, 20], [10, 20, 9]
      ];
      const [r1, r2, ube] = pick(pairs);
      const u1 = Number(((ube * r1) / (r1 + r2)).toFixed(2));
      const u2 = Number(((ube * r2) / (r1 + r2)).toFixed(2));
      const fmt = (x) => String(x).replace(".", ",");
      const a = `U_{R1} = ${fmt(u1)} V | U_{R2} = ${fmt(u2)} V`;
      const w = uniqueWrongs(a, [
        `U_{R1} = ${fmt(u2)} V | U_{R2} = ${fmt(u1)} V`,
        `U_{R1} = ${fmt(ube)} V | U_{R2} = ${fmt(ube)} V`,
        `U_{R1} = ${fmt(Number((ube / 2).toFixed(2)))} V | U_{R2} = ${fmt(u2)} V`,
        `U_{R1} = ${fmt(u1)} V | U_{R2} = ${fmt(ube)} V`,
        `U_{R1} = ${fmt(Number((ube / 4).toFixed(2)))} V | U_{R2} = ${fmt(Number(((ube * 3) / 4).toFixed(2)))} V`,
        `U_{R1} = 0 V | U_{R2} = ${fmt(ube)} V`
      ]);
      return {
        q: `FESZÜLTSÉGOSZTÓ: Két sorba kapcsolt ellenállás: R_{1} = ${r1} kΩ, R_{2} = ${r2} kΩ, U_{be} = ${ube} V. Mekkora feszültség esik az egyes ellenállásokon?`,
        a,
        w,
        why: `Soros kapcsolásnál a feszültség az ellenállásokkal egyenes arányban oszlik: U_{R1} = ${ube}·frac(${r1}, ${r1 + r2}) = ${fmt(u1)} V, U_{R2} = ${ube}·frac(${r2}, ${r1 + r2}) = ${fmt(u2)} V.`
      };
    }
  },
  // 2. Áramosztó (Topic 4)
  {
    key: "dyn_aramoszto",
    topic: 4,
    cat: "t04",
    tag: "04 • Áramosztó (Számolás)",
    generate() {
      const pairs = [
        [10, 20, 30], [20, 10, 30], [5, 15, 40], [30, 10, 20],
        [10, 40, 25], [6, 12, 18], [5, 5, 10]
      ];
      const [r1, r2, ibe] = pick(pairs);
      const i1 = Number(((ibe * r2) / (r1 + r2)).toFixed(2));
      const i2 = Number(((ibe * r1) / (r1 + r2)).toFixed(2));
      const fmt = (x) => String(x).replace(".", ",");
      const a = `I_{R1} = ${fmt(i1)} mA | I_{R2} = ${fmt(i2)} mA`;
      const w = uniqueWrongs(a, [
        `I_{R1} = ${fmt(i2)} mA | I_{R2} = ${fmt(i1)} mA`,
        `I_{R1} = ${fmt(ibe)} mA | I_{R2} = ${fmt(ibe)} mA`,
        `I_{R1} = ${fmt(Number((ibe / 2).toFixed(2)))} mA | I_{R2} = ${fmt(i2)} mA`,
        `I_{R1} = ${fmt(i1)} mA | I_{R2} = ${fmt(i1)} mA`,
        `I_{R1} = ${fmt(Number((ibe / 4).toFixed(2)))} mA | I_{R2} = ${fmt(Number(((ibe * 3) / 4).toFixed(2)))} mA`,
        `I_{R1} = 0 mA | I_{R2} = ${fmt(ibe)} mA`
      ]);
      return {
        q: `ÁRAMOSZTÓ: Két párhuzamosan kapcsolt ellenállás: R_{1} = ${r1} kΩ, R_{2} = ${r2} kΩ, I_{be} = ${ibe} mA. Mekkora áram folyik az egyes ellenállásokon?`,
        a,
        w,
        why: `Párhuzamos ágakban az áram az ellenállással FORDÍTOTT arányban oszlik (kisebb ellenálláson nagyobb áram!): I_{R1} = ${ibe}·frac(${r2}, ${r1 + r2}) = ${fmt(i1)} mA, I_{R2} = ${fmt(i2)} mA.`
      };
    }
  },
  // 3. Effektív <-> Csúcsérték (Topic 4)
  {
    key: "dyn_rms",
    topic: 4,
    cat: "t04",
    tag: "04 • AC RMS / Csúcsérték (Számolás)",
    generate() {
      const cases = [
        { askPeak: true, eff: 230, peak: 325.2 },
        { askPeak: false, eff: 230, peak: 325.2 },
        { askPeak: true, eff: 100, peak: 141.4 },
        { askPeak: false, eff: 100, peak: 141.4 },
        { askPeak: true, eff: 12, peak: 17.0 },
        { askPeak: true, eff: 400, peak: 565.7 },
        { askPeak: false, eff: 110, peak: 155.6 }
      ];
      const c = pick(cases);
      const fmt = (x) => String(x).replace(".", ",");
      if (c.askPeak) {
        const a = `${fmt(c.peak)} V`;
        const w = uniqueWrongs(a, [
          `${fmt(Number((c.eff / Math.SQRT2).toFixed(1)))} V`,
          `${fmt(c.eff * 2)} V`,
          `${fmt(Number((c.eff * 1.732).toFixed(1)))} V`
        ]);
        return {
          q: `Mekkora a ${c.eff} V effektív értékű szinuszos váltakozó feszültség csúcsértéke (amplitúdója)?`,
          a,
          w,
          why: `U_{max} = sqrt(2) · U_{eff} ≈ 1,4142 · ${c.eff} ≈ ${fmt(c.peak)} V.`
        };
      }
      const a = `${fmt(c.eff)} V`;
      const w = uniqueWrongs(a, [
        `${fmt(Number((c.peak * Math.SQRT2).toFixed(1)))} V`,
        `${fmt(Number((c.peak / 2).toFixed(1)))} V`,
        `${fmt(Number((c.peak / 1.732).toFixed(1)))} V`
      ]);
      return {
        q: `Mekkora a ${fmt(c.peak)} V csúcsértékű szinuszos váltakozó feszültség effektív (RMS) értéke?`,
        a,
        w,
        why: `U_{eff} = frac(U_{max}, sqrt(2)) ≈ 0,7071 · ${fmt(c.peak)} ≈ ${fmt(c.eff)} V.`
      };
    }
  },
  // 4. Transzformátor áttétel (Topic 4)
  {
    key: "dyn_trafo",
    topic: 4,
    cat: "t04",
    tag: "04 • Transzformátor (Számolás)",
    generate() {
      const cases = [
        [1000, 100, 230],
        [500, 100, 230],
        [200, 1000, 12],
        [400, 100, 100],
        [100, 500, 24]
      ];
      const [np, nsz, up] = pick(cases);
      const usz = Number(((up * nsz) / np).toFixed(1));
      const fmt = (x) => String(x).replace(".", ",");
      const a = `${fmt(usz)} V`;
      const w = uniqueWrongs(a, [
        `${fmt(Number(((up * np) / nsz).toFixed(1)))} V`,
        `${fmt(up)} V`,
        `${fmt(Number((usz / 2).toFixed(1)))} V`,
        `${fmt(Number((usz * 2).toFixed(1)))} V`
      ]);
      return {
        q: `Egy ideális transzformátor primer menetszáma N_{p} = ${np}, szekunder menetszáma N_{sz} = ${nsz}. Ha a primer feszültség U_{p} = ${up} V, mekkora a szekunder feszültség (U_{sz})?`,
        a,
        w,
        why: `frac(U_{p}, U_{sz}) = frac(N_{p}, N_{sz}) => U_{sz} = ${up} · frac(${nsz}, ${np}) = ${fmt(usz)} V.`
      };
    }
  },
  // 5. RC Időállandó számolás (Topic 5)
  {
    key: "dyn_rc_tau",
    topic: 5,
    cat: "t05",
    tag: "05 • Időállandó (Számolás)",
    generate() {
      const cases = [
        { rLabel: "10 kΩ", cLabel: "10 nF", a: "100 μs", w1: "100 ms", w2: "1 ms", w3: "10 μs" },
        { rLabel: "10 kΩ", cLabel: "100 nF", a: "1 ms", w1: "100 μs", w2: "10 ms", w3: "1 s" },
        { rLabel: "1 kΩ", cLabel: "10 μF", a: "10 ms", w1: "10 μs", w2: "100 ms", w3: "1 ms" },
        { rLabel: "100 kΩ", cLabel: "1 μF", a: "100 ms", w1: "10 ms", w2: "100 μs", w3: "1 s" },
        { rLabel: "4,7 kΩ", cLabel: "100 nF", a: "470 μs", w1: "47 ms", w2: "4,7 ms", w3: "47 μs" }
      ];
      const c = pick(cases);
      return {
        q: `Mekkora egy soros RC tag időállandója (τ), ha R = ${c.rLabel} és C = ${c.cLabel}?`,
        a: c.a,
        w: [c.w1, c.w2, c.w3],
        why: `τ = R · C = ${c.rLabel} · ${c.cLabel} = ${c.a}. (Tipp: kΩ · μF = ms, kΩ · nF = μs!)`
      };
    }
  },
  // 6. Neminvertáló műveleti erősítő (Topic 9)
  {
    key: "dyn_opa_noninv",
    topic: 9,
    cat: "t09",
    tag: "09 • Neminvertáló OPA (Számolás)",
    generate() {
      const pairs = [
        [200, 5], [100, 10], [90, 10], [40, 10], [150, 5], [30, 10]
      ];
      const [rv, r1] = pick(pairs);
      const gain = 1 + rv / r1;
      const ratioOnly = rv / r1;
      const a = `A = ${gain}`;
      const w = uniqueWrongs(a, [
        `A = ${ratioOnly}`,
        `A = -${ratioOnly}`,
        `A = ${Number((r1 / rv).toFixed(3))}`,
        `A = ${gain + 1}`
      ]);
      return {
        q: `Neminvertáló műveleti erősítő alapkapcsolásában R_{v} (visszacsatoló) = ${rv} kΩ és R_{1} = ${r1} kΩ. Mekkora a feszültségerősítés (A)?`,
        a,
        w,
        why: `Neminvertáló kapcsolásnál A = 1 + frac(R_{v}, R_{1}) = 1 + frac(${rv}, ${r1}) = ${gain} (vigyázz, ne felejtsd el a +1-et!).`
      };
    }
  },
  // 7. Invertáló műveleti erősítő (Topic 9)
  {
    key: "dyn_opa_inv",
    topic: 9,
    cat: "t09",
    tag: "09 • Invertáló OPA (Számolás)",
    generate() {
      const pairs = [
        [100, 10, 0.5], [50, 10, 1], [40, 20, 2], [200, 20, 0.4]
      ];
      const [rv, r1, ube] = pick(pairs);
      const gain = -(rv / r1);
      const uki = Number((gain * ube).toFixed(1));
      const fmt = (x) => String(x).replace(".", ",");
      const a = `U_{ki} = ${fmt(uki)} V`;
      const w = uniqueWrongs(a, [
        `U_{ki} = +${fmt(Math.abs(uki))} V`,
        `U_{ki} = ${fmt(Number((-(1 + rv / r1) * ube).toFixed(1)))} V`,
        `U_{ki} = +${fmt(Number(((1 + rv / r1) * ube).toFixed(1)))} V`,
        `U_{ki} = ${fmt(Number((-(r1 / rv) * ube).toFixed(2)))} V`
      ]);
      return {
        q: `Invertáló műveleti erősítő alapkapcsolásában R_{v} = ${rv} kΩ, R_{1} = ${r1} kΩ, a bemenő egyenfeszültség U_{be} = +${fmt(ube)} V (táp ±15 V). Mekkora a kimeneti feszültség?`,
        a,
        w,
        why: `Invertáló kapcsolásnál A = -frac(R_{v}, R_{1}) = ${gain}, tehát U_{ki} = ${gain} · ${fmt(ube)} = ${fmt(uki)} V.`
      };
    }
  },
  // 8. Teljesítmény ellenálláson (Topic 2/3)
  {
    key: "dyn_power",
    topic: 3,
    cat: "t01_03",
    tag: "03 • Teljesítmény (Számolás)",
    generate() {
      const cases = [
        [10, 50], [12, 24], [20, 100], [5, 25], [24, 120]
      ];
      const [u, r] = pick(cases);
      const p = Number(((u * u) / r).toFixed(2));
      const fmt = (x) => String(x).replace(".", ",");
      const a = `${fmt(p)} W`;
      const w = uniqueWrongs(a, [
        `${fmt(Number((u / r).toFixed(2)))} W`,
        `${fmt(u * r)} W`,
        `${fmt(Number((p * 2).toFixed(2)))} W`,
        `${fmt(Number((u * u * r).toFixed(1)))} W`
      ]);
      return {
        q: `Egy R = ${r} Ω értékű ellenállásra állandó U = ${u} V egyenfeszültséget kapcsolunk. Mekkora teljesítmény alakul hővé az ellenálláson?`,
        a,
        w,
        why: `P = frac(U^2, R) = frac(${u}^2, ${r}) = ${fmt(p)} W.`
      };
    }
  },
  // 9. Kondenzátor töltése Q = C · U (Topic 1)
  {
    key: "dyn_capacitor_qu",
    topic: 1,
    cat: "t01_03",
    tag: "01 • Kondenzátor töltése (Számolás)",
    generate() {
      const cases = [
        [10, 5], [20, 12], [100, 10], [47, 10], [22, 5], [50, 8]
      ];
      const [c, u] = pick(cases);
      const qVal = c * u;
      const fmt = (x) => String(x).replace(".", ",");
      const a = `${qVal} μC`;
      const w = uniqueWrongs(a, [
        `${fmt(Number((c / u).toFixed(1)))} μC`,
        `${fmt(Number((0.5 * c * u * u).toFixed(1)))} μC`,
        `${qVal * 2} μC`,
        `${c + u} μC`
      ]);
      return {
        q: `Mekkora elektromos töltést (Q) tárol egy C = ${c} μF kapacitású kondenzátor, ha U = ${u} V feszültségre töltjük fel?`,
        a,
        w,
        why: `Q = C · U = ${c} μF · ${u} V = ${qVal} μC.`
      };
    }
  },
  // 10. Thevenin -> Norton áramforrás (Topic 4)
  {
    key: "dyn_thevenin_norton",
    topic: 4,
    cat: "t04",
    tag: "04 • Thevenin–Norton (Számolás)",
    generate() {
      const cases = [
        [12, 4], [24, 6], [10, 5], [15, 3], [20, 4], [18, 9]
      ];
      const [u0, rb] = pick(cases);
      const i0 = u0 / rb;
      const a = `I_{0} = ${i0} A, párhuzamos R_{b} = ${rb} Ω`;
      const w = uniqueWrongs(a, [
        `I_{0} = ${i0} A, soros R_{b} = ${rb} Ω`,
        `I_{0} = ${u0 * rb} A, párhuzamos R_{b} = ${rb} Ω`,
        `I_{0} = ${u0} A, párhuzamos R_{b} = ${i0} Ω`,
        `I_{0} = ${i0 * 2} A, párhuzamos R_{b} = ${rb * 2} Ω`
      ]);
      return {
        q: `Egy Thevenin-helyettesítőkép adatai: U_{0} = ${u0} V és soros R_{b} = ${rb} Ω. Mekkora az ezzel egyenértékű Norton-helyettesítőkép forrásárama és belső ellenállása?`,
        a,
        w,
        why: `Átalakításnál R_{b} nem változik (${rb} Ω), csak párhuzamos lesz; I_{0} = frac(U_{0}, R_{b}) = frac(${u0}, ${rb}) = ${i0} A.`
      };
    }
  },
  // 11. Párhuzamos eredő ellenállás (Topic 4)
  {
    key: "dyn_parallel_res",
    topic: 4,
    cat: "t04",
    tag: "04 • Párhuzamos eredő (Számolás)",
    generate() {
      const cases = [
        [6, 3], [12, 4], [20, 5], [12, 6], [15, 30], [10, 10], [8, 8]
      ];
      const [r1, r2] = pick(cases);
      const re = (r1 * r2) / (r1 + r2);
      const a = `${re} kΩ`;
      const w = uniqueWrongs(a, [
        `${r1 + r2} kΩ`,
        `${(r1 + r2) / 2} kΩ`,
        `${r1 * r2} kΩ`,
        `${Math.max(1, r1 - r2)} kΩ`,
        `${re * 2} kΩ`
      ]);
      return {
        q: `Mekkora az eredő ellenállása két párhuzamosan kapcsolt ellenállásnak, ha R_{1} = ${r1} kΩ és R_{2} = ${r2} kΩ?`,
        a,
        w,
        why: `R_{e} = frac(R_{1} · R_{2}, R_{1} + R_{2}) = frac(${r1} · ${r2}, ${r1 + r2}) = ${re} kΩ.`
      };
    }
  },
  // 12. RL Időállandó számolás (Topic 5)
  {
    key: "dyn_rl_tau",
    topic: 5,
    cat: "t05",
    tag: "05 • RL Időállandó (Számolás)",
    generate() {
      const cases = [
        { lLabel: "100 mH", rLabel: "100 Ω", a: "1 ms", w: ["10 ms", "100 μs", "10 s"] },
        { lLabel: "50 mH", rLabel: "1 kΩ", a: "50 μs", w: ["50 ms", "500 μs", "5 ms"] },
        { lLabel: "200 mH", rLabel: "50 Ω", a: "4 ms", w: ["10 ms", "400 μs", "250 μs"] },
        { lLabel: "10 mH", rLabel: "100 Ω", a: "100 μs", w: ["1 ms", "10 μs", "1 s"] }
      ];
      const c = pick(cases);
      return {
        q: `Mekkora egy soros R–L tag időállandója (τ), ha L = ${c.lLabel} és R = ${c.rLabel}?`,
        a: c.a,
        w: c.w,
        why: `RL tagnál τ = frac(L, R) = frac(${c.lLabel}, ${c.rLabel}) = ${c.a}.`
      };
    }
  },
  // 13. BJT kollektoráram (Topic 8)
  {
    key: "dyn_bjt_ic",
    topic: 8,
    cat: "t06_08",
    tag: "08 • BJT áramerősítés (Számolás)",
    generate() {
      const cases = [
        [20, 100], [50, 100], [25, 200], [40, 150], [30, 200], [10, 250]
      ];
      const [ibUa, beta] = pick(cases);
      const icMa = Number(((ibUa * beta) / 1000).toFixed(1));
      const fmt = (x) => String(x).replace(".", ",");
      const a = `${fmt(icMa)} mA`;
      const w = uniqueWrongs(a, [
        `${fmt(Number((icMa * 10).toFixed(1)))} mA`,
        `${fmt(Number((icMa / 10).toFixed(2)))} mA`,
        `${fmt(Number((beta / ibUa).toFixed(1)))} mA`,
        `${ibUa + beta} mA`
      ]);
      return {
        q: `Egy aktív tartományban működő BJT bázisárama I_{B} = ${ibUa} μA, áramerősítési tényezője β = ${beta}. Mekkora a kollektoráram (I_{C})?`,
        a,
        w,
        why: `I_{C} = β · I_{B} = ${beta} · ${ibUa} μA = ${beta * ibUa} μA = ${fmt(icMa)} mA.`
      };
    }
  },
  // 14. SMD ellenálláskód (Topic 12)
  {
    key: "dyn_smd_code",
    topic: 12,
    cat: "t12",
    tag: "12 • SMD ellenálláskód (Számolás)",
    generate() {
      const cases = [
        ["103", "10 kΩ", ["103 Ω", "1 kΩ", "100 kΩ"]],
        ["472", "4,7 kΩ", ["472 Ω", "47 kΩ", "470 Ω"]],
        ["221", "220 Ω", ["221 Ω", "2,2 kΩ", "22 Ω"]],
        ["4R7", "4,7 Ω", ["47 Ω", "470 Ω", "0,47 Ω"]],
        ["100", "10 Ω", ["100 Ω", "1 Ω", "1 kΩ"]],
        ["333", "33 kΩ", ["333 Ω", "3,3 kΩ", "330 kΩ"]],
        ["2R2", "2,2 Ω", ["22 Ω", "220 Ω", "0,22 Ω"]]
      ];
      const [code, ans, wrongs] = pick(cases);
      return {
        q: `Mekkora ellenállásértéket jelöl az SMD ellenállás tokjára nyomtatott „${code}” kód?`,
        a: ans,
        w: wrongs,
        why: `Az SMD ellenálláskódnál az R a tizedesvesszőt jelöli (pl. 4R7 = 4,7 Ω), háromjegyű számnál pedig az utolsó számjegy a 10 hatványa Ω-ban (pl. 472 = 47·10^2 = 4,7 kΩ).`
      };
    }
  }
];

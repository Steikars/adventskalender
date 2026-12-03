const overlay = document.getElementById("overlay");
const zoomBall = document.getElementById("zoomBall");
const dayTitle = document.getElementById("dayTitle");
const dayText = document.getElementById("dayText");
const contentArea = document.getElementById("contentArea");
const closeButton = document.getElementById("closeButton");
const backButton = document.getElementById("backButton");

const balls = document.querySelectorAll(".ball");

const calendarHint = document.getElementById("calendarHint");

const OPENED_DOORS_KEY = "weihnachtskalenderOpenedDoors_v2";
let openedDoors = new Set();
let activeDoorBall = null;

try {
  openedDoors = new Set(
    JSON.parse(localStorage.getItem(OPENED_DOORS_KEY) || "[]").map(String),
  );
} catch {
  openedDoors = new Set();
}

function saveOpenedDoors() {
  try {
    localStorage.setItem(OPENED_DOORS_KEY, JSON.stringify([...openedDoors]));
  } catch (error) {
    console.warn("Geöffnete Türchen konnten nicht gespeichert werden.", error);
  }
}

function getLatestAvailableDay() {
  const now = new Date();
  if (now.getMonth() === 11) return Math.min(now.getDate(), 24);
  if (now.getMonth() === 10) return 0;
  return 24;
}

function updateDoorStates() {
  const latestAvailableDay = getLatestAvailableDay();

  balls.forEach((ball) => {
    const day = Number(ball.dataset.day);
    const opened = openedDoors.has(String(day));
    const locked = day > latestAvailableDay;

    ball.classList.toggle("opened", opened);
    ball.classList.toggle("locked", locked);
    ball.disabled = locked;

    if (opened) {
      ball.setAttribute("aria-label", `Türchen ${day} erneut öffnen`);
      ball.title = `Türchen ${day} erneut öffnen`;
    } else if (locked) {
      ball.setAttribute(
        "aria-label",
        `Türchen ${day}, erst am ${day}. Dezember freigeschaltet`,
      );
      ball.title = `Türchen ${day} ist erst am ${day}. Dezember freigeschaltet`;
    } else {
      ball.setAttribute("aria-label", `Türchen ${day} öffnen`);
      ball.title = `Türchen ${day} öffnen`;
    }
  });

  if (calendarHint) {
    if (latestAvailableDay === 0) {
      calendarHint.textContent =
        "🎁 Ab dem 1. Dezember wird täglich ein neues Türchen freigeschaltet.";
    } else if (latestAvailableDay < 24) {
      calendarHint.textContent = `🎁 Türchen 1 bis ${latestAvailableDay} sind freigeschaltet und können jederzeit erneut geöffnet werden.`;
    } else {
      calendarHint.textContent =
        "🎁 Alle Türchen sind freigeschaltet und können jederzeit erneut geöffnet werden.";
    }
  }
}

function scheduleDoorStateUpdate() {
  const now = new Date();
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );
  const delay = nextMidnight.getTime() - now.getTime() + 50;

  window.setTimeout(() => {
    updateDoorStates();
    scheduleDoorStateUpdate();
  }, delay);
}

// ==========================================
// INHALTE DER TÜREN
// ==========================================
// Hier kannst du später ganz einfach verschiedene Arten von Inhalten eintragen:
// type: "text"   -> normaler Text
// type: "recipe" -> Rezept
// type: "fact"   -> Fakt
// type: "image"  -> Bild
// type: "game"   -> Spiel / eigener HTML-Block
//
// Beispiel:
// 7: { type: "recipe", title: "Weihnachtsplätzchen", text: "...", image: "bilder/plaetzchen.jpg" }

const dayContent = {
  1: {
    type: "recipe",
    title: "Saftige Zimtschnecken",
    intro: "Für ca. 12 Stück",
    ingredients: [
      "500 g Mehl",
      "1 Päckchen Trockenhefe (oder ½ Würfel frische Hefe)",
      "250 ml lauwarme Milch",
      "70 g Zucker",
      "1 Ei",
      "70 g weiche Butter",
      "1 Prise Salz",
      "80 g weiche Butter",
      "100 g brauner Zucker",
      "2–3 TL Zimt",
      "80–100 ml Sahne",
      "100 g Frischkäse",
      "40 g Puderzucker",
      "1–2 EL Milch",
    ],
    sections: [
      {
        title: "Teig",
        items: [
          "500 g Mehl",
          "1 Päckchen Trockenhefe (oder ½ Würfel frische Hefe)",
          "250 ml lauwarme Milch",
          "70 g Zucker",
          "1 Ei",
          "70 g weiche Butter",
          "1 Prise Salz",
        ],
      },
      {
        title: "Zimtfüllung",
        items: ["80 g weiche Butter", "100 g brauner Zucker", "2–3 TL Zimt"],
      },
      { title: "Für extra Saftigkeit", items: ["80–100 ml Sahne"] },
      {
        title: "Optionales Frosting",
        items: ["100 g Frischkäse", "40 g Puderzucker", "1–2 EL Milch"],
      },
    ],
    steps: [
      "Teig machen: Milch, Hefe und Zucker verrühren. Mehl, Ei, Butter und Salz dazugeben und etwa 8–10 Minuten zu einem weichen, elastischen Teig kneten.",
      "Gehen lassen: Teig abdecken und an einem warmen Ort etwa 60 Minuten gehen lassen, bis er ungefähr doppelt so groß ist.",
      "Füllen: Teig zu einem Rechteck (ca. 40 × 50 cm) ausrollen. Mit Butter bestreichen und Zimt und Zucker gleichmäßig darauf verteilen.",
      "Aufrollen: Von der langen Seite her eng aufrollen und in etwa 12 Stücke schneiden.",
      "Noch einmal gehen lassen: Schnecken in eine gefettete Auflaufform setzen, etwas Abstand lassen und weitere 30 Minuten gehen lassen.",
      "Der Saftigkeits-Trick: Kurz vor dem Backen die Sahne zwischen und über die Schnecken gießen. Dadurch werden sie innen besonders weich und saftig. 🤤",
      "Backen: Bei 180 °C Ober-/Unterhitze etwa 20–25 Minuten backen. Sie sollten goldbraun sein, aber nicht zu dunkel.",
      "Frosting: Frischkäse, Puderzucker und Milch glatt rühren und auf die noch lauwarmen Zimtschnecken geben.",
    ],
    tip: "Nicht zu lange backen – sobald die Oberfläche schön goldbraun ist, sind sie meistens perfekt.",
  },
  2: {
    type: "image",
    title: "🎶 Unsere Weihnachts-Playlist",
    text: "Scanne den Spotify-Code mit der Spotify-Kamera und entdecke die Weihnachtslieder. Einfach Spotify öffnen, auf Suchen gehen und das Kamera-Symbol auswählen. 🎄",
    image: "assets/spotify_weihnachtsplaylist.jpg",
    alt: "Spotify-Code zur Weihnachtsplaylist mit vier weihnachtlichen Albumcovern",
  },
  3: {
    type: "filmquiz",
    title: "Weihnachtsfilm-Quiz",
    questions: [
      {
        question:
          "1. Welche dieser Szenen stammt aus „Kevin – Allein zu Haus“?",
        options: [
          "A) Ein Junge bekommt ein besonderes Zugticket und steigt mitten in der Nacht in einen Zug ein.",
          "B) Ein Junge benutzt eine Schaufensterpuppe und Musik, um den Eindruck zu erwecken, dass er nicht allein ist.",
          "C) Ein grüner Einsiedler verkleidet sich und schleicht sich in ein Dorf.",
          "D) Ein Junge verliert auf einer Zugfahrt ein kleines Glöckchen.",
        ],
        answer: 1,
      },
      {
        question: "2. Welche dieser Szenen stammt aus „Der Grinch“?",
        options: [
          "A) Eine Figur versucht, einen Kamin hinunterzuklettern, obwohl das nicht gerade einfach ist.",
          "B) Ein Junge stellt im Haus Fallen auf, um ungebetene Besucher aufzuhalten.",
          "C) Ein Schaffner kontrolliert die Fahrkarten in einem Zug auf dem Weg zum Nordpol.",
          "D) Ein Kind versteckt sich im Dachboden, während die Familie abreist.",
        ],
        answer: 0,
      },
      {
        question: "3. Welche dieser Szenen stammt aus „Der Polarexpress“?",
        options: [
          "A) Ein Junge bestellt eine riesige Pizza und genießt sie ganz allein.",
          "B) Ein grüner Charakter klaut Weihnachtsgeschenke aus den Häusern.",
          "C) Kinder müssen während einer Zugfahrt über schmale Dächer klettern und ein verlorenes Ticket wiederfinden.",
          "D) Ein Junge legt Spielzeugautos auf eine Treppe, um Eindringlinge aufzuhalten.",
        ],
        answer: 2,
      },
    ],
  },
  4: {
    type: "giftideas",
    title: "🎁 Geschenkideen",
    ideas: [
      {
        text: "🧩 Escape Room – Raum&Zeit Bielefeld | Escape Rooms, Virtual Reality & More!",
        url: "https://www.raumundzeit-owl.de/",
        linkText: "Raum&Zeit Bielefeld | Escape Rooms, Virtual Reality & More!",
      },
      {
        text: "🍿 Kinoabend-Box – Popcorn, Lieblingssüßigkeiten, Getränke und vielleicht ein selbstgemachtes „Kinoticket“.",
        url: "https://web.filmwerk-gt.de/gift-shop",
        linkText: "Zum Filmwerk-Geschenkshop",
      },
      "☕ Tasse mit persönlichem Inhalt – dazu Lieblings-Tee, Kakao oder kleine Süßigkeiten.",
      "🎄 Weihnachtskugeln selbst gestalten – mit Namen, Jahreszahl oder einem kleinen Motiv.",
      "🎨 DIY-Bastelset – z. B. Kerzen selbst gestalten, Armbänder machen oder kleine Bilder malen.",
    ],
  },

  5: {
    type: "songreverse",
    title: "Tür 5: Erkennst du den Weihnachtssong?",
    audio: "assets/Jingle_Bells_rueckwaerts_8189.mp3",
    intro:
      "🎧 Hör genau hin! Wir haben einen bekannten Weihnachtssong genommen und einen kleinen Twist eingebaut …",
    twist: "👉 Der Song läuft rückwärts!",
    task: "Deine Aufgabe: Erkennst du den Weihnachtsklassiker, bevor du dir die Auflösung ansiehst? 🎄",
    options: [
      "A) Last Christmas",
      "B) All I Want for Christmas Is You",
      "C) Jingle Bells",
      "D) Feliz Navidad",
    ],
    answer: 2,
    solution: "Lösung: C – Jingle Bells",
  },
  6: {
    type: "riddle",
    title: "🎅 Nikolaus-Spezial – Wer bin ich?",
    intro:
      "✨ Ein kleines Nikolaus-Rätsel wartet auf dich. Lies die Hinweise – sie erscheinen wie von Zauberhand!",
    lines: [
      "Ich komme nicht mit Rentier und Schlitten daher, doch Kinder erwarten mich jedes Jahr sehr.",
      "In der Nacht bin ich unterwegs und hinterlasse so manches süßes Gebäck.",
      "Mein treuer Begleiter trägt lange Ohren, doch zum Weihnachtsmann bin ich nicht erkoren.",
      "Am Morgen findet man kleine Gaben in Stiefeln, die vor der Tür gestanden haben.",
    ],
    tip: "Mein Ehrentag ist der 6. Dezember.",
    solution: "Der Nikolaus! 🎁",
  },
  7: {
    type: "spotdiff",
    title: "Suchbild",
    text: "Finde alle 12 Unterschiede! Klicke im unteren Bild auf die veränderten Stellen.",
    image: "assets/suchbild.png",
    differences: [
      // Koordinaten im vollständigen Originalbild (427 × 473 Pixel).
      // bottom: [x, y] ist die Mitte im unteren Bild.
      // radius: [rx, ry] legt die elliptische Klickfläche um die Mitte fest.
      { id: 1, bottom: [134, 282], radius: [16, 17] }, // Fenster im Haus
      { id: 2, bottom: [311, 274], radius: [14, 14] }, // Fehlender Stern
      { id: 3, bottom: [29, 379], radius: [13, 17] }, // Zaumzeug des Esels
      { id: 4, bottom: [135, 365], radius: [20, 33] }, // Fehlendes rotes Band am Schlitten
      { id: 6, bottom: [301, 322], radius: [28, 19] }, // Spuren im Schnee
      { id: 7, bottom: [297, 362], radius: [25, 24] }, // Grüne Schnur am Sack
      { id: 8, bottom: [399, 361], radius: [17, 18] }, // Muster auf dem Ball
      { id: 9, bottom: [350, 400], radius: [14, 14] }, // Fehlende Orange
      { id: 10, bottom: [367, 435], radius: [23, 18] }, // Schleife am Geschenk
      { id: 11, bottom: [79, 266], radius: [13, 13] }, // Fehlender kleiner Stern rechts neben dem Mond
      { id: 12, bottom: [93, 345], radius: [27, 12] }, // Fehlender hinterer Holzholm zwischen Esel und Schlitten
      {
        // Fehlendes geschwungenes rotes Band zwischen Tanne und Weihnachtsmann
        id: 13,
        bottom: [185, 426],
        regions: [
          { bottom: [157, 438], radius: [20, 11] },
          { bottom: [185, 426], radius: [18, 15] },
          { bottom: [207, 402], radius: [14, 20] },
          { bottom: [221, 383], radius: [13, 15] },
        ],
      },
    ],
  },

  8: {
    type: "puzzle",
    title: "Weihnachtliches Puzzle",
    image: "assets/weihnachtspuzzle.jpg",
    alt: "Verschneites Weihnachtsdorf mit Weihnachtsbaum und Schneemann",
  },

  9: {
    type: "recipe",
    title: "Bratapfel-Dessert im Glas",
    intro: "Für 4 Gläser",
    ingredients: [
      "2 Äpfel",
      "1 EL Butter",
      "1 EL brauner Zucker",
      "1 TL Zimt",
      "1 Päckchen Vanillezucker",
      "2 EL gehackte Mandeln",
      "250 g Mascarpone",
      "200 g Schlagsahne",
      "2 EL Puderzucker",
      "1 TL Vanilleextrakt",
      "6–8 Spekulatius",
    ],
    steps: [
      "Äpfel schälen, klein würfeln und mit Butter, Zucker, Zimt, Vanillezucker und Mandeln in einer Pfanne etwa 5 Minuten anbraten.",
      "Sahne steif schlagen. Mascarpone, Puderzucker und Vanille verrühren und anschließend die Sahne unterheben.",
      "Die Spekulatius-Kekse grob zerbrechen.",
      "Spekulatius, Bratapfel und Creme abwechselnd in Gläser schichten.",
      "Mit etwas zerbröseltem Spekulatius, einem Mandel oder einer kleinen Prise Zimt dekorieren.",
    ],
  },
  10: {
    type: "text",
    title: "🎄 Weihnachtsgedicht",
    text: `Die Druckmaschinen stehen still,
weil Weihnachten es so will.
Kein Auftrag, der noch dringend schreit,
jetzt ist endlich Weihnachtszeit.

Papier liegt sauber, Druck läuft rund,
die Weihnachtsstimmung macht sich kund.
Vom Layout bis zum letzten Blatt,
wird heut mal nichts mehr nachgebessert – satt!

Der Weihnachtsmann kommt angefahren,
mit Druckdaten aus vergangenen Jahren.
Doch fehlt ihm noch der letzte Satz –
zum Glück hat Mohn Media den passenden Platz.

Drum wünschen wir bei Kerzenschein,
heut einmal keine Deadline.
Frohe Weihnachten, wenig Stress,
und einen guten Jahreswechsel! 🎄✨`,
  },
  11: {
    type: "video",
    title: "🧝‍♂️ Elf Yourself – unser Weihnachtsvideo",
    text: "Unsere ganz persönliche Elfen-Überraschung. Viel Spaß beim Anschauen! 😂🎄",
    video: "assets/elf_yourself_klein.mp4",
  },

  12: {
    type: "answer",
    title: "🎄 Weihnachtslied erraten",
    question: "Welches Weihnachtslied verbirgt sich hinter diesen Emojis?",
    emojis: "🎅 ➡️ 🏙️ 🏠 🎁",
    acceptedAnswers: [
      "Santa Claus Is Comin' to Town",
      "Santa Claus Is Coming to Town",
      "Morgen kommt der Weihnachtsmann",
    ],
    solution:
      "Santa Claus Is Comin' to Town – auf Deutsch: Morgen kommt der Weihnachtsmann",
  },

  13: {
    type: "recipe",
    title: "Kinderpunsch",
    intro: "Für ca. 4–6 Tassen",
    ingredients: [
      "500 ml Apfelsaft",
      "250 ml Orangensaft",
      "250 ml Früchtetee",
      "1 Zimtstange",
      "2–3 Nelken",
      "1–2 EL Honig oder Zucker",
      "optional: etwas Zitronensaft",
    ],
    steps: [
      "Früchtetee kochen und kurz ziehen lassen.",
      "Apfel- und Orangensaft zusammen mit dem Tee in einen Topf geben.",
      "Zimtstange und Nelken hinzufügen.",
      "Alles erhitzen, aber nicht kochen lassen.",
      "Etwa 10 Minuten bei niedriger Hitze ziehen lassen.",
      "Zimt und Nelken entfernen und nach Geschmack süßen.",
      "Warm servieren. 🎄",
    ],
    tip: "Für eine besonders weihnachtliche Variante passen auch Sternanis, Mandarinen- oder Kirschsaft sehr gut.",
  },

  14: {
    type: "giftideas",
    title: "Geschenkideen",
    ideas: [
      "🕯 Personalisierte Weihnachtskugel – mit Namen, Datum oder einem kleinen Insider-Spruch.",
      "🕯🎟 Weihnachts-Wohlfühlbox – schöne Kerze, Kuschelsocken, Tee und besondere Schokolade.",
      "🎟️ Winter-Erlebnis – Gutschein für Weihnachtsmarkt, Schlittschuhlaufen, Winterwanderung oder Therme.",
      "🍪 Selbstgemachtes Weihnachtsset – selbst gebackene Plätzchen oder gebrannte Mandeln.",
      "🧣 Hochwertiges Winter-Accessoire – z. B. ein schöner Schal, eine Mütze oder Handschuhe.",
    ],
  },

  15: {
    type: "crossword",
    title: "Kreuzworträtsel",
    subtitle:
      "Löse das Weihnachts-Kreuzworträtsel – die Buchstaben kreuzen sich wie im Beispiel. 🎄",
    clues: {
      horizontal: [
        [4, "Hängt oft am Weihnachtsbaum und leuchtet", "LICHTERKETTE"],
        [5, "Süßes Weihnachtsgebäck mit Zimt und Gewürzen", "LEBKUCHEN"],
        [6, "Wird an Weihnachten gerne verschenkt", "GESCHENK"],
      ],
      vertical: [
        [1, "Weihnachtliches Heißgetränk ohne Alkohol", "KINDERPUNSCH"],
        [2, "Hat eine rote Nase und zieht den Schlitten", "RUDOLF"],
        [3, "Fällt im Winter vom Himmel", "SCHNEE"],
      ],
    },
  },

  16: {
    type: "estimatequiz",
    title: "🎄 Weihnachtliches Schätzquiz",
    intro:
      "Wie gut ist dein Weihnachtswissen? Bei diesen Fragen ist vor allem dein Schätz-Talent gefragt! 🎅",
    questions: [
      {
        question:
          "🍫 1. Wie viele Schokoladen-Weihnachtsmänner werden in Deutschland ungefähr jedes Jahr produziert?",
        options: [
          "A) 130 Millionen",
          "B) 55 Millionen",
          "C) 85 Millionen",
          "D) 200 Millionen",
        ],
        answer: 0,
      },
      {
        question:
          "🍪 2. Wie viele Plätzchen isst eine Person durchschnittlich in der Adventszeit?",
        options: ["A) 30 Stück", "B) 80 Stück", "C) 15 Stück", "D) 50 Stück"],
        answer: 3,
      },
      {
        question:
          "☕ 3. Wie viele Liter Glühwein werden auf deutschen Weihnachtsmärkten ungefähr pro Jahr getrunken?",
        options: [
          "A) 40 Millionen Liter",
          "B) 80 Millionen Liter",
          "C) 20 Millionen Liter",
          "D) 120 Millionen Liter",
        ],
        answer: 1,
      },
      {
        question:
          "🎅 4. Wie viele Kilometer müsste der Weihnachtsmann ungefähr zurücklegen, wenn er alle Haushalte der Welt besuchen würde?",
        options: [
          "A) 5 Millionen km",
          "B) 500.000 km",
          "C) 1,5 Millionen km",
          "D) 3 Millionen km",
        ],
        answer: 2,
      },
    ],
    solution: "🎁 Auflösungen: 1️⃣ A · 2️⃣ D · 3️⃣ B · 4️⃣ C",
  },

  17: {
    type: "songguess",
    title: "🎶 Welches Weihnachtslied ist gemeint?",
    intro:
      "Errate die Weihnachtslieder anhand der Emoji-Hinweise. Klicke auf deine Antwort.",
    rounds: [
      {
        emojis: "🤫 🌙 👼 🌙",
        question: "Welches Lied verbirgt sich hier?",
        options: [
          "Schneeflöckchen, Weißröckchen",
          "Stille Nacht, heilige Nacht",
          "Alle Jahre wieder",
          "Jingle Bells",
        ],
        answer: 1,
      },
      {
        emojis: "🤫 ☁️❄️ ❄️",
        question: "Welches Lied verbirgt sich hier?",
        options: [
          "Kling Glöckchen",
          "Leise rieselt der Schnee",
          "Jingle Bells",
          "Ihr Kinderlein, kommet",
        ],
        answer: 1,
      },
      {
        emojis: "🎄 🥧 🍰 🍪",
        question: "Welches Lied verbirgt sich hier?",
        options: [
          "Süßer die Glocken nie klingen",
          "In der Weihnachtsbäckerei",
          "Es ist für uns eine Zeit angekommen",
          "O du fröhliche",
        ],
        answer: 1,
      },
      {
        emojis: "⭐ 🌌 🏙️",
        question: "Welches Lied verbirgt sich hier?",
        options: [
          "Leise rieselt der Schnee",
          "Stern über Bethlehem",
          "Kling Glöckchen",
          "O du fröhliche",
        ],
        answer: 1,
      },
    ],
  },

  18: {
    type: "raclette",
    title: "🧀 Raclette-Ideen",
    sections: [
      {
        title: "Außergewöhnliche Pfännchen",
        items: [
          {
            name: "🍕 Pizza-Pfännchen",
            details: [
              "Hefeteig in passende Stücke schneiden und mit Tomatensauce bestreichen.",
              "Nach Bedarf belegen.",
            ],
          },
          {
            name: "🍠 Süßkartoffel & Ziegenkäse",
            details: ["Mit Honig und Thymian verfeinern."],
          },
          {
            name: "🥓 Flammkuchen",
            details: [
              "Flammkuchenteig in passende Stücke schneiden.",
              "Mit Schmand bestreichen.",
              "Nach Bedarf belegen, z. B. mit Schinkenwürfeln und Zwiebeln.",
            ],
          },
          {
            name: "🇬🇷 Greek Style",
            details: [
              "Feta, Oliven, Tomaten, rote Zwiebeln und Oregano kombinieren.",
            ],
          },
          {
            name: "🍔 Burger-Pfännchen",
            details: [
              "Mit Hackfleisch, Gewürzgurken, Röstzwiebeln und Cheddar belegen.",
            ],
          },
        ],
      },
      {
        title: "🍓 Süßes Raclette als Nachtisch",
        items: [
          { name: "Apfel, Zimt und Crumble" },
          { name: "Erdbeere & weiße Schokolade" },
          { name: "Birne, Karamell und Spekulatius" },
          { name: "Banane, Schokolade & Marshmallows" },
        ],
      },
    ],
  },

  22: {
    type: "hangman",
    title: "Galgenmännchen",
    intro:
      "Errate das gesuchte Wort. Jeder falsche Buchstabe zeichnet das Galgenmännchen ein Stück weiter!",
    word: "GESCHENKPAPIER",
  },

  20: {
    type: "movies",
    title: "🎬 Unsere Weihnachtsfilm-Empfehlungen",
    intro:
      "Sieben Filme für gemütliche Weihnachtsabende – viel Spaß beim Aussuchen! 🍿",
    films: [
      "Kevin allein zu Haus",
      "3 Haselnüsse für Aschenbrödel",
      "Der Grinch",
      "Disneys Eine Weihnachtsgeschichte",
      "Der Polarexpress",
      "Die Hüter des Lichts",
      "Weihnachtsmann und Co. KG",
    ],
  },

  21: {
    type: "wuselgame",
    title: "Wuselbild",
    text: "Finde die 2 gleichen Christbaumkugeln und klicke beide an! 🎄",
    image: "assets/wuselbild.png",
    alt: "Wuselbild mit vielen Christbaumkugeln – finde die zwei gleichen",
    // Koordinaten beziehen sich auf das Originalbild mit 290 × 405 Pixeln.
    // Die beiden markierten Kugeln sind das gleiche Motiv.
    matchingBalls: [
      { x: 130, y: 221 },
      { x: 200, y: 338 },
    ],
    balls: [
      [148, 56],
      [124, 80],
      [134, 82],
      [156, 90],
      [132, 112],
      [156, 122],
      [180, 124],
      [120, 142],
      [168, 154],
      [144, 156],
      [188, 168],
      [112, 170],
      [210, 178],
      [96, 184],
      [136, 184],
      [162, 184],
      [180, 194],
      [114, 202],
      [148, 208],
      [170, 220],
      [102, 222],
      [130, 221],
      [194, 230],
      [78, 238],
      [150, 240],
      [214, 240],
      [178, 248],
      [110, 250],
      [132, 256],
      [62, 260],
      [198, 262],
      [88, 264],
      [156, 270],
      [108, 280],
      [178, 282],
      [214, 282],
      [134, 286],
      [88, 294],
      [160, 300],
      [202, 300],
      [64, 306],
      [108, 308],
      [44, 310],
      [184, 312],
      [222, 314],
      [132, 316],
      [82, 324],
      [248, 324],
      [154, 328],
      [56, 332],
      [200, 338],
      [98, 342],
      [120, 342],
      [174, 342],
      [230, 346],
      [40, 350],
      [74, 356],
      [142, 356],
      [188, 360],
      [210, 362],
      [164, 368],
      [106, 370],
    ],
  },

  19: {
    type: "recipe",
    title: "🍎 Perfekt zum Verschenken: Bratapfel-Aufstrich",
    intro:
      "Ein winterlicher Aufstrich – wunderbar als kleines Weihnachtsgeschenk im Glas.",
    ingredients: [
      "800 g Äpfel",
      "100 g brauner Zucker",
      "2 TL Zimt",
      "1 TL Spekulatiusgewürz",
      "1 Päckchen Vanillezucker",
      "50 ml Apfelsaft",
      "1 EL Zitronensaft",
      "30 g gehackte Mandeln",
    ],
    steps: [
      "Äpfel schälen, entkernen und klein schneiden.",
      "Mit Apfelsaft, Zucker, Zimt, Spekulatiusgewürz, Vanillezucker und Zitronensaft in einen Topf geben.",
      "Etwa 20 Minuten köcheln lassen, bis die Äpfel weich sind.",
      "Alles fein pürieren und die gehackten Mandeln unterrühren.",
      "Heiß in saubere Gläser füllen und verschließen.",
    ],
  },

  23: {
    type: "giftideas",
    title: "5 Last-Minute-Weihnachtsgeschenke",
    ideas: [
      "📸 Personalisierter Fotokalender – Schnell online gestalten und mit gemeinsamen Fotos individuell machen.",
      "✨ Gutschein im Glas – Einen selbstgemachten Gutschein für Kino, Essen, einen Ausflug oder einen gemeinsamen Abend hübsch verpacken.",
      "🛁 Wellness-Box – Lieblingssnacks, Badezusatz, Kerze, Gesichtsmaske und eine kleine Schokolade zusammenstellen.",
      "🎟 Gemeinsames Erlebnis – Konzert, Kino, Escape Room, Frühstück oder einen Tagesausflug verschenken – der Gutschein kann direkt ausgedruckt werden.",
      "❤️ „24 kleine Gründe, warum du toll bist“ – 24 kurze Nachrichten, Erinnerungen oder Komplimente auf kleine Zettel schreiben und in ein Glas oder eine Box legen.",
    ],
  },

  24: {
    type: "image",
    title: "✨🎄 Frohe Weihnachten! 🎄✨",
    text: "Frohe Weihnachten von uns! 🎄✨",
    image: "assets/family.jpg",
    alt: "Gruppenfoto mit Weihnachtsgrüßen",
  },
};

// ==========================================
// WEIHNACHTLICHE KLICK-SOUNDS
// ==========================================
// Die Sounds werden direkt im Browser erzeugt. Dadurch brauchst du keine
// extra MP3-Dateien und jeder Klick kann etwas anders klingen.
let audioContext;

function playChristmasSound() {
  try {
    audioContext =
      audioContext || new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") audioContext.resume();

    const now = audioContext.currentTime;
    const presets = [
      [523.25, 659.25, 783.99], // C-E-G
      [392.0, 493.88, 587.33], // G-H-D
      [440.0, 554.37, 659.25], // A-C#-E
      [349.23, 440.0, 523.25], // F-A-C
      [587.33, 739.99, 880.0], // D-F#-A
    ];
    const notes = presets[Math.floor(Math.random() * presets.length)];
    const wobble = (Math.random() - 0.5) * 7;

    notes.forEach((frequency, index) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = index === 1 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(frequency + wobble, now);
      osc.frequency.exponentialRampToValueAtTime(frequency * 1.015, now + 0.28);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.075 / (index + 1), now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62 + index * 0.08);

      osc.connect(gain);
      gain.connect(audioContext.destination);
      osc.start(now + index * 0.045);
      osc.stop(now + 0.75 + index * 0.08);
    });

    // Kleiner Glöckchen-Ton für mehr Weihnachtsgefühl
    const bell = audioContext.createOscillator();
    const bellGain = audioContext.createGain();
    bell.type = "sine";
    bell.frequency.value = 1567.98 + Math.random() * 80;
    bellGain.gain.setValueAtTime(0.0001, now);
    bellGain.gain.exponentialRampToValueAtTime(0.045, now + 0.01);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    bell.connect(bellGain);
    bellGain.connect(audioContext.destination);
    bell.start(now);
    bell.stop(now + 0.85);
  } catch (error) {
    // Falls ein Browser Web Audio nicht unterstützt, funktioniert der Kalender
    // trotzdem ganz normal weiter.
  }
}

function renderHangman(content) {
  const word = content.word.toLocaleUpperCase("de-DE");
  const intro = document.createElement("p");
  intro.className = "hangman-intro";
  intro.textContent = content.intro;
  contentArea.appendChild(intro);

  const drawing = document.createElement("div");
  drawing.className = "hangman-drawing";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 260 210");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Geigenmännchen-Zeichnung");
  svg.innerHTML = `
    <g class="hangman-gallows" fill="none" stroke="#e6c777" stroke-width="5" stroke-linecap="round">
      <path d="M24 190 H135 M55 190 V18 H145 V42"/>
    </g>
    <g class="hangman-person" fill="none" stroke="#fff1cf" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <circle data-part="head" cx="145" cy="60" r="17"/>
      <path data-part="body" d="M145 77 V128"/>
      <path data-part="left-arm" d="M145 91 L119 112"/>
      <path data-part="right-arm" d="M145 91 L171 108"/>
      <path data-part="left-leg" d="M145 128 L123 163"/>
      <path data-part="right-leg" d="M145 128 L168 163"/>
    </g>

  `;
  drawing.appendChild(svg);
  contentArea.appendChild(drawing);

  const progress = document.createElement("p");
  progress.className = "hangman-progress";
  progress.textContent = "Fehler: 0 von 7";
  contentArea.appendChild(progress);

  const slots = document.createElement("div");
  slots.className = "hangman-word";
  contentArea.appendChild(slots);
  const guessed = new Set();
  const wrongParts = [
    "head",
    "body",
    "left-arm",
    "right-arm",
    "left-leg",
    "right-leg",
  ];
  const keyboard = document.createElement("div");
  keyboard.className = "hangman-keyboard";
  contentArea.appendChild(keyboard);
  const feedback = document.createElement("p");
  feedback.className = "hangman-feedback";
  feedback.setAttribute("aria-live", "polite");
  contentArea.appendChild(feedback);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ";
  function update() {
    slots.innerHTML = "";
    [...word].forEach((letter) => {
      const cell = document.createElement("span");
      cell.className = "hangman-letter";
      cell.textContent = guessed.has(letter) ? letter : "";
      if (guessed.has(letter)) cell.classList.add("revealed");
      slots.appendChild(cell);
    });
    const mistakes = [...guessed].filter(
      (letter) => !word.includes(letter),
    ).length;
    progress.textContent = `Fehler: ${mistakes} von ${wrongParts.length}`;
    wrongParts.slice(0, mistakes).forEach((part) => {
      const element = svg.querySelector(`[data-part="${part}"]`);
      if (element) element.classList.add("drawn");
    });
    const won = [...word].every((letter) => guessed.has(letter));
    if (won) {
      feedback.textContent =
        "🎉 Geschafft! Das Lösungswort lautet GESCHENKPAPIER!";
      feedback.className = "hangman-feedback success";
      keyboard
        .querySelectorAll("button")
        .forEach((button) => (button.disabled = true));
    } else if (mistakes >= wrongParts.length) {
      feedback.textContent = "Fast! Das Lösungswort war GESCHENKPAPIER.";
      feedback.className = "hangman-feedback error";
      [...word].forEach((letter) => guessed.add(letter));
      slots.innerHTML = "";
      [...word].forEach((letter) => {
        const cell = document.createElement("span");
        cell.className = "hangman-letter revealed";
        cell.textContent = letter;
        slots.appendChild(cell);
      });
      keyboard
        .querySelectorAll("button")
        .forEach((button) => (button.disabled = true));
    }
  }
  alphabet.split("").forEach((letter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = letter;
    button.addEventListener("click", () => {
      if (guessed.has(letter)) return;
      guessed.add(letter);
      button.disabled = true;
      button.classList.add(word.includes(letter) ? "correct" : "wrong");
      update();
    });
    keyboard.appendChild(button);
  });
  update();
}

function renderPuzzle(content) {
  contentArea.classList.add("puzzle-content");
  const intro = document.createElement("p");
  intro.className = "puzzle-instruction";
  intro.textContent =
    "Klicke zwei Teile nacheinander an, um sie zu tauschen. Setze das Weihnachtsbild wieder zusammen!";
  contentArea.appendChild(intro);

  const size = 3;
  const board = document.createElement("div");
  board.className = "puzzle-board";
  board.setAttribute("role", "group");
  board.setAttribute("aria-label", "Weihnachtliches Schiebepuzzle");
  let order = Array.from({ length: size * size }, (_, i) => i);
  // Deterministisch gemischte, lösbare Ausgangsstellung (ungerade Permutation vermeiden).
  order = [4, 1, 8, 3, 0, 5, 6, 7, 2];
  let selected = null;
  const tiles = [];
  function draw() {
    board.replaceChildren();
    order.forEach((piece, index) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "puzzle-tile";
      tile.style.backgroundImage = `url("${content.image}")`;
      tile.style.backgroundSize = `${size * 100}% ${size * 100}%`;
      tile.style.backgroundPosition = `${(piece % size) * 50}% ${Math.floor(piece / size) * 50}%`;
      tile.setAttribute("aria-label", `Puzzleteil ${piece + 1}`);
      if (selected === index) tile.classList.add("selected");
      tile.addEventListener("click", () => {
        if (selected === null) {
          selected = index;
        } else if (selected === index) {
          selected = null;
        } else {
          [order[selected], order[index]] = [order[index], order[selected]];
          selected = null;
        }
        draw();
        if (order.every((value, i) => value === i)) {
          status.textContent =
            "🎉 Geschafft! Das Weihnachtsbild ist vollständig!";
        } else {
          status.textContent =
            selected === null
              ? "Wähle ein Teil aus."
              : "Wähle das zweite Teil zum Tauschen.";
        }
      });
      board.appendChild(tile);
    });
  }
  const status = document.createElement("p");
  status.className = "puzzle-status";
  status.setAttribute("aria-live", "polite");
  status.textContent = "Wähle ein Teil aus.";
  contentArea.appendChild(board);
  contentArea.appendChild(status);
  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "puzzle-reset";
  reset.textContent = "Puzzle neu mischen";
  reset.addEventListener("click", () => {
    order = [4, 1, 8, 3, 0, 5, 6, 7, 2];
    selected = null;
    status.textContent = "Wähle ein Teil aus.";
    draw();
  });
  contentArea.appendChild(reset);
  draw();
}

function renderContent(content) {
  contentArea.innerHTML = "";
  contentArea.classList.remove(
    "recipe-content",
    "quote-content",
    "fact-content",
    "crossword-content",
    "giftideas-content",
    "quiz-content",
    "spotdiff-content",
    "meme-content",
    "songguess-content",
    "songreverse-content",
    "hangman-content",
  );

  if (!content || content.type === "text") {
    const p = document.createElement("p");
    p.textContent = content?.text || "Hier wartet bald deine Überraschung.";
    contentArea.appendChild(p);
    return;
  }

  if (content.type === "hangman") {
    contentArea.classList.add("hangman-content");
    renderHangman(content);
    return;
  }

  if (content.type === "recipe") {
    contentArea.classList.add("recipe-content");

    const intro = document.createElement("p");
    intro.className = "recipe-intro";
    intro.textContent = content.intro;
    contentArea.appendChild(intro);

    if (content.sections) {
      content.sections.forEach((section) => {
        const sectionTitle = document.createElement("h4");
        sectionTitle.textContent = section.title;
        contentArea.appendChild(sectionTitle);
        const list = document.createElement("ul");
        list.className = "recipe-list";
        section.items.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          list.appendChild(li);
        });
        contentArea.appendChild(list);
      });
    } else {
      const ingredientsTitle = document.createElement("h4");
      ingredientsTitle.textContent = "Zutaten";
      contentArea.appendChild(ingredientsTitle);

      const ingredients = document.createElement("ul");
      ingredients.className = "recipe-list";
      content.ingredients.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        ingredients.appendChild(li);
      });
      contentArea.appendChild(ingredients);
    }

    const stepsTitle = document.createElement("h4");
    stepsTitle.textContent = "Zubereitung";
    contentArea.appendChild(stepsTitle);

    const steps = document.createElement("ol");
    steps.className = "recipe-list recipe-steps";
    content.steps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      steps.appendChild(li);
    });
    contentArea.appendChild(steps);

    if (content.tip) {
      const tip = document.createElement("div");
      tip.className = "recipe-tip";
      tip.innerHTML = `<strong>🎄 Tipp:</strong> ${content.tip}`;
      contentArea.appendChild(tip);
    }
    return;
  }

  if (content.type === "day4combo") {
    const recipeHeading = document.createElement("h3");
    recipeHeading.textContent = content.recipe.title;
    contentArea.appendChild(recipeHeading);

    const intro = document.createElement("p");
    intro.className = "recipe-intro";
    intro.textContent = content.recipe.intro;
    contentArea.appendChild(intro);

    content.recipe.sections.forEach((section) => {
      const sectionTitle = document.createElement("h4");
      sectionTitle.textContent = section.title;
      contentArea.appendChild(sectionTitle);
      const list = document.createElement("ul");
      list.className = "recipe-list";
      section.items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
      contentArea.appendChild(list);
    });

    const stepsTitle = document.createElement("h4");
    stepsTitle.textContent = "Zubereitung";
    contentArea.appendChild(stepsTitle);
    const steps = document.createElement("ol");
    steps.className = "recipe-list recipe-steps";
    content.recipe.steps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      steps.appendChild(li);
    });
    contentArea.appendChild(steps);

    const tip = document.createElement("div");
    tip.className = "recipe-tip";
    tip.innerHTML = `<strong>🎄 Tipp:</strong> ${content.recipe.tip}`;
    contentArea.appendChild(tip);

    const ideasHeading = document.createElement("h3");
    ideasHeading.textContent = "Tür 4:";
    ideasHeading.className = "combo-section-heading";
    contentArea.appendChild(ideasHeading);
    const list = document.createElement("div");
    list.className = "idea-list";
    content.ideas.forEach((idea) => {
      const item = document.createElement("div");
      item.className = "idea-item";
      item.textContent = idea;
      list.appendChild(item);
    });
    contentArea.appendChild(list);
    return;
  }

  if (content.type === "giftideas") {
    contentArea.classList.add("giftideas-content");
    const list = document.createElement("div");
    list.className = "idea-list";
    content.ideas.forEach((idea) => {
      const item = document.createElement("div");
      item.className = "idea-item";

      if (typeof idea === "object" && idea !== null && idea.url) {
        const linkText = idea.linkText || idea.url;
        const baseText =
          idea.text && idea.text.endsWith(linkText)
            ? idea.text.slice(0, -linkText.length).trimEnd()
            : idea.text;
        if (baseText) {
          const prefix = document.createElement("span");
          prefix.textContent = baseText + (baseText.endsWith("–") ? " " : " ");
          item.appendChild(prefix);
        }
        const link = document.createElement("a");
        link.href = idea.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = linkText;
        item.appendChild(link);
      } else {
        item.textContent = idea;
      }
      list.appendChild(item);
    });
    contentArea.appendChild(list);
    return;
  }

  if (content.type === "quote") {
    contentArea.classList.add("quote-content");
    const quote = document.createElement("blockquote");
    quote.textContent = content.text;
    contentArea.appendChild(quote);
    const emoji = document.createElement("div");
    emoji.className = "quote-emoji";
    emoji.textContent = content.emoji || "✨🎄";
    contentArea.appendChild(emoji);
    return;
  }

  if (content.type === "fact") {
    contentArea.classList.add("fact-content");
    const fact = document.createElement("p");
    fact.textContent = content.text;
    contentArea.appendChild(fact);
    return;
  }

  if (content.type === "crossword") {
    contentArea.classList.add("crossword-content");
    renderCrossword(content);
    return;
  }

  if (content.type === "meme") {
    contentArea.classList.add("meme-content");
    const img = document.createElement("img");
    img.src = content.image;
    img.alt = content.alt || "Weihnachts-Meme";
    img.className = "meme-image";
    contentArea.appendChild(img);
    return;
  }

  if (content.type === "spotdiff") {
    renderSpotDifference(content);
    return;
  }

  if (content.type === "puzzle") {
    renderPuzzle(content);
    return;
  }

  if (content.type === "songguess") {
    renderSongGuess(content);
    return;
  }

  if (content.type === "songreverse") {
    contentArea.classList.add("songreverse-content");

    const intro = document.createElement("p");
    intro.className = "songreverse-intro";
    intro.textContent = content.intro;
    contentArea.appendChild(intro);

    const player = document.createElement("audio");
    player.className = "songreverse-player";
    player.controls = true;
    player.preload = "metadata";
    player.src = content.audio;
    player.setAttribute("aria-label", "Jingle Bells rückwärts abspielen");
    contentArea.appendChild(player);

    const twist = document.createElement("p");
    twist.className = "songreverse-twist";
    twist.textContent = content.twist;
    contentArea.appendChild(twist);

    const task = document.createElement("p");
    task.className = "songreverse-task";
    task.textContent = content.task;
    contentArea.appendChild(task);

    const options = document.createElement("div");
    options.className = "songreverse-options";
    content.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "songreverse-option";
      button.textContent = option;
      button.addEventListener("click", () => {
        options.querySelectorAll("button").forEach((b) => (b.disabled = true));
        if (index === content.answer) {
          button.classList.add("correct");
          feedback.className = "songreverse-feedback success";
          feedback.textContent = "🎉 Richtig! Es ist Jingle Bells.";
        } else {
          button.classList.add("wrong");
          options.children[content.answer]?.classList.add("correct");
          feedback.className = "songreverse-feedback error";
          feedback.textContent =
            "Noch einmal anhören – die richtige Antwort ist C) Jingle Bells.";
        }
        solution.hidden = false;
      });
      options.appendChild(button);
    });
    contentArea.appendChild(options);

    const feedback = document.createElement("div");
    feedback.className = "songreverse-feedback";
    feedback.setAttribute("aria-live", "polite");
    contentArea.appendChild(feedback);

    const solution = document.createElement("p");
    solution.className = "songreverse-solution";
    solution.textContent = content.solution;
    solution.hidden = true;
    contentArea.appendChild(solution);
    return;
  }

  if (content.type === "riddle") {
    contentArea.classList.add("nikolaus-riddle-content");
    const intro = document.createElement("p");
    intro.className = "riddle-intro";
    intro.textContent = content.intro;
    contentArea.appendChild(intro);

    const scene = document.createElement("div");
    scene.className = "nikolaus-scene";
    scene.innerHTML =
      '<div class="riddle-snow">❄️　✦　❄️　✦　❄️</div><div class="riddle-hat" aria-hidden="true">🎅</div>';
    contentArea.appendChild(scene);

    const clues = document.createElement("div");
    clues.className = "riddle-clues";
    content.lines.forEach((line, index) => {
      const clue = document.createElement("p");
      clue.className = "riddle-clue";
      clue.style.setProperty("--clue-index", index);
      clue.textContent = line;
      clues.appendChild(clue);
    });
    contentArea.appendChild(clues);

    const tip = document.createElement("p");
    tip.className = "riddle-tip";
    tip.textContent = `💡 Tipp: ${content.tip}`;
    contentArea.appendChild(tip);

    const answerForm = document.createElement("form");
    answerForm.className = "riddle-answer-form";
    const answerLabel = document.createElement("label");
    answerLabel.textContent = "Wer bin ich? Deine Antwort:";
    answerLabel.htmlFor = "nikolaus-answer-input";
    const answerInput = document.createElement("input");
    answerInput.id = "nikolaus-answer-input";
    answerInput.type = "text";
    answerInput.placeholder = "Deine Antwort …";
    answerInput.autocomplete = "off";
    const checkAnswer = document.createElement("button");
    checkAnswer.type = "submit";
    checkAnswer.className = "riddle-reveal";
    checkAnswer.textContent = "Antwort prüfen";
    const answerFeedback = document.createElement("p");
    answerFeedback.className = "riddle-feedback";
    answerFeedback.setAttribute("aria-live", "polite");
    answerForm.append(answerLabel, answerInput, checkAnswer, answerFeedback);
    answerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = answerInput.value
        .trim()
        .toLocaleLowerCase("de-DE")
        .replace(/[.!?]/g, "");
      if (
        ["nikolaus", "der nikolaus", "sankt nikolaus", "st. nikolaus"].includes(
          value,
        )
      ) {
        answerFeedback.textContent =
          "🎉 Richtig! Du hast das Nikolaus-Rätsel gelöst!";
        answerFeedback.classList.add("is-correct");
      } else {
        answerFeedback.textContent =
          "🎅 Noch nicht ganz – lies die Hinweise noch einmal!";
        answerFeedback.classList.remove("is-correct");
      }
    });
    contentArea.appendChild(answerForm);

    const reveal = document.createElement("button");
    reveal.type = "button";
    reveal.className = "riddle-reveal";
    reveal.textContent = "🎁 Lösung anzeigen";
    const answer = document.createElement("div");
    answer.className = "riddle-answer";
    answer.textContent = `🎉 ${content.solution}`;
    answer.hidden = true;
    reveal.addEventListener("click", () => {
      answer.hidden = false;
      answer.classList.add("revealed");
      reveal.disabled = true;
      reveal.textContent = "✨ Gelöst!";
    });
    contentArea.append(reveal, answer);
    return;
  }

  if (content.type === "answer") {
    contentArea.classList.add("answer-content");

    const question = document.createElement("p");
    question.className = "quiz-question";
    question.textContent = content.question;
    contentArea.appendChild(question);

    const emojis = document.createElement("div");
    emojis.className = "emoji-raetsel";
    emojis.textContent = content.emojis;
    contentArea.appendChild(emojis);

    const label = document.createElement("label");
    label.className = "answer-label";
    label.textContent = "Deine Antwort:";
    label.htmlFor = "day-answer";

    const input = document.createElement("input");
    input.id = "day-answer";
    input.className = "answer-input";
    input.type = "text";
    input.autocomplete = "off";
    input.placeholder = "Titel des Weihnachtsliedes eingeben …";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-button";
    button.textContent = "Antwort prüfen";

    const feedback = document.createElement("div");
    feedback.className = "answer-feedback";
    feedback.setAttribute("aria-live", "polite");

    function normalize(value) {
      return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[’‘]/g, "'")
        .replace(/[^a-z0-9äöüß' ]/gi, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function checkAnswer() {
      const answer = normalize(input.value);
      const correct = content.acceptedAnswers.some(
        (item) => normalize(item) === answer,
      );
      input.classList.toggle("answer-correct", correct);
      input.classList.toggle("answer-wrong", !correct);
      feedback.className = `answer-feedback ${correct ? "success" : "error"}`;
      feedback.textContent = correct
        ? "🎉 Richtig!"
        : "Noch nicht. Versuch es noch einmal!";
    }

    button.addEventListener("click", checkAnswer);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") checkAnswer();
    });

    contentArea.append(label, input, button, feedback);

    const solution = document.createElement("button");
    solution.type = "button";
    solution.className = "answer-solution";
    solution.textContent = "Lösung anzeigen";
    solution.addEventListener("click", () => {
      feedback.className = "answer-feedback success";
      feedback.textContent = `🎄 ${content.solution}`;
    });
    contentArea.appendChild(solution);
    return;
  }

  if (content.type === "filmquiz") {
    contentArea.classList.add("quiz-content", "filmquiz-content");

    const intro = document.createElement("p");
    intro.className = "quiz-intro";
    intro.textContent =
      "Wähle bei jeder Frage die richtige Szene aus. Die Lösung wird erst nach deiner Auswahl angezeigt.";
    contentArea.appendChild(intro);

    const quizState = content.questions.map(() => null);
    const questionBlocks = [];

    content.questions.forEach((item, questionIndex) => {
      const questionBlock = document.createElement("section");
      questionBlock.className = "filmquiz-question";
      if (questionIndex > 0) questionBlock.hidden = true;
      questionBlocks.push(questionBlock);

      const question = document.createElement("p");
      question.className = "quiz-question";
      question.textContent = item.question;
      questionBlock.appendChild(question);

      const options = document.createElement("div");
      options.className = "filmquiz-options";

      const feedback = document.createElement("div");
      feedback.className = "filmquiz-feedback";
      feedback.setAttribute("aria-live", "polite");

      item.options.forEach((option, optionIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filmquiz-option";
        button.textContent = option;
        button.addEventListener("click", () => {
          if (quizState[questionIndex] !== null) return;
          quizState[questionIndex] = optionIndex;

          [...options.children].forEach((other, index) => {
            other.disabled = true;
            if (index === item.answer) other.classList.add("correct");
            if (index === optionIndex && optionIndex !== item.answer)
              other.classList.add("wrong");
          });

          feedback.classList.add(
            "show",
            optionIndex === item.answer ? "success" : "error",
          );
          feedback.textContent =
            optionIndex === item.answer
              ? "🎉 Richtig!"
              : `Noch nicht. Die richtige Antwort ist ${item.options[item.answer]}`;

          const nextQuestion = questionBlocks[questionIndex + 1];
          if (nextQuestion) {
            nextQuestion.hidden = false;
            nextQuestion.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            });
          }
        });
        options.appendChild(button);
      });

      questionBlock.append(options, feedback);
      contentArea.appendChild(questionBlock);
    });
    return;
  }

  if (content.type === "estimatequiz") {
    contentArea.classList.add("quiz-content", "estimatequiz-content");

    const intro = document.createElement("p");
    intro.className = "quiz-intro";
    intro.textContent = content.intro;
    contentArea.appendChild(intro);

    const quizState = content.questions.map(() => null);
    const questionBlocks = [];

    content.questions.forEach((item, questionIndex) => {
      const questionBlock = document.createElement("section");
      questionBlock.className = "estimatequiz-question";
      if (questionIndex > 0) questionBlock.hidden = true;
      questionBlocks.push(questionBlock);

      const question = document.createElement("p");
      question.className = "quiz-question";
      question.textContent = item.question;
      questionBlock.appendChild(question);

      const options = document.createElement("div");
      options.className = "estimatequiz-options";

      const feedback = document.createElement("div");
      feedback.className = "estimatequiz-feedback";
      feedback.setAttribute("aria-live", "polite");

      item.options.forEach((option, optionIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "estimatequiz-option";
        button.textContent = option;
        button.addEventListener("click", () => {
          if (quizState[questionIndex] !== null) return;
          quizState[questionIndex] = optionIndex;

          [...options.children].forEach((other, index) => {
            other.disabled = true;
            if (index === item.answer) other.classList.add("correct");
            if (index === optionIndex && optionIndex !== item.answer)
              other.classList.add("wrong");
          });

          feedback.classList.add(
            "show",
            optionIndex === item.answer ? "success" : "error",
          );
          feedback.textContent =
            optionIndex === item.answer
              ? "🎉 Richtig!"
              : `Die richtige Antwort ist ${item.options[item.answer]}`;

          const nextQuestion = questionBlocks[questionIndex + 1];
          if (nextQuestion) {
            nextQuestion.hidden = false;
            nextQuestion.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            });
          } else {
            const solution = document.createElement("div");
            solution.className = "estimatequiz-solution";
            solution.textContent = content.solution;
            contentArea.appendChild(solution);
          }
        });
        options.appendChild(button);
      });

      questionBlock.append(options, feedback);
      contentArea.appendChild(questionBlock);
    });
    return;
  }

  if (content.type === "quiz") {
    contentArea.classList.add("quiz-content");

    const question = document.createElement("p");
    question.className = "quiz-question";
    question.textContent = content.question;
    contentArea.appendChild(question);

    const emojis = document.createElement("div");
    emojis.className = "emoji-raetsel";
    emojis.textContent = content.emojis;
    contentArea.appendChild(emojis);

    const btn = document.createElement("button");
    btn.className = "quiz-button";
    btn.textContent = content.buttonText || "Ist die Lösung richtig?";

    const answerDiv = document.createElement("div");
    answerDiv.className = "quiz-answer";
    answerDiv.innerHTML = `🎉 <strong>Richtig!</strong><br><em>${content.answer}</em>`;

    btn.addEventListener("click", () => {
      if (answerDiv.classList.contains("show")) {
        answerDiv.classList.remove("show");
        btn.textContent = content.buttonText || "Ist die Lösung richtig?";
      } else {
        answerDiv.classList.add("show");
        btn.textContent = "Lösung ausblenden";
      }
    });

    contentArea.appendChild(btn);
    contentArea.appendChild(answerDiv);
    return;
  }

  if (content.type === "wuselgame") {
    renderWuselGame(content);
    return;
  }

  if (content.type === "poem") {
    contentArea.classList.add("poem-content");
    const poem = document.createElement("p");
    poem.className = "poem-text";
    poem.textContent = content.text || "";
    contentArea.appendChild(poem);
    return;
  }

  if (content.type === "movies") {
    contentArea.classList.add("movie-recommendations");
    const intro = document.createElement("p");
    intro.textContent = content.intro;
    contentArea.appendChild(intro);
    const list = document.createElement("ol");
    list.className = "movie-list";
    content.films.forEach((film, i) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="movie-number">${i + 1}</span><span>${film}</span>`;
      list.appendChild(li);
    });
    contentArea.appendChild(list);
    return;
  }

  if (content.type === "raclette") {
    contentArea.classList.add("raclette-content");
    content.sections.forEach((section) => {
      const heading = document.createElement("h3");
      heading.textContent = section.title;
      contentArea.appendChild(heading);
      const list = document.createElement("div");
      list.className = "raclette-list";
      section.items.forEach((item) => {
        const card = document.createElement("div");
        card.className = "raclette-item";
        const name = document.createElement("strong");
        name.textContent = item.name;
        card.appendChild(name);
        if (item.details?.length) {
          const ul = document.createElement("ul");
          item.details.forEach((detail) => {
            const li = document.createElement("li");
            li.textContent = detail;
            ul.appendChild(li);
          });
          card.appendChild(ul);
        }
        list.appendChild(card);
      });
      contentArea.appendChild(list);
    });
    return;
  }

  if (content.type === "video") {
    const intro = document.createElement("p");
    intro.textContent = content.text || "";
    contentArea.appendChild(intro);
    const video = document.createElement("video");
    video.className = "door-video";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    const source = document.createElement("source");
    source.src = content.video;
    source.type = "video/mp4";
    video.appendChild(source);
    contentArea.appendChild(video);
    return;
  }

  if (content.type === "image") {
    const p = document.createElement("p");
    p.textContent = content.text || "Heute gibt es ein Bild für dich. 🖼️";
    contentArea.appendChild(p);
    if (content.image) {
      const img = document.createElement("img");
      img.src = content.image;
      img.alt = content.alt || "Weihnachtliches Bild";
      img.className =
        "door-image" +
        (content.image.includes("spotify_weihnachtsplaylist")
          ? " spotify-code-image"
          : "");
      contentArea.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "game-slot";
      placeholder.textContent =
        "🖼️ Hier kann das persönliche Foto bzw. Video ergänzt werden.";
      contentArea.appendChild(placeholder);
    }
    return;
  }

  if (content.type === "game") {
    const gameSlot = document.createElement("div");
    gameSlot.className = "game-slot";
    gameSlot.textContent = "🎮 Hier kommt später dein Spiel hinein.";
    contentArea.appendChild(gameSlot);
    return;
  }

  const p = document.createElement("p");
  p.textContent = content.text || "Hier wartet bald deine Überraschung.";
  contentArea.appendChild(p);
}

function renderSpotDifference(content) {
  contentArea.classList.add("spotdiff-content");

  const instruction = document.createElement("p");
  instruction.className = "spotdiff-instruction";
  instruction.textContent =
    "Klicke im unteren Bild auf einen Fehler. Wenn du richtig liegst, wird die Stelle eingekreist.";
  contentArea.appendChild(instruction);

  const status = document.createElement("div");
  status.className = "spotdiff-status";
  status.setAttribute("aria-live", "polite");
  status.textContent = `Fehler gefunden: 0 / ${content.differences.length}`;
  contentArea.appendChild(status);

  const stage = document.createElement("div");
  stage.className = "spotdiff-stage";

  const img = document.createElement("img");
  img.src = content.image;
  img.alt = "Suchbild mit zwei Weihnachtsbildern";
  img.className = "spotdiff-image";
  stage.appendChild(img);

  const hotspotLayer = document.createElement("div");
  hotspotLayer.className = "spotdiff-hotspot-layer";
  stage.appendChild(hotspotLayer);

  const found = new Set();

  function addMarker(x, y, id) {
    const marker = document.createElement("span");
    marker.className = "spotdiff-marker correct";
    marker.dataset.id = id;
    marker.style.left = `${(x / img.naturalWidth) * 100}%`;
    marker.style.top = `${(y / img.naturalHeight) * 100}%`;
    stage.appendChild(marker);
  }

  function markDifference(diff) {
    if (found.has(diff.id)) return;
    found.add(diff.id);
    addMarker(diff.bottom[0], diff.bottom[1], diff.id);
    hotspotLayer
      .querySelectorAll(`[data-id="${diff.id}"]`)
      .forEach((hotspot) => {
        hotspot.disabled = true;
        hotspot.style.pointerEvents = "none";
      });
    status.textContent = `Fehler gefunden: ${found.size} / ${content.differences.length}`;

    if (found.size === content.differences.length) {
      status.textContent = `🎉 Super! Du hast alle ${content.differences.length} Fehler gefunden!`;
      status.classList.add("success");
      stage.classList.add("complete");
    }
  }

  // Erst nach dem Laden stehen die natürlichen Bildmaße zur Verfügung.
  function createHotspots() {
    if (!img.naturalWidth || !img.naturalHeight) return;
    hotspotLayer.replaceChildren();
    content.differences.forEach((diff) => {
      // Mehrere Teilflächen können gemeinsam einen geschwungenen Fehler bilden.
      (diff.regions || [diff]).forEach((region) => {
        const [x, y] = region.bottom;
        const [rx, ry] = region.radius;
        const hotspot = document.createElement("button");
        hotspot.type = "button";
        hotspot.className = "spotdiff-hotspot";
        hotspot.style.left = `${(x / img.naturalWidth) * 100}%`;
        hotspot.style.top = `${(y / img.naturalHeight) * 100}%`;
        hotspot.style.width = `${((2 * rx) / img.naturalWidth) * 100}%`;
        hotspot.style.height = `${((2 * ry) / img.naturalHeight) * 100}%`;
        hotspot.dataset.id = diff.id;
        hotspot.setAttribute(
          "aria-label",
          `Fehler ${diff.id} im unteren Bild finden`,
        );
        hotspot.disabled = found.has(diff.id);
        hotspot.style.pointerEvents = hotspot.disabled ? "none" : "auto";
        hotspot.addEventListener("click", (event) => {
          // Die Schaltfläche zählt Maus-, Touch- und Tastaturklicks direkt.
          // Nicht erneut über die Positionsprüfung des Bildes auswerten.
          event.stopPropagation();
          markDifference(diff);
        });
        hotspotLayer.appendChild(hotspot);
      });
    });
  }

  img.addEventListener("load", createHotspots);
  if (img.complete) createHotspots();

  stage.addEventListener("click", (event) => {
    if (
      stage.classList.contains("complete") ||
      !img.naturalWidth ||
      !img.naturalHeight
    )
      return;
    const rect = img.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((event.clientX - rect.left) / rect.width) * img.naturalWidth;
    const y = ((event.clientY - rect.top) / rect.height) * img.naturalHeight;

    // Das obere Vergleichsbild bleibt ohne Trefferfunktion.
    if (x < 0 || x > img.naturalWidth || y < 240 || y > img.naturalHeight)
      return;

    let match = null;
    let distance = Infinity;
    content.differences.forEach((diff) => {
      // Alle Teilflächen gehören zu derselben ID und zählen zusammen nur einmal.
      const d = Math.min(
        ...(diff.regions || [diff]).map((region) => {
          const [cx, cy] = region.bottom;
          const [rx, ry] = region.radius;
          return Math.hypot((x - cx) / rx, (y - cy) / ry);
        }),
      );
      if (d <= 1 && d < distance) {
        distance = d;
        match = diff;
      }
    });

    // Ein erneuter Klick auf einen gefundenen Fehler zählt keinen Nachbarn mit.
    if (match && !found.has(match.id)) {
      markDifference(match);
    }
  });

  contentArea.appendChild(stage);

  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "wusel-reset";
  reset.textContent = "Nochmal suchen";
  reset.addEventListener("click", () => {
    found.clear();
    stage.classList.remove("complete");
    stage
      .querySelectorAll(".spotdiff-marker")
      .forEach((marker) => marker.remove());
    createHotspots();
    status.classList.remove("success");
    status.textContent = `Fehler gefunden: 0 / ${content.differences.length}`;
  });
  contentArea.appendChild(reset);
}

function renderSongGuess(content) {
  contentArea.classList.add("songguess-content");

  const intro = document.createElement("p");
  intro.className = "songguess-intro";
  intro.textContent = content.intro;
  contentArea.appendChild(intro);

  const progress = document.createElement("div");
  progress.className = "songguess-progress";
  contentArea.appendChild(progress);

  const question = document.createElement("p");
  question.className = "songguess-question";
  contentArea.appendChild(question);

  const emojis = document.createElement("div");
  emojis.className = "songguess-emojis";
  contentArea.appendChild(emojis);

  const optionsWrap = document.createElement("div");
  optionsWrap.className = "songguess-options";
  contentArea.appendChild(optionsWrap);

  const feedback = document.createElement("div");
  feedback.className = "songguess-feedback";
  contentArea.appendChild(feedback);

  const next = document.createElement("button");
  next.type = "button";
  next.className = "quiz-button";
  next.textContent = "Nächster Titel";
  next.hidden = true;
  contentArea.appendChild(next);

  let current = 0;

  function renderRound() {
    const round = content.rounds[current];
    progress.textContent = `Lied ${current + 1} von ${content.rounds.length}`;
    question.textContent = round.question;
    emojis.textContent = round.emojis;
    feedback.textContent = "";
    feedback.className = "songguess-feedback";
    next.hidden = true;
    optionsWrap.innerHTML = "";
    optionsWrap.dataset.locked = "false";

    const shuffledOptions = round.options.map((option, index) => ({
      option,
      correct: index === round.answer,
    }));
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOptions[i], shuffledOptions[j]] = [
        shuffledOptions[j],
        shuffledOptions[i],
      ];
    }

    shuffledOptions.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "songguess-option";
      button.textContent = `${String.fromCharCode(65 + index)}. ${item.option}`;
      button.addEventListener("click", () => {
        if (optionsWrap.dataset.locked === "true") return;

        if (item.correct) {
          optionsWrap.dataset.locked = "true";
          button.classList.add("correct");
          feedback.textContent = "🎉 Richtig!";
          feedback.classList.add("success");
          next.hidden = false;
        } else {
          button.classList.add("wrong");
          feedback.textContent = "Noch nicht – versuche es noch einmal.";
          feedback.classList.add("error");
          window.setTimeout(() => button.classList.remove("wrong"), 500);
        }
      });
      optionsWrap.appendChild(button);
    });
  }

  next.addEventListener("click", () => {
    if (current < content.rounds.length - 1) {
      current += 1;
      renderRound();
    } else {
      progress.textContent = "🎄 Alle vier Lieder geschafft!";
      question.textContent =
        "Du hast das Emoji-Weihnachtslied-Rätsel komplett gelöst.";
      emojis.textContent = "🎶🎅✨";
      optionsWrap.innerHTML = "";
      feedback.textContent = "Super gemacht!";
      feedback.className = "songguess-feedback success";
      next.hidden = true;
    }
  });

  renderRound();
}

function renderWuselGame(content) {
  contentArea.classList.add("wusel-content");

  const instruction = document.createElement("p");
  instruction.className = "wusel-instruction";
  instruction.textContent = content.text;
  contentArea.appendChild(instruction);

  const status = document.createElement("div");
  status.className = "wusel-status";
  status.setAttribute("aria-live", "polite");
  contentArea.appendChild(status);

  const game = document.createElement("div");
  game.className = "wusel-game";
  game.setAttribute("role", "group");
  game.setAttribute("aria-label", "Interaktives Wuselbild");

  const img = document.createElement("img");
  img.src = content.image;
  img.alt = content.alt;
  img.className = "wusel-image wusel-source-image";
  img.setAttribute("aria-hidden", "true");
  game.appendChild(img);

  const canvas = document.createElement("canvas");
  canvas.className = "wusel-canvas";
  canvas.width = 290;
  canvas.height = 405;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", content.alt);
  game.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const ballButtons = new Map();
  const selected = new Set();
  let currentPair = [];
  let imageReady = false;

  function drawBase() {
    if (!imageReady) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, 290, 405);
  }

  function copyBall(source, target) {
    if (!imageReady) return;
    const radius = 13;
    const size = radius * 2 + 2;
    const sx = source[0] - radius - 1;
    const sy = source[1] - radius - 1;
    const tx = target[0] - radius - 1;
    const ty = target[1] - radius - 1;
    const patch = document.createElement("canvas");
    patch.width = Math.ceil(size);
    patch.height = Math.ceil(size);
    const patchCtx = patch.getContext("2d");
    patchCtx.save();
    patchCtx.beginPath();
    patchCtx.arc(size / 2, size / 2, radius, 0, Math.PI * 2);
    patchCtx.clip();
    patchCtx.drawImage(img, sx, sy, size, size, 0, 0, size, size);
    patchCtx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(target[0], target[1], radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.drawImage(patch, tx, ty);
    ctx.restore();
  }

  function matchingPair() {
    // Diese beiden festgelegten Positionen bilden das echte Lösungspaar.
    // Das erste Kugelmotiv wird beim Start der Runde an die zweite Position kopiert.
    return content.matchingBalls.map(({ x, y }) => [x, y]);
  }

  function renderRound() {
    selected.clear();
    game.classList.remove("solved");
    game
      .querySelectorAll(".wusel-result-marker")
      .forEach((marker) => marker.remove());
    game
      .querySelectorAll(".wusel-hotspot")
      .forEach((hotspot) => hotspot.remove());
    ballButtons.clear();

    currentPair = matchingPair();
    const targetKeys = new Set(currentPair.map(([x, y]) => `${x},${y}`));

    drawBase();
    // Das Motiv der ersten Kugel wird an beiden Zielpositionen platziert.
    // Dadurch entsteht pro Runde ein anderes identisches Paar.
    copyBall(currentPair[0], currentPair[0]);
    copyBall(currentPair[0], currentPair[1]);

    status.classList.remove("success");
    status.textContent = "Noch keine Kugel ausgewählt.";

    function addCircle(x, y, correct) {
      const marker = document.createElement("span");
      marker.className = `wusel-result-marker ${correct ? "correct" : "wrong"}`;
      marker.style.left = `${(x / 290) * 100}%`;
      marker.style.top = `${(y / 405) * 100}%`;
      marker.dataset.ballKey = `${x},${y}`;
      game.appendChild(marker);
    }

    function selectBall(x, y, button) {
      const key = `${x},${y}`;
      if (selected.has(key) || game.classList.contains("solved")) return;

      selected.add(key);
      button?.classList.add("selected");
      const correct = targetKeys.has(key);
      addCircle(x, y, correct);

      const foundTargets = [...selected].filter((keyValue) =>
        targetKeys.has(keyValue),
      ).length;
      if (correct) {
        if (foundTargets === targetKeys.size) {
          status.textContent =
            "🎉 Gefunden! Du hast die beiden richtigen Christbaumkugeln gefunden.";
          status.classList.add("success");
          game.classList.add("solved");
          reset.textContent = "🔄 Neues Wuselbild";
        } else {
          status.textContent =
            "🟢 Richtig! Jetzt noch die andere gleiche Kugel anklicken. 🎄";
        }
      } else {
        status.textContent =
          "🔴 Falsch – diese Kugel gehört nicht zum Paar. Versuch es weiter!";
      }
    }

    content.balls.forEach(([x, y]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wusel-hotspot";
      button.style.left = `${(x / 290) * 100}%`;
      button.style.top = `${(y / 405) * 100}%`;
      button.setAttribute("aria-label", `Christbaumkugel bei ${x}, ${y}`);
      button.dataset.ballKey = `${x},${y}`;
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        selectBall(x, y, button);
      });
      ballButtons.set(`${x},${y}`, button);
      game.appendChild(button);
    });

    game.onclick = (event) => {
      if (event.target === canvas || event.target === game) {
        const rect = canvas.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 290;
        const y = ((event.clientY - rect.top) / rect.height) * 405;
        let nearest = null;
        let nearestDistance = Infinity;
        content.balls.forEach(([bx, by]) => {
          const distance = Math.hypot(x - bx, y - by);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearest = [bx, by];
          }
        });
        if (nearest && nearestDistance <= 16) {
          const [bx, by] = nearest;
          selectBall(bx, by, ballButtons.get(`${bx},${by}`));
        }
      }
    };
  }

  contentArea.appendChild(game);

  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "wusel-reset";
  reset.textContent = "🔄 Neues Wuselbild";
  reset.addEventListener("click", renderRound);
  contentArea.appendChild(reset);

  let imageInitialized = false;
  function initializeWuselImage() {
    if (imageInitialized || !img.complete || img.naturalWidth === 0) return;
    imageInitialized = true;
    imageReady = true;
    renderRound();
  }

  img.addEventListener("load", initializeWuselImage, { once: true });
  img.addEventListener(
    "error",
    () => {
      status.textContent =
        "Das Wuselbild konnte nicht geladen werden. Bitte lade die Seite neu.";
      status.classList.remove("success");
    },
    { once: true },
  );
  initializeWuselImage();
}

function renderCrossword(content) {
  const subtitle = document.createElement("p");
  subtitle.className = "crossword-subtitle";
  subtitle.textContent = content.subtitle;
  contentArea.appendChild(subtitle);

  // Antwort 3 (SCHNEE) beginnt eine Zeile weiter oben, damit sie unten
  // nicht unnötig in die darunterliegenden Antworten hineinragt.
  const size = 13;
  const placements = [
    { number: 1, word: "KINDERPUNSCH", row: 0, col: 7, dir: "down" },
    { number: 2, word: "RUDOLF", row: 1, col: 1, dir: "down" },
    { number: 3, word: "SCHNEE", row: 0, col: 6, dir: "down" },
    { number: 4, word: "LICHTERKETTE", row: 5, col: 1, dir: "across" },
    { number: 5, word: "LEBKUCHEN", row: 7, col: 3, dir: "across" },
    { number: 6, word: "GESCHENK", row: 10, col: 4, dir: "across" },
  ];

  const cells = new Map();
  const starts = new Map();

  placements.forEach(({ number, word, row, col, dir }) => {
    starts.set(`${row},${col}`, number);
    [...word].forEach((letter, index) => {
      const r = row + (dir === "down" ? index : 0);
      const c = col + (dir === "across" ? index : 0);
      const key = `${r},${c}`;
      if (!cells.has(key)) {
        cells.set(key, {
          row: r,
          col: c,
          answer: letter,
          numbers: [],
        });
      }
      cells.get(key).numbers.push(number);
    });
  });

  const gridWrap = document.createElement("div");
  gridWrap.className = "crossword-grid-wrap";

  const grid = document.createElement("div");
  grid.className = "crossword-grid";
  grid.style.setProperty("--grid-size", size);

  const inputsByWord = new Map();

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const cell = document.createElement("div");
      const key = `${row},${col}`;
      const data = cells.get(key);
      cell.className = data
        ? "crossword-cell active"
        : "crossword-cell blocked";

      if (data) {
        const input = document.createElement("input");
        input.type = "text";
        input.maxLength = 1;
        input.autocomplete = "off";
        input.setAttribute(
          "aria-label",
          `Kreuzworträtsel Zeile ${row + 1}, Spalte ${col + 1}`,
        );
        input.dataset.answer = data.answer;

        if (starts.has(key)) {
          const number = document.createElement("span");
          number.className = "crossword-number";
          number.textContent = starts.get(key);
          cell.appendChild(number);
        }

        cell.appendChild(input);
      }

      grid.appendChild(cell);
    }
  }

  // Jede Antwort bekommt ihre eigene feste Eingabereihenfolge. Dadurch springt
  // der Cursor beim Tippen niemals von einer Antwort in eine andere.
  placements.forEach(({ number, word, row, col, dir }) => {
    const wordInputs = [];
    [...word].forEach((_, index) => {
      const r = row + (dir === "down" ? index : 0);
      const c = col + (dir === "across" ? index : 0);
      const cell = grid.children[r * size + c];
      const input = cell?.querySelector("input");
      if (input) {
        wordInputs.push(input);
      }
    });
    inputsByWord.set(number, wordInputs);
  });

  const wordContext = new WeakMap();

  inputsByWord.forEach((inputs, number) => {
    inputs.forEach((input, index) => {
      input.addEventListener("focus", () => {
        if (!wordContext.has(input)) {
          wordContext.set(input, number);
        }
      });

      input.addEventListener("input", (event) => {
        event.target.value = event.target.value
          .toUpperCase()
          .replace(/[^A-ZÄÖÜ]/g, "")
          .slice(0, 1);

        if (event.target.value) {
          focusCrosswordInputByWord(
            inputsByWord,
            wordContext.get(input) || number,
            index + 1,
          );
        }
      });

      input.addEventListener("keydown", (event) => {
        const activeWord = wordContext.get(input) || number;

        if (event.key === "Backspace" && !input.value) {
          event.preventDefault();
          focusCrosswordInputByWord(inputsByWord, activeWord, index - 1);
        }

        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          focusCrosswordInputByWord(inputsByWord, activeWord, index + 1);
        }

        if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          focusCrosswordInputByWord(inputsByWord, activeWord, index - 1);
        }
      });
    });
  });

  gridWrap.appendChild(grid);
  contentArea.appendChild(gridWrap);

  const controls = document.createElement("div");
  controls.className = "crossword-controls";

  const checkButton = document.createElement("button");
  checkButton.className = "crossword-button primary";
  checkButton.type = "button";
  checkButton.textContent = "✓ Lösung prüfen";

  const revealButton = document.createElement("button");
  revealButton.className = "crossword-button";
  revealButton.type = "button";
  revealButton.textContent = "Lösung anzeigen";

  const result = document.createElement("div");
  result.className = "crossword-result";
  result.setAttribute("aria-live", "polite");

  checkButton.addEventListener("click", () => {
    const inputs = [...grid.querySelectorAll("input")];
    const correct = inputs.filter(
      (input) => input.value.toUpperCase() === input.dataset.answer,
    ).length;
    const complete = inputs.length === cells.size && correct === inputs.length;
    inputs.forEach((input) =>
      input.classList.toggle(
        "wrong",
        input.value && input.value.toUpperCase() !== input.dataset.answer,
      ),
    );
    result.className = `crossword-result ${complete ? "success" : ""}`;
    result.textContent = complete
      ? "🎉 Geschafft! Das Kreuzworträtsel ist komplett richtig!"
      : `✨ ${correct} von ${inputs.length} Buchstaben sind richtig. Versuch es weiter!`;
  });

  revealButton.addEventListener("click", () => {
    grid.querySelectorAll("input").forEach((input) => {
      input.value = input.dataset.answer;
      input.classList.remove("wrong");
    });
    result.className = "crossword-result success";
    result.textContent =
      "🎄 Hier ist die Lösung – jetzt kannst du sie dir in Ruhe anschauen.";
  });

  controls.append(checkButton, revealButton);
  contentArea.append(controls, result);

  const clues = document.createElement("div");
  clues.className = "crossword-clues";
  ["horizontal", "vertical"].forEach((direction) => {
    const group = document.createElement("div");
    const title = document.createElement("h4");
    title.textContent =
      direction === "horizontal" ? "→ Horizontal" : "↓ Vertikal";
    group.appendChild(title);

    content.clues[direction].forEach(([number, clue]) => {
      const row = document.createElement("p");
      row.innerHTML = `<strong>${number}.</strong> ${clue}`;
      group.appendChild(row);
    });
    clues.appendChild(group);
  });
  contentArea.appendChild(clues);
}

function focusCrosswordInputByWord(inputsByWord, wordNumber, wordIndex) {
  if (wordIndex < 0) return;
  const inputs = inputsByWord.get(Number(wordNumber)) || [];
  const target = inputs[wordIndex];
  if (target) {
    const currentContext = Number(wordNumber);
    // Der nächste Buchstabe soll auch bei einer Kreuzungszelle weiterhin
    // derselben Antwort folgen.
    target.focus();
  }
}

function openDoor(day, ball) {
  const dayNumber = Number(day);
  const latestAvailableDay = getLatestAvailableDay();

  // Auch ein direkter Aufruf darf kein Türchen aus der Zukunft öffnen.
  if (dayNumber > latestAvailableDay || dayNumber < 1 || dayNumber > 24) {
    updateDoorStates();
    return;
  }

  activeDoorBall = ball;

  if (!openedDoors.has(String(dayNumber))) {
    openedDoors.add(String(dayNumber));
    saveOpenedDoors();
  }

  updateDoorStates();

  playChristmasSound();
  zoomBall.textContent = day;

  zoomBall.className = "zoom-ball";
  ["red", "dark", "sage", "rose"].forEach((color) => {
    if (ball.classList.contains(color)) zoomBall.classList.add(color);
  });

  overlay.classList.remove(
    "door-special-2",
    "door-special-6",
    "door-special-24",
  );
  if (dayNumber === 2) overlay.classList.add("door-special-2");
  if (dayNumber === 6) overlay.classList.add("door-special-6");
  if (dayNumber === 24) overlay.classList.add("door-special-24");

  const content = dayContent[dayNumber];
  dayTitle.textContent = content?.title || `Türchen ${day}`;
  renderContent(content);

  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function closeDoor() {
  overlay.classList.remove(
    "open",
    "door-special-2",
    "door-special-6",
    "door-special-24",
  );
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeDoorBall?.focus();
  activeDoorBall = null;
}

balls.forEach((ball) => {
  ball.addEventListener("click", () => openDoor(ball.dataset.day, ball));
});

updateDoorStates();
scheduleDoorStateUpdate();

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateDoorStates();
});

closeButton.addEventListener("click", closeDoor);
backButton.addEventListener("click", closeDoor);

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeDoor();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && overlay.classList.contains("open")) closeDoor();
});

/* ==========================================
   SCHNEEFLOCKEN
   ========================================== */

const snowContainer = document.querySelector(".snow");

function createSnowflakes() {
  const count =
    window.innerWidth >= 1200 ? 22 : window.innerWidth >= 700 ? 18 : 14;
  const symbols = ["❄", "❅", "❆", "•"];

  snowContainer.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = 7 + Math.random() * 18;
    const duration = 7 + Math.random() * 15;
    const delay = Math.random() * -20;

    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${size}px`;
    flake.style.opacity = `${0.25 + Math.random() * 0.65}`;
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;
    flake.style.setProperty("--drift-a", `${-45 + Math.random() * 90}px`);
    flake.style.setProperty("--drift-b", `${-70 + Math.random() * 140}px`);
    flake.style.setProperty("--drift-c", `${-55 + Math.random() * 110}px`);
    flake.style.setProperty("--drift-d", `${-90 + Math.random() * 180}px`);

    snowContainer.appendChild(flake);
  }
}

createSnowflakes();

let snowResizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(snowResizeTimer);
  snowResizeTimer = setTimeout(createSnowflakes, 250);
});

/* ==========================================
   HELL-/DUNKELMODUS
   ========================================== */
const themeToggle = document.getElementById("themeToggle");
const THEME_KEY = "weihnachtskalenderTheme";

function applyTheme(light) {
  document.body.classList.toggle("light-theme", light);
  if (themeToggle) {
    themeToggle.checked = light;
    themeToggle.setAttribute(
      "aria-label",
      light ? "Dunkelmodus aktivieren" : "Hellmodus aktivieren",
    );
  }
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem(THEME_KEY) || "dark";
} catch {
  savedTheme = "dark";
}

applyTheme(savedTheme === "light");

themeToggle?.addEventListener("change", () => {
  const light = themeToggle.checked;
  applyTheme(light);
  try {
    localStorage.setItem(THEME_KEY, light ? "light" : "dark");
  } catch {
    // Falls localStorage blockiert ist, bleibt die Auswahl für die aktuelle Sitzung aktiv.
  }
});

/* ==========================================
   GESCHENK-EASTER-EGGS
   ========================================== */

const easterToast = document.getElementById("easterToast");
const easterImage = document.getElementById("easterImage");
const easterClose = document.getElementById("easterClose");
const gifts = document.querySelectorAll(".gift");

const easterEggs = [
  { image: "assets/geschenk_easter_1.png", alt: "Easter-Egg-Bild 1" },
  { image: "assets/geschenk_easter_2.png", alt: "Easter-Egg-Bild 2" },
  { image: "assets/geschenk_easter_3.png", alt: "Easter-Egg-Bild 3" },
];

let toastTimer;

function showEasterEgg(index) {
  const egg = easterEggs[index];
  if (!egg) return;

  easterImage.src = egg.image;
  easterImage.alt = egg.alt;
  easterToast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    easterToast.classList.remove("show");
  }, 7000);
}

gifts.forEach((gift) => {
  gift.addEventListener("click", () => {
    showEasterEgg(Number(gift.dataset.easter));
  });
});

easterClose.addEventListener("click", () => {
  easterToast.classList.remove("show");
});

/* ESC schließt jetzt auch das Easter-Egg */
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    easterToast.classList.remove("show");
  }
});

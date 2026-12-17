// Every published version of HomeDrop, newest first. The downloads page lists all of them,
// and the home page offers the first one.
//
// To publish a new version:
//   1. Create a GitHub release tagged `v<version>` in this repo and attach the files.
//   2. Copy the newest entry below, paste it ABOVE it and change version, date, stage,
//      files (name, bytes, sha256) and notes (both languages).
//      Sizes and hashes:  PowerShell: Get-FileHash <file>; (Get-Item <file>).Length
//                         Linux:      sha256sum <file>; stat -c %s <file>
//   3. Commit and push: GitHub Pages rebuilds the site by itself.

export type Platform = 'windows' | 'android' | 'linux'

/** The kind of package; its name and description are in the locales (download.kinds). */
export type FileKind = 'exe' | 'zip' | 'apk' | 'deb' | 'tar'

export interface ReleaseFile {
  platform: Platform
  kind: FileKind
  /** Exact file name in the GitHub release. */
  file: string
  bytes: number
  sha256: string
  /** The one offered first for its platform. */
  primary?: boolean
}

/** One change. `title` is the short line; `text` explains it. */
export interface NoteItem {
  title: string
  text?: string
  /** Also shown in "What's new" on the home page (newest version only). */
  highlight?: boolean
}

/** A group of changes. `kind` picks the marker colour; `title` is free text. */
export interface NoteSection {
  kind: 'new' | 'improved' | 'fixed'
  title: string
  items: NoteItem[]
}

export interface ReleaseNotes {
  summary: string
  sections: NoteSection[]
}

export interface Release {
  version: string
  /** Publication date, YYYY-MM-DD. */
  date: string
  /** 'beta' = test version. */
  stage: 'beta' | 'stable'
  files: ReleaseFile[]
  notes: { en: ReleaseNotes; pl: ReleaseNotes }
}

export const releases: Release[] = [
  {
    version: '0.2.0',
    date: '2026-12-17',
    stage: 'beta',
    files: [
      {
        platform: 'windows',
        kind: 'exe',
        file: 'HomeDrop-0.2.0-Setup.exe',
        bytes: 8461911,
        sha256: '485b75e9f36714b13f99f100e42d7f1536f5d523de1fcef36f0911a93a62ec81',
        primary: true,
      },
      {
        platform: 'windows',
        kind: 'zip',
        file: 'HomeDrop-0.2.0-windows-x64.zip',
        bytes: 11903559,
        sha256: '2eea47c404bf6e60aa3b1c3cc7a9d4de82d515d0c146793e68a35abce2c8ac61',
      },
      {
        platform: 'android',
        kind: 'apk',
        file: 'HomeDrop-0.2.0.apk',
        bytes: 29531615,
        sha256: 'c8bdb5f49d575f93f6dbe580b237e4f9b2ffc45ef295ca802509c1da0b16cc84',
        primary: true,
      },
      {
        platform: 'linux',
        kind: 'deb',
        file: 'homedrop_0.2.0_amd64.deb',
        bytes: 10840140,
        sha256: '8aba4151f55659dd29ac438c55caf73aa4d1762bc90968511eb605a1084ce4a4',
        primary: true,
      },
      {
        platform: 'linux',
        kind: 'tar',
        file: 'homedrop-0.2.0-linux-x86_64.tar.gz',
        bytes: 14762850,
        sha256: '4ed80bfb59cbbbcde5caade5bfac7088a23f67ed758bb4031b73bb9de9dadbda',
      },
    ],
    notes: {
      en: {
        summary:
          'A new look for the app, faster screen sharing and transfers, Windows notifications and many fixes. Install it over 0.1.0: your devices stay paired.',
        sections: [
          {
            kind: 'new',
            title: 'New',
            items: [
              {
                title: 'Windows: a HomeDrop icon in the tray, and notifications',
                text: 'With no HomeDrop tab open, received files, messages, texts, alerts and requests show up as Windows notifications. Clicking the icon or a notification opens HomeDrop. Texts from the clipboard are not shown in the notification (they may be a password), only who sent them.',
                highlight: true,
              },
              {
                title: 'Drag and drop on the PC',
                text: 'Drag files from a folder onto a device in the list to send them to it. The row lights up while you drag.',
                highlight: true,
              },
            ],
          },
          {
            kind: 'improved',
            title: 'A new look',
            items: [
              {
                title: 'The header is one row',
                text: 'The logo, one button with the chosen device (its dot shows if it is online) and the Settings gear. On the phone the header takes half the space.',
              },
              {
                title: 'One main button for each device',
                text: '"Send files…" is the only button; the rest is in the ⋯ menu. Instead of an ID you see "online" or "seen 4 min ago".',
                highlight: true,
              },
              {
                title: 'Pairing',
                text: 'With no paired devices a large pairing card welcomes you. Otherwise "+ Pair" above the list shows the QR code at once.',
              },
              { title: '"First steps" folds into one line ("1 of 2 done") once something is done' },
              {
                title: 'Queue: status colours',
                text: 'Requests and alerts waiting for you are in a warm colour, finished ones green, errors red.',
              },
              { title: 'Fewer frames: items in cards are rows divided by a line, not boxes in boxes' },
              { title: 'Icons instead of emoji, the same on every phone' },
              {
                title: 'Colours from the logo and a very legible font',
                text: 'Atkinson Hyperlegible Next, designed so letters are not confused (I/l/1, O/0), built into the app, with Polish letters.',
              },
            ],
          },
          {
            kind: 'improved',
            title: 'Faster',
            items: [
              {
                title: 'Screen sharing adapts to the network',
                text: 'When the network cannot keep up (Wi-Fi far from the router, Tailscale), the picture no longer keeps freezing: the encoder lowers the bitrate at once and goes back to full quality when things calm down. Works with the Windows encoder (PC to phone).',
                highlight: true,
              },
              {
                title: 'Sharper text when the screen is scaled down',
                text: 'Screens larger than the sent picture (e.g. 2880×1800 to 1920×1200) are scaled faster (12 instead of 14 ms a frame) and with clearer text.',
              },
              {
                title: 'Many small files about 2× faster',
                text: 'Files from one transfer are received in parallel (up to 8 at once), and writing to disk runs alongside receiving.',
                highlight: true,
              },
              {
                title: 'Faster transfers over longer distances',
                text: 'A larger transfer window: at about 50 ms of delay (e.g. through Tailscale) a big file goes about 60% faster (measured: 18 to 29 MB/s).',
              },
            ],
          },
          {
            kind: 'improved',
            title: 'Linux',
            items: [
              {
                title: 'Screen sharing (X11) faster and without random errors',
                text: 'Each frame used to open new connections to the X server, which sometimes ended in "Connection reset". Now one connection serves the whole session.',
              },
              {
                title: 'Window screenshots in alerts with simpler window managers',
                text: 'Without an EWMH window manager (e.g. dwm) alerts came without a picture. Now HomeDrop finds the window itself.',
              },
              {
                title: 'Tested on Ubuntu 24.04 (X11)',
                text: 'Files (also with Polish names), dragging files onto the page, clipboard, chat, shared folders with permissions, alerts, the queue, waking up and unpairing on both sides.',
              },
            ],
          },
          {
            kind: 'fixed',
            title: 'Fixed',
            items: [
              {
                title: 'Android: no notifications in the installed app',
                text: 'In the release build no notification showed up: alerts ("Claude finished"), messages, texts and requests arrived, but silently while the app was in the background. Code optimisation removed the functions that show them; now they are kept.',
                highlight: true,
              },
              {
                title: 'Windows: updating while HomeDrop is running',
                text: 'The installer did not always stop the running version, so old program files could stay. Now it waits for the old version to close and, after a silent update (/S), starts HomeDrop again.',
              },
              {
                title: 'Queue: a cancelled message could still arrive',
                text: 'Each message is now checked right before it is sent, and a message already on its way says so instead of being "cancelled" silently.',
              },
              {
                title: 'Windows, "Always ask": "Allow" did not work',
                text: 'The question about viewing the screen, control or a screenshot treated agreeing as refusing. Now the buttons work, and the dialog says what each of them means.',
              },
              { title: 'Windows: an unanswered screen question now closes by itself after a minute' },
              {
                title: 'Privacy: window titles with "Ask"',
                text: 'A device with the "Ask" rule could get the list of open windows with their titles without asking. Now it only gets program names; titles are visible only to a device with "Allow".',
              },
              { title: 'A second copy of HomeDrop on the same data now stops at once and says where the first one runs' },
              {
                title: 'Clear messages instead of technical errors',
                text: 'Sending files to an offline device, opening the HomeDrop page without its key, homedrop notify with another data folder, and a wrong command from the page all say plainly what happened.',
              },
              {
                title: 'Unpairing works on both sides',
                text: '"Unpair" tells the other device (if it is online), which removes the pairing too. Messages waiting for an unpaired device are marked as not sent.',
                highlight: true,
              },
              { title: 'Pairing the same device again shows a hint that the old entry can be unpaired' },
              { title: 'Android: the permissions window points to Settings (gear) > Permissions' },
              {
                title: 'Android: scanning the QR code after "Only this time" or a refusal',
                text: 'The app offers to open its settings, and the camera starts once the app is back in front.',
              },
            ],
          },
        ],
      },
      pl: {
        summary:
          'Nowy wygląd aplikacji, szybsze udostępnianie ekranu i przesyłanie, powiadomienia w Windows i wiele poprawek. Zainstaluj na 0.1.0: urządzenia zostają sparowane.',
        sections: [
          {
            kind: 'new',
            title: 'Nowe',
            items: [
              {
                title: 'Windows: ikona HomeDrop w zasobniku i powiadomienia',
                text: 'Gdy żadna karta HomeDrop nie jest otwarta, odebrane pliki, wiadomości, teksty, alerty i prośby pokazują się jako powiadomienia Windows. Kliknięcie ikony albo powiadomienia otwiera HomeDrop. Treść tekstu ze schowka nie jest pokazywana (bywa hasłem), tylko kto go wysłał.',
                highlight: true,
              },
              {
                title: 'Przeciągnij i upuść na komputerze',
                text: 'Pliki przeciągnięte z folderu na urządzenie na liście są do niego wysyłane. Wiersz podświetla się podczas przeciągania.',
                highlight: true,
              },
            ],
          },
          {
            kind: 'improved',
            title: 'Nowy wygląd',
            items: [
              {
                title: 'Nagłówek w jednym rzędzie',
                text: 'Logo, jeden przycisk z wybranym urządzeniem (kropka pokazuje, czy jest w sieci) i koło zębate Ustawień. Na telefonie nagłówek zajmuje o połowę mniej miejsca.',
              },
              {
                title: 'Jeden główny przycisk przy każdym urządzeniu',
                text: 'Jest tylko „Wyślij pliki…”, reszta jest w menu ⋯. Zamiast identyfikatora widać „online” albo „widziane 4 min temu”.',
                highlight: true,
              },
              {
                title: 'Parowanie',
                text: 'Bez sparowanych urządzeń ekran wita dużą kartą parowania. Gdy urządzenia już są, „+ Paruj” nad listą od razu pokazuje kod QR.',
              },
              { title: '„Pierwsze kroki” zwijają się do jednej linii („gotowe: 1 z 2”), gdy coś jest już zrobione' },
              {
                title: 'Kolejka: kolory statusów',
                text: 'Prośby i alerty czekające na Ciebie są w ciepłym kolorze, zakończone na zielono, błędy na czerwono.',
              },
              { title: 'Mniej ramek: elementy w kartach są wierszami oddzielonymi linią, a nie ramkami w ramkach' },
              { title: 'Ikony zamiast emoji, takie same na każdym telefonie' },
              {
                title: 'Kolory z logo i czytelna czcionka',
                text: 'Atkinson Hyperlegible Next, zaprojektowana tak, by litery się nie myliły (I/l/1, O/0), wbudowana w aplikację, z polskimi znakami.',
              },
            ],
          },
          {
            kind: 'improved',
            title: 'Wydajność',
            items: [
              {
                title: 'Udostępnianie ekranu dopasowuje się do sieci',
                text: 'Gdy sieć nie nadąża (Wi-Fi daleko od routera, Tailscale), obraz nie zamarza już co chwilę: koder od razu zmniejsza bitrate i stopniowo wraca do pełnej jakości, gdy jest spokojnie. Działa z koderem Windows (komputer → telefon).',
                highlight: true,
              },
              {
                title: 'Ostrzejszy tekst przy zmniejszaniu obrazu',
                text: 'Ekrany większe niż wysyłany obraz (np. 2880×1800 → 1920×1200) są skalowane szybciej (12 zamiast 14 ms na klatkę) i z wyraźniejszym tekstem.',
              },
              {
                title: 'Wiele małych plików naraz ok. 2× szybciej',
                text: 'Pliki z jednej przesyłki są odbierane równolegle (do 8 naraz), a zapis na dysk działa obok odbioru z sieci.',
                highlight: true,
              },
              {
                title: 'Szybsze przesyłanie przy większych opóźnieniach',
                text: 'Większe okno przesyłania: przy opóźnieniu ok. 50 ms (np. przez Tailscale) duży plik przechodzi ok. 60% szybciej (zmierzone: 18 → 29 MB/s).',
              },
            ],
          },
          {
            kind: 'improved',
            title: 'Linux',
            items: [
              {
                title: 'Udostępnianie ekranu (X11) szybsze i bez losowych błędów',
                text: 'Każda klatka otwierała nowe połączenia z serwerem X, co czasem kończyło się błędem „Connection reset”. Teraz przez całe udostępnianie działa jedno połączenie.',
              },
              {
                title: 'Zrzut okna w alertach przy prostszych menedżerach okien',
                text: 'Bez menedżera okien zgodnego z EWMH (np. dwm) alert przychodził bez obrazka. Teraz HomeDrop sam znajduje okno.',
              },
              {
                title: 'Sprawdzone na Ubuntu 24.04 (X11)',
                text: 'Pliki (też z polskimi nazwami), przeciąganie plików na stronę, schowek, czat, foldery z uprawnieniami, alerty, kolejka, wybudzanie i rozparowanie po obu stronach.',
              },
            ],
          },
          {
            kind: 'fixed',
            title: 'Poprawione błędy',
            items: [
              {
                title: 'Android: brak powiadomień w aplikacji z instalatora',
                text: 'W wersji do instalowania żadne powiadomienie się nie pokazywało: alerty („Claude skończył”), wiadomości, teksty i prośby przychodziły, ale po cichu, gdy aplikacja była schowana. Optymalizacja kodu usuwała funkcje, które je pokazują; teraz są chronione.',
                highlight: true,
              },
              {
                title: 'Windows: aktualizacja przy działającym HomeDrop',
                text: 'Instalator nie zawsze zatrzymywał działającą wersję, więc stare pliki mogły zostać. Teraz czeka, aż stara wersja się zamknie, a po cichej aktualizacji (/S) uruchamia HomeDrop ponownie.',
              },
              {
                title: 'Kolejka: anulowana wiadomość mogła i tak dojść',
                text: 'Każda wiadomość jest sprawdzana tuż przed wysłaniem, a o wiadomości, która już leci, aplikacja mówi wprost, zamiast „anulować” ją po cichu.',
              },
              {
                title: 'Windows, „Zawsze pytaj”: „Zezwól” nie działało',
                text: 'Okienko z pytaniem o podgląd ekranu, sterowanie lub zrzut traktowało zgodę jak odmowę. Teraz przyciski działają, a okienko mówi, co oznacza każdy z nich.',
              },
              { title: 'Windows: pytanie o ekran bez odpowiedzi znika samo po minucie' },
              {
                title: 'Prywatność: tytuły okien przy „Pytaj”',
                text: 'Urządzenie z regułą „Pytaj” mogło bez pytania pobrać listę okien z ich tytułami. Teraz dostaje tylko nazwy programów; tytuły widzi wyłącznie urządzenie z regułą „Zezwalaj”.',
              },
              { title: 'Druga kopia HomeDrop na tych samych danych kończy się od razu z informacją, gdzie działa pierwsza' },
              {
                title: 'Zrozumiałe komunikaty zamiast błędów technicznych',
                text: 'Wysyłanie plików do urządzenia offline, strona HomeDrop bez klucza, homedrop notify przy innym folderze danych i błędne polecenie od strony mówią wprost, co się stało.',
              },
              {
                title: 'Rozparowanie działa po obu stronach',
                text: '„Rozparuj” zawiadamia drugie urządzenie (jeśli jest w sieci), które też usuwa parowanie. Wiadomości czekające na rozparowane urządzenie są oznaczane jako niewysłane.',
                highlight: true,
              },
              { title: 'Ponowne sparowanie tego samego urządzenia pokazuje podpowiedź, że stary wpis można rozparować' },
              { title: 'Android: okno uprawnień wskazuje Ustawienia (koło zębate) → Uprawnienia' },
              {
                title: 'Android: skanowanie kodu QR po „Tylko tym razem” lub odmowie',
                text: 'Aplikacja proponuje otwarcie swoich ustawień, a aparat startuje, gdy aplikacja wróci na wierzch.',
              },
            ],
          },
        ],
      },
    },
  },
  {
    version: '0.1.0',
    date: '2026-12-13',
    stage: 'beta',
    files: [
      {
        platform: 'windows',
        kind: 'exe',
        file: 'HomeDrop-0.1.0-Setup.exe',
        bytes: 8324191,
        sha256: '44738ec157d9fc4bebc769ca5e547f3e1f3f890a3526a6d4be370f30186a02fa',
        primary: true,
      },
      {
        platform: 'windows',
        kind: 'zip',
        file: 'HomeDrop-0.1.0-windows-x64.zip',
        bytes: 11707784,
        sha256: '3e0e53b4544ec6a620a09f298b7b94fe8330b92eff48622c6039f45fb1af6365',
      },
      {
        platform: 'android',
        kind: 'apk',
        file: 'HomeDrop-0.1.0.apk',
        bytes: 29334231,
        sha256: '599e5efb1cb551c3299694ee25db69111a1fb45b272697cc8658169b7aebff2b',
        primary: true,
      },
      {
        platform: 'linux',
        kind: 'deb',
        file: 'homedrop_0.1.0_amd64.deb',
        bytes: 10711410,
        sha256: '1f5c90a0d7a201516e2ae8e578e349f61559a78ae79fa6571af28e73848df35f',
        primary: true,
      },
      {
        platform: 'linux',
        kind: 'tar',
        file: 'homedrop-0.1.0-linux-x86_64.tar.gz',
        bytes: 14574089,
        sha256: '10044d74b8d563afe167d5b8470ea462a3c18857ed8bf0028917f4e514f6c411',
      },
    ],
    notes: {
      en: {
        summary: 'The first public test version.',
        sections: [
          {
            kind: 'new',
            title: 'Added',
            items: [
              { title: 'Pairing a phone and a PC with a QR code' },
              { title: 'Sending files and folders, checked with BLAKE3 and resumed after a Wi-Fi drop' },
              { title: 'Clipboard with saved texts, tags and search' },
              { title: 'Live chat and documents edited on both devices at once' },
              { title: 'Screen sharing with sound, remote control, screenshots and Wake-on-LAN' },
              { title: 'Shared folders with permissions for each device' },
              { title: 'Alerts on the phone, including "Claude finished" for Claude Code' },
              { title: 'Connecting outside home through Tailscale' },
              { title: 'English and Polish, five colour themes, support for large text and screen readers' },
            ],
          },
        ],
      },
      pl: {
        summary: 'Pierwsza publiczna wersja testowa.',
        sections: [
          {
            kind: 'new',
            title: 'Dodane',
            items: [
              { title: 'Parowanie telefonu i komputera kodem QR' },
              { title: 'Wysyłanie plików i folderów, sprawdzanych przez BLAKE3 i wznawianych po zerwaniu Wi-Fi' },
              { title: 'Schowek z zapisanymi tekstami, tagami i wyszukiwaniem' },
              { title: 'Czat na żywo i dokumenty edytowane na obu urządzeniach naraz' },
              { title: 'Udostępnianie ekranu z dźwiękiem, zdalne sterowanie, zrzuty ekranu i Wake-on-LAN' },
              { title: 'Wspólne foldery z uprawnieniami dla każdego urządzenia' },
              { title: 'Alerty na telefonie, w tym „Claude skończył” dla Claude Code' },
              { title: 'Łączenie poza domem przez Tailscale' },
              { title: 'Język polski i angielski, pięć motywów kolorów, obsługa dużego tekstu i czytników ekranu' },
            ],
          },
        ],
      },
    },
  },
]

export const latest = releases[0]

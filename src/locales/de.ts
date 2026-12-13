import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.lookUp': 'Markiertes Wort nachschlagen',
  'command.open': 'Wörterbuch öffnen',
  'command.createNote': 'Notiz für das Wort im Wörterbuch erstellen',
  'command.replaceSynonym': 'Wort durch ein Synonym ersetzen…',
  'command.previous': 'Zum vorherigen Wort im Wörterbuch zurückgehen',
  'command.next': 'Zum nächsten Wort im Wörterbuch vorgehen',
  'ribbon.lookUp': 'Wort nachschlagen',

  'menu.lookUp': '„{word}“ nachschlagen',
  'menu.replace': '„{word}“ durch ein Synonym ersetzen…',

  'notice.lookupFailed': 'Die Suche ist fehlgeschlagen.',
  'notice.noSynonyms': 'Keine Synonyme für „{word}“ gefunden.',
  'notice.textChanged': 'Der Text hat sich während der Auswahl geändert. Markiere das Wort erneut.',
  'notice.lookFirst': 'Schlage zuerst ein Wort nach und erstelle dann seine Notiz.',
  'notice.exists': '„{name}“ existiert bereits und wurde stattdessen geöffnet.',
  'notice.templateMissing': 'Vorlage „{path}“ nicht gefunden. Die eingebaute Notiz wurde verwendet.',
  'notice.playFailed': 'Die Aufnahme konnte nicht abgespielt werden.',
  'notice.error': 'Word Lookup: {message}',

  'modal.placeholder': '„{word}“ ersetzen durch…',
  'modal.empty': 'Kein passendes Synonym.',

  'view.title': 'Wörterbuch',
  'view.back': 'Zurück',
  'view.forward': 'Vor',
  'view.placeholder': 'Wort nachschlagen',
  'view.inputLabel': 'Nachzuschlagendes Wort',
  'view.typeWord': 'Gib ein Wort zum Nachschlagen ein.',
  'view.loading': '„{word}“ wird nachgeschlagen…',
  'view.hint': 'Gib ein Wort ein und drücke die Eingabetaste, oder markiere eines in einer Notiz und nutze „{command}“.',
  'view.play': 'Aussprache abspielen',
  'view.showMore': '{count} weitere anzeigen',
  'view.synonyms': 'Synonyme',
  'view.antonyms': 'Antonyme',
  'view.createNote': 'Notiz erstellen',

  'error.empty': 'Gib ein Wort zum Nachschlagen ein.',
  'error.timeout': 'Der Wörterbuchdienst hat nicht rechtzeitig geantwortet.',
  'error.unreachable': 'Das Wörterbuch ist nicht erreichbar. Prüfe deine Verbindung.',
  'error.service': 'Der Wörterbuchdienst hat mit einem Fehler geantwortet ({status}).',
  'error.rateLimited': 'Wiktionary begrenzt gerade die Anfragen. Versuche es in einer Minute erneut.',
  'error.wiktionary': 'Wiktionary hat mit einem Fehler geantwortet ({status}).',
  'error.notFound': 'Kein Eintrag für „{word}“ auf {language}.{hint}',
  'error.hint': ' Wiktionary hat es unter: {list}.',

  'setting.heading.lookup': 'Suche',
  'setting.heading.notes': 'Neue Notizen',
  'setting.language.name': 'Sprache des Wortes',
  'setting.language.desc': 'Englische Wörter stammen aus der Free Dictionary API, mit Wiktionary als Ersatz. Alle anderen Sprachen stammen aus Wiktionary, mit Definitionen auf Englisch.',
  'setting.relatedWords.name': 'Zusätzliche Synonyme und Antonyme suchen',
  'setting.relatedWords.desc': 'Wenn ein Wörterbucheintrag nur wenige nennt, werden weitere bei Datamuse abgefragt. Nur Englisch. Ausschalten, um nur das nachgeschlagene Wort an die Wörterbuchdienste zu senden.',
  'setting.folder.name': 'Ordner für neue Notizen',
  'setting.folder.desc': 'Notizen aus einer Suche werden hier erstellt. Leer lassen für das Stammverzeichnis des Tresors.',
  'setting.templateFile.name': 'Vorlagendatei',
  'setting.templateFile.desc': 'Eine Notiz mit {variables}. Leer verwendet die eingebaute Notiz.',
  'setting.openAfterCreate.name': 'Neue Notiz öffnen',
  'setting.openAfterCreate.desc': 'Öffnet eine Notiz direkt nach dem Erstellen. Eine vorhandene Notiz wird immer geöffnet.',
};

export default de;

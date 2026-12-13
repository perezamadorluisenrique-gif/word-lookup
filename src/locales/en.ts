// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.lookUp': 'Look up the selected word',
  'command.open': 'Open the dictionary',
  'command.createNote': 'Create a note for the word in the dictionary',
  'command.replaceSynonym': 'Replace the word with a synonym…',
  'command.previous': 'Go back to the previous word in the dictionary',
  'command.next': 'Go forward to the next word in the dictionary',
  'ribbon.lookUp': 'Look up a word',

  // Editor menu
  'menu.lookUp': 'Look up “{word}”',
  'menu.replace': 'Replace “{word}” with a synonym…',

  // Notices
  'notice.lookupFailed': 'The lookup failed.',
  'notice.noSynonyms': 'No synonyms found for “{word}”.',
  'notice.textChanged': 'The text changed while you were choosing. Select the word again.',
  'notice.lookFirst': 'Look up a word first, then create its note.',
  'notice.exists': '“{name}” already exists. Opened it instead.',
  'notice.templateMissing': 'Template “{path}” was not found. Used the built-in note.',
  'notice.playFailed': 'Could not play the recording.',
  'notice.error': 'Word Lookup: {message}',

  // Synonym picker
  'modal.placeholder': 'Replace “{word}” with…',
  'modal.empty': 'No matching synonym.',

  // Dictionary view
  'view.title': 'Dictionary',
  'view.back': 'Back',
  'view.forward': 'Forward',
  'view.placeholder': 'Look up a word',
  'view.inputLabel': 'Word to look up',
  'view.typeWord': 'Type a word to look up.',
  'view.loading': 'Looking up “{word}”…',
  'view.hint': 'Type a word and press Enter, or select one in a note and use “{command}”.',
  'view.play': 'Play the pronunciation',
  'view.showMore': 'Show {count} more',
  'view.synonyms': 'Synonyms',
  'view.antonyms': 'Antonyms',
  'view.createNote': 'Create note',

  // Lookup errors
  'error.empty': 'Type a word to look up.',
  'error.timeout': 'The dictionary service did not answer in time.',
  'error.unreachable': 'Could not reach the dictionary. Check your connection.',
  'error.service': 'The dictionary service answered with an error ({status}).',
  'error.rateLimited': 'Wiktionary is limiting requests right now. Try again in a minute.',
  'error.wiktionary': 'Wiktionary answered with an error ({status}).',
  'error.notFound': 'No {language} entry for “{word}”.{hint}',
  'error.hint': ' Wiktionary has it in: {list}.',

  // Settings
  'setting.heading.lookup': 'Lookup',
  'setting.heading.notes': 'New notes',
  'setting.language.name': 'Language of the word',
  'setting.language.desc': 'English words come from the Free Dictionary API, with Wiktionary as a fallback. Every other language comes from Wiktionary, with definitions in English.',
  'setting.relatedWords.name': 'Find extra synonyms and antonyms',
  'setting.relatedWords.desc': 'When a dictionary entry lists few, ask Datamuse for more. English only. Turn off to send only the word you look up to the dictionary services.',
  'setting.folder.name': 'New note folder',
  'setting.folder.desc': 'Notes made from a lookup are created here. Empty for the vault root.',
  'setting.templateFile.name': 'Template file',
  'setting.templateFile.desc': 'A note with {variables}. Empty uses the built-in note.',
  'setting.openAfterCreate.name': 'Open the new note',
  'setting.openAfterCreate.desc': 'Open a note right after creating it. An existing note is always opened.',
} as const;

export default en;

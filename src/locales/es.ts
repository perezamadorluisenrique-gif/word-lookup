import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.lookUp': 'Buscar la palabra seleccionada',
  'command.open': 'Abrir el diccionario',
  'command.createNote': 'Crear una nota para la palabra del diccionario',
  'command.replaceSynonym': 'Reemplazar la palabra por un sinónimo…',
  'command.previous': 'Volver a la palabra anterior del diccionario',
  'command.next': 'Ir a la palabra siguiente del diccionario',
  'ribbon.lookUp': 'Buscar una palabra',

  'menu.lookUp': 'Buscar «{word}»',
  'menu.replace': 'Reemplazar «{word}» por un sinónimo…',

  'notice.lookupFailed': 'La búsqueda falló.',
  'notice.noSynonyms': 'No se encontraron sinónimos de «{word}».',
  'notice.textChanged': 'El texto cambió mientras elegías. Vuelve a seleccionar la palabra.',
  'notice.lookFirst': 'Busca primero una palabra y después crea su nota.',
  'notice.exists': '«{name}» ya existe. Se abrió esa nota.',
  'notice.templateMissing': 'No se encontró la plantilla «{path}». Se usó la nota integrada.',
  'notice.playFailed': 'No se pudo reproducir la grabación.',
  'notice.error': 'Word Lookup: {message}',

  'modal.placeholder': 'Reemplazar «{word}» por…',
  'modal.empty': 'Ningún sinónimo coincide.',

  'view.title': 'Diccionario',
  'view.back': 'Atrás',
  'view.forward': 'Adelante',
  'view.placeholder': 'Busca una palabra',
  'view.inputLabel': 'Palabra que buscar',
  'view.typeWord': 'Escribe una palabra para buscarla.',
  'view.loading': 'Buscando «{word}»…',
  'view.hint': 'Escribe una palabra y pulsa Intro, o selecciona una en una nota y usa «{command}».',
  'view.play': 'Reproducir la pronunciación',
  'view.showMore': 'Mostrar {count} más',
  'view.synonyms': 'Sinónimos',
  'view.antonyms': 'Antónimos',
  'view.createNote': 'Crear nota',

  'error.empty': 'Escribe una palabra para buscarla.',
  'error.timeout': 'El servicio de diccionario no respondió a tiempo.',
  'error.unreachable': 'No se pudo conectar con el diccionario. Revisa tu conexión.',
  'error.service': 'El servicio de diccionario respondió con un error ({status}).',
  'error.rateLimited': 'Wiktionary está limitando las solicitudes ahora. Inténtalo de nuevo en un minuto.',
  'error.wiktionary': 'Wiktionary respondió con un error ({status}).',
  'error.notFound': 'No hay entrada en {language} para «{word}».{hint}',
  'error.hint': ' Wiktionary la tiene en: {list}.',

  'setting.heading.lookup': 'Búsqueda',
  'setting.heading.notes': 'Notas nuevas',
  'setting.language.name': 'Idioma de la palabra',
  'setting.language.desc': 'Las palabras en inglés vienen de la Free Dictionary API, con Wiktionary como respaldo. Los demás idiomas vienen de Wiktionary, con las definiciones en inglés.',
  'setting.relatedWords.name': 'Buscar más sinónimos y antónimos',
  'setting.relatedWords.desc': 'Cuando una entrada del diccionario enumera pocos, se piden más a Datamuse. Solo inglés. Desactívalo para enviar a los servicios de diccionario solo la palabra que buscas.',
  'setting.folder.name': 'Carpeta de las notas nuevas',
  'setting.folder.desc': 'Las notas creadas desde una búsqueda se crean aquí. Vacío para la raíz de la bóveda.',
  'setting.templateFile.name': 'Archivo de plantilla',
  'setting.templateFile.desc': 'Una nota con {variables}. Vacío usa la nota integrada.',
  'setting.openAfterCreate.name': 'Abrir la nota nueva',
  'setting.openAfterCreate.desc': 'Abre una nota justo después de crearla. Una nota existente siempre se abre.',
};

export default es;

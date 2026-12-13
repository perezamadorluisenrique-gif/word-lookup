import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.lookUp': 'Найти выделенное слово',
  'command.open': 'Открыть словарь',
  'command.createNote': 'Создать заметку для слова из словаря',
  'command.replaceSynonym': 'Заменить слово синонимом…',
  'command.previous': 'Вернуться к предыдущему слову в словаре',
  'command.next': 'Перейти к следующему слову в словаре',
  'ribbon.lookUp': 'Найти слово',

  'menu.lookUp': 'Найти «{word}»',
  'menu.replace': 'Заменить «{word}» синонимом…',

  'notice.lookupFailed': 'Не удалось выполнить поиск.',
  'notice.noSynonyms': 'Синонимы для «{word}» не найдены.',
  'notice.textChanged': 'Текст изменился, пока вы выбирали. Выделите слово заново.',
  'notice.lookFirst': 'Сначала найдите слово, затем создайте для него заметку.',
  'notice.exists': '«{name}» уже существует. Вместо этого открыта она.',
  'notice.templateMissing': 'Шаблон «{path}» не найден. Использована встроенная заметка.',
  'notice.playFailed': 'Не удалось воспроизвести запись.',
  'notice.error': 'Word Lookup: {message}',

  'modal.placeholder': 'Заменить «{word}» на…',
  'modal.empty': 'Подходящих синонимов нет.',

  'view.title': 'Словарь',
  'view.back': 'Назад',
  'view.forward': 'Вперёд',
  'view.placeholder': 'Найти слово',
  'view.inputLabel': 'Слово для поиска',
  'view.typeWord': 'Введите слово для поиска.',
  'view.loading': 'Поиск «{word}»…',
  'view.hint': 'Введите слово и нажмите Enter либо выделите слово в заметке и используйте «{command}».',
  'view.play': 'Воспроизвести произношение',
  'view.showMore': 'Показать ещё {count}',
  'view.synonyms': 'Синонимы',
  'view.antonyms': 'Антонимы',
  'view.createNote': 'Создать заметку',

  'error.empty': 'Введите слово для поиска.',
  'error.timeout': 'Словарный сервис не ответил вовремя.',
  'error.unreachable': 'Не удалось связаться со словарём. Проверьте подключение.',
  'error.service': 'Словарный сервис вернул ошибку ({status}).',
  'error.rateLimited': 'Wiktionary сейчас ограничивает запросы. Повторите через минуту.',
  'error.wiktionary': 'Wiktionary вернул ошибку ({status}).',
  'error.notFound': 'Нет статьи для «{word}» ({language}).{hint}',
  'error.hint': ' В Wiktionary есть в: {list}.',

  'setting.heading.lookup': 'Поиск',
  'setting.heading.notes': 'Новые заметки',
  'setting.language.name': 'Язык слова',
  'setting.language.desc': 'Английские слова берутся из Free Dictionary API, запасной источник — Wiktionary. Все остальные языки берутся из Wiktionary, определения на английском.',
  'setting.relatedWords.name': 'Искать дополнительные синонимы и антонимы',
  'setting.relatedWords.desc': 'Если в статье словаря их мало, запрашивает больше у Datamuse. Только английский. Выключите, чтобы сервисам словаря отправлялось только искомое слово.',
  'setting.folder.name': 'Папка для новых заметок',
  'setting.folder.desc': 'Заметки, созданные из поиска, появляются здесь. Пусто — корень хранилища.',
  'setting.templateFile.name': 'Файл шаблона',
  'setting.templateFile.desc': 'Заметка с {variables}. Пусто — используется встроенная заметка.',
  'setting.openAfterCreate.name': 'Открывать новую заметку',
  'setting.openAfterCreate.desc': 'Открывать заметку сразу после создания. Уже существующая заметка открывается всегда.',
};

export default ru;

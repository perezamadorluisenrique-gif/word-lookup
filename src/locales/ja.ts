import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.lookUp': '選択した単語を調べる',
  'command.open': '辞書を開く',
  'command.createNote': '辞書の単語のノートを作成',
  'command.replaceSynonym': '単語を類義語に置き換える…',
  'command.previous': '辞書の前の単語に戻る',
  'command.next': '辞書の次の単語に進む',
  'ribbon.lookUp': '単語を調べる',

  'menu.lookUp': '「{word}」を調べる',
  'menu.replace': '「{word}」を類義語に置き換える…',

  'notice.lookupFailed': '検索に失敗しました。',
  'notice.noSynonyms': '「{word}」の類義語は見つかりませんでした。',
  'notice.textChanged': '選んでいる間にテキストが変更されました。もう一度単語を選択してください。',
  'notice.lookFirst': '先に単語を調べてから、そのノートを作成してください。',
  'notice.exists': '「{name}」はすでにあります。代わりにそれを開きました。',
  'notice.templateMissing': 'テンプレート「{path}」が見つかりません。組み込みのノートを使用しました。',
  'notice.playFailed': '録音を再生できませんでした。',
  'notice.error': 'Word Lookup: {message}',

  'modal.placeholder': '「{word}」を置き換える語…',
  'modal.empty': '一致する類義語はありません。',

  'view.title': '辞書',
  'view.back': '戻る',
  'view.forward': '進む',
  'view.placeholder': '単語を調べる',
  'view.inputLabel': '調べる単語',
  'view.typeWord': '調べる単語を入力してください。',
  'view.loading': '「{word}」を検索中…',
  'view.hint': '単語を入力して Enter を押すか、ノートで単語を選択して「{command}」を使ってください。',
  'view.play': '発音を再生',
  'view.showMore': 'さらに {count} 件を表示',
  'view.synonyms': '類義語',
  'view.antonyms': '対義語',
  'view.createNote': 'ノートを作成',

  'error.empty': '調べる単語を入力してください。',
  'error.timeout': '辞書サービスが時間内に応答しませんでした。',
  'error.unreachable': '辞書に接続できませんでした。接続を確認してください。',
  'error.service': '辞書サービスがエラーを返しました（{status}）。',
  'error.rateLimited': 'Wiktionary は現在リクエストを制限しています。1 分後にもう一度お試しください。',
  'error.wiktionary': 'Wiktionary がエラーを返しました（{status}）。',
  'error.notFound': '「{word}」の{language}の項目はありません。{hint}',
  'error.hint': ' Wiktionary には次の言語であります：{list}。',

  'setting.heading.lookup': '検索',
  'setting.heading.notes': '新規ノート',
  'setting.language.name': '単語の言語',
  'setting.language.desc': '英単語は Free Dictionary API から取得し、Wiktionary を予備として使います。ほかの言語は Wiktionary から取得し、定義は英語です。',
  'setting.relatedWords.name': '類義語と対義語を追加で探す',
  'setting.relatedWords.desc': '辞書の項目に載っている数が少ないとき、Datamuse にさらに問い合わせます。英語のみ。オフにすると、調べた単語だけが辞書サービスに送られます。',
  'setting.folder.name': '新規ノートのフォルダー',
  'setting.folder.desc': '検索から作られたノートはここに作成されます。空欄ならボルトのルートです。',
  'setting.templateFile.name': 'テンプレートファイル',
  'setting.templateFile.desc': '{variables} を含むノート。空欄なら組み込みのノートを使います。',
  'setting.openAfterCreate.name': '新しいノートを開く',
  'setting.openAfterCreate.desc': 'ノートを作成した直後に開きます。既存のノートは常に開きます。',
};

export default ja;

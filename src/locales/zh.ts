import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.lookUp': '查询所选单词',
  'command.open': '打开词典',
  'command.createNote': '为词典中的单词创建笔记',
  'command.replaceSynonym': '用同义词替换该单词…',
  'command.previous': '返回词典中的上一个单词',
  'command.next': '前进到词典中的下一个单词',
  'ribbon.lookUp': '查询单词',

  'menu.lookUp': '查询“{word}”',
  'menu.replace': '用同义词替换“{word}”…',

  'notice.lookupFailed': '查询失败。',
  'notice.noSynonyms': '未找到“{word}”的同义词。',
  'notice.textChanged': '你选择期间文本已更改。请重新选择该单词。',
  'notice.lookFirst': '请先查询一个单词，再创建它的笔记。',
  'notice.exists': '“{name}”已存在，已改为打开它。',
  'notice.templateMissing': '找不到模板“{path}”，已使用内置笔记。',
  'notice.playFailed': '无法播放录音。',
  'notice.error': 'Word Lookup：{message}',

  'modal.placeholder': '将“{word}”替换为…',
  'modal.empty': '没有匹配的同义词。',

  'view.title': '词典',
  'view.back': '后退',
  'view.forward': '前进',
  'view.placeholder': '查询单词',
  'view.inputLabel': '要查询的单词',
  'view.typeWord': '请输入要查询的单词。',
  'view.loading': '正在查询“{word}”…',
  'view.hint': '输入单词并按回车，或在笔记中选中一个单词并使用“{command}”。',
  'view.play': '播放发音',
  'view.showMore': '再显示 {count} 条',
  'view.synonyms': '同义词',
  'view.antonyms': '反义词',
  'view.createNote': '创建笔记',

  'error.empty': '请输入要查询的单词。',
  'error.timeout': '词典服务未在规定时间内响应。',
  'error.unreachable': '无法连接词典。请检查你的网络连接。',
  'error.service': '词典服务返回了错误（{status}）。',
  'error.rateLimited': 'Wiktionary 目前在限制请求。请一分钟后重试。',
  'error.wiktionary': 'Wiktionary 返回了错误（{status}）。',
  'error.notFound': '没有“{word}”的{language}词条。{hint}',
  'error.hint': ' Wiktionary 收录了以下语言：{list}。',

  'setting.heading.lookup': '查询',
  'setting.heading.notes': '新笔记',
  'setting.language.name': '单词的语言',
  'setting.language.desc': '英语单词来自 Free Dictionary API，Wiktionary 作为备用。其他语言均来自 Wiktionary，释义为英文。',
  'setting.relatedWords.name': '查找更多同义词和反义词',
  'setting.relatedWords.desc': '当词典条目列出的较少时，向 Datamuse 请求更多。仅限英语。关闭后，只会把你查询的单词发送给词典服务。',
  'setting.folder.name': '新笔记文件夹',
  'setting.folder.desc': '由查询生成的笔记会创建在这里。留空则放在库根目录。',
  'setting.templateFile.name': '模板文件',
  'setting.templateFile.desc': '包含 {variables} 的笔记。留空则使用内置笔记。',
  'setting.openAfterCreate.name': '打开新笔记',
  'setting.openAfterCreate.desc': '创建笔记后立即打开。已存在的笔记总是会被打开。',
};

export default zh;

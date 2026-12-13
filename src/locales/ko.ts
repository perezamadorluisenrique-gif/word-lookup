import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.lookUp': '선택한 단어 찾아보기',
  'command.open': '사전 열기',
  'command.createNote': '사전에 있는 단어의 노트 만들기',
  'command.replaceSynonym': '단어를 동의어로 바꾸기…',
  'command.previous': '사전의 이전 단어로 돌아가기',
  'command.next': '사전의 다음 단어로 이동하기',
  'ribbon.lookUp': '단어 찾아보기',

  'menu.lookUp': '“{word}” 찾아보기',
  'menu.replace': '“{word}”을(를) 동의어로 바꾸기…',

  'notice.lookupFailed': '찾아보기에 실패했습니다.',
  'notice.noSynonyms': '“{word}”의 동의어를 찾지 못했습니다.',
  'notice.textChanged': '선택하는 동안 텍스트가 바뀌었습니다. 단어를 다시 선택하세요.',
  'notice.lookFirst': '먼저 단어를 찾아본 다음 노트를 만드세요.',
  'notice.exists': '“{name}”이(가) 이미 있어 대신 그 노트를 열었습니다.',
  'notice.templateMissing': '템플릿 “{path}”을(를) 찾을 수 없어 기본 노트를 사용했습니다.',
  'notice.playFailed': '녹음을 재생할 수 없습니다.',
  'notice.error': 'Word Lookup: {message}',

  'modal.placeholder': '“{word}”을(를) 바꿀 단어…',
  'modal.empty': '일치하는 동의어가 없습니다.',

  'view.title': '사전',
  'view.back': '뒤로',
  'view.forward': '앞으로',
  'view.placeholder': '단어 찾아보기',
  'view.inputLabel': '찾아볼 단어',
  'view.typeWord': '찾아볼 단어를 입력하세요.',
  'view.loading': '“{word}” 찾는 중…',
  'view.hint': '단어를 입력하고 Enter를 누르거나, 노트에서 단어를 선택하고 “{command}”을(를) 사용하세요.',
  'view.play': '발음 재생',
  'view.showMore': '{count}개 더 보기',
  'view.synonyms': '동의어',
  'view.antonyms': '반의어',
  'view.createNote': '노트 만들기',

  'error.empty': '찾아볼 단어를 입력하세요.',
  'error.timeout': '사전 서비스가 제시간에 응답하지 않았습니다.',
  'error.unreachable': '사전에 연결할 수 없습니다. 연결 상태를 확인하세요.',
  'error.service': '사전 서비스가 오류({status})로 응답했습니다.',
  'error.rateLimited': 'Wiktionary가 지금 요청을 제한하고 있습니다. 1분 후에 다시 시도하세요.',
  'error.wiktionary': 'Wiktionary가 오류({status})로 응답했습니다.',
  'error.notFound': '“{word}”의 {language} 항목이 없습니다.{hint}',
  'error.hint': ' Wiktionary에는 다음 언어로 있습니다: {list}.',

  'setting.heading.lookup': '찾아보기',
  'setting.heading.notes': '새 노트',
  'setting.language.name': '단어의 언어',
  'setting.language.desc': '영어 단어는 Free Dictionary API에서 가져오며 Wiktionary를 대체 수단으로 씁니다. 다른 언어는 모두 Wiktionary에서 가져오고 정의는 영어로 표시됩니다.',
  'setting.relatedWords.name': '동의어와 반의어 더 찾기',
  'setting.relatedWords.desc': '사전 항목에 나열된 수가 적으면 Datamuse에 더 요청합니다. 영어만 해당됩니다. 끄면 찾아본 단어만 사전 서비스로 전송됩니다.',
  'setting.folder.name': '새 노트 폴더',
  'setting.folder.desc': '찾아보기로 만든 노트가 여기에 생성됩니다. 비워 두면 보관함 루트입니다.',
  'setting.templateFile.name': '템플릿 파일',
  'setting.templateFile.desc': '{variables}이(가) 들어 있는 노트입니다. 비워 두면 기본 노트를 사용합니다.',
  'setting.openAfterCreate.name': '새 노트 열기',
  'setting.openAfterCreate.desc': '노트를 만든 직후에 엽니다. 이미 있는 노트는 항상 엽니다.',
};

export default ko;

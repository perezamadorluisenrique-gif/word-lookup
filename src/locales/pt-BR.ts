import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.lookUp': 'Consultar a palavra selecionada',
  'command.open': 'Abrir o dicionário',
  'command.createNote': 'Criar uma nota para a palavra do dicionário',
  'command.replaceSynonym': 'Substituir a palavra por um sinônimo…',
  'command.previous': 'Voltar à palavra anterior do dicionário',
  'command.next': 'Avançar para a próxima palavra do dicionário',
  'ribbon.lookUp': 'Consultar uma palavra',

  'menu.lookUp': 'Consultar “{word}”',
  'menu.replace': 'Substituir “{word}” por um sinônimo…',

  'notice.lookupFailed': 'A consulta falhou.',
  'notice.noSynonyms': 'Nenhum sinônimo encontrado para “{word}”.',
  'notice.textChanged': 'O texto mudou enquanto você escolhia. Selecione a palavra novamente.',
  'notice.lookFirst': 'Consulte uma palavra primeiro e depois crie a nota dela.',
  'notice.exists': '“{name}” já existe. Abri essa nota no lugar.',
  'notice.templateMissing': 'O modelo “{path}” não foi encontrado. Usei a nota integrada.',
  'notice.playFailed': 'Não foi possível reproduzir a gravação.',
  'notice.error': 'Word Lookup: {message}',

  'modal.placeholder': 'Substituir “{word}” por…',
  'modal.empty': 'Nenhum sinônimo correspondente.',

  'view.title': 'Dicionário',
  'view.back': 'Voltar',
  'view.forward': 'Avançar',
  'view.placeholder': 'Consulte uma palavra',
  'view.inputLabel': 'Palavra a consultar',
  'view.typeWord': 'Digite uma palavra para consultar.',
  'view.loading': 'Consultando “{word}”…',
  'view.hint': 'Digite uma palavra e pressione Enter, ou selecione uma em uma nota e use “{command}”.',
  'view.play': 'Reproduzir a pronúncia',
  'view.showMore': 'Mostrar mais {count}',
  'view.synonyms': 'Sinônimos',
  'view.antonyms': 'Antônimos',
  'view.createNote': 'Criar nota',

  'error.empty': 'Digite uma palavra para consultar.',
  'error.timeout': 'O serviço de dicionário não respondeu a tempo.',
  'error.unreachable': 'Não foi possível acessar o dicionário. Verifique sua conexão.',
  'error.service': 'O serviço de dicionário respondeu com um erro ({status}).',
  'error.rateLimited': 'O Wiktionary está limitando as solicitações no momento. Tente novamente em um minuto.',
  'error.wiktionary': 'O Wiktionary respondeu com um erro ({status}).',
  'error.notFound': 'Nenhuma entrada em {language} para “{word}”.{hint}',
  'error.hint': ' O Wiktionary a tem em: {list}.',

  'setting.heading.lookup': 'Consulta',
  'setting.heading.notes': 'Novas notas',
  'setting.language.name': 'Idioma da palavra',
  'setting.language.desc': 'As palavras em inglês vêm da Free Dictionary API, com o Wiktionary como alternativa. Todos os outros idiomas vêm do Wiktionary, com definições em inglês.',
  'setting.relatedWords.name': 'Buscar mais sinônimos e antônimos',
  'setting.relatedWords.desc': 'Quando uma entrada do dicionário lista poucos, pede mais ao Datamuse. Somente inglês. Desative para enviar aos serviços de dicionário apenas a palavra consultada.',
  'setting.folder.name': 'Pasta das novas notas',
  'setting.folder.desc': 'As notas criadas a partir de uma consulta ficam aqui. Vazio para a raiz do cofre.',
  'setting.templateFile.name': 'Arquivo de modelo',
  'setting.templateFile.desc': 'Uma nota com {variables}. Vazio usa a nota integrada.',
  'setting.openAfterCreate.name': 'Abrir a nova nota',
  'setting.openAfterCreate.desc': 'Abre uma nota logo após criá-la. Uma nota existente é sempre aberta.',
};

export default ptBR;

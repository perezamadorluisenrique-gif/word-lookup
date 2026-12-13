import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.lookUp': 'Rechercher le mot sélectionné',
  'command.open': 'Ouvrir le dictionnaire',
  'command.createNote': 'Créer une note pour le mot du dictionnaire',
  'command.replaceSynonym': 'Remplacer le mot par un synonyme…',
  'command.previous': 'Revenir au mot précédent du dictionnaire',
  'command.next': 'Passer au mot suivant du dictionnaire',
  'ribbon.lookUp': 'Rechercher un mot',

  'menu.lookUp': 'Rechercher « {word} »',
  'menu.replace': 'Remplacer « {word} » par un synonyme…',

  'notice.lookupFailed': 'La recherche a échoué.',
  'notice.noSynonyms': 'Aucun synonyme trouvé pour « {word} ».',
  'notice.textChanged': 'Le texte a changé pendant votre choix. Sélectionnez à nouveau le mot.',
  'notice.lookFirst': 'Recherchez d’abord un mot, puis créez sa note.',
  'notice.exists': '« {name} » existe déjà. Elle a été ouverte à la place.',
  'notice.templateMissing': 'Le modèle « {path} » est introuvable. La note intégrée a été utilisée.',
  'notice.playFailed': 'Impossible de lire l’enregistrement.',
  'notice.error': 'Word Lookup : {message}',

  'modal.placeholder': 'Remplacer « {word} » par…',
  'modal.empty': 'Aucun synonyme correspondant.',

  'view.title': 'Dictionnaire',
  'view.back': 'Précédent',
  'view.forward': 'Suivant',
  'view.placeholder': 'Rechercher un mot',
  'view.inputLabel': 'Mot à rechercher',
  'view.typeWord': 'Saisissez un mot à rechercher.',
  'view.loading': 'Recherche de « {word} »…',
  'view.hint': 'Saisissez un mot et appuyez sur Entrée, ou sélectionnez-en un dans une note et utilisez « {command} ».',
  'view.play': 'Écouter la prononciation',
  'view.showMore': 'Afficher {count} de plus',
  'view.synonyms': 'Synonymes',
  'view.antonyms': 'Antonymes',
  'view.createNote': 'Créer une note',

  'error.empty': 'Saisissez un mot à rechercher.',
  'error.timeout': 'Le service de dictionnaire n’a pas répondu à temps.',
  'error.unreachable': 'Impossible de joindre le dictionnaire. Vérifiez votre connexion.',
  'error.service': 'Le service de dictionnaire a répondu par une erreur ({status}).',
  'error.rateLimited': 'Wiktionary limite actuellement les requêtes. Réessayez dans une minute.',
  'error.wiktionary': 'Wiktionary a répondu par une erreur ({status}).',
  'error.notFound': 'Aucune entrée en {language} pour « {word} ».{hint}',
  'error.hint': ' Wiktionary le propose en : {list}.',

  'setting.heading.lookup': 'Recherche',
  'setting.heading.notes': 'Nouvelles notes',
  'setting.language.name': 'Langue du mot',
  'setting.language.desc': 'Les mots anglais viennent de la Free Dictionary API, avec Wiktionary en secours. Toutes les autres langues viennent de Wiktionary, avec des définitions en anglais.',
  'setting.relatedWords.name': 'Chercher des synonymes et antonymes supplémentaires',
  'setting.relatedWords.desc': 'Quand une entrée en liste peu, Datamuse est interrogé pour en obtenir d’autres. Anglais uniquement. Désactivez pour n’envoyer aux services de dictionnaire que le mot recherché.',
  'setting.folder.name': 'Dossier des nouvelles notes',
  'setting.folder.desc': 'Les notes créées depuis une recherche sont placées ici. Vide pour la racine du coffre.',
  'setting.templateFile.name': 'Fichier de modèle',
  'setting.templateFile.desc': 'Une note avec {variables}. Vide pour utiliser la note intégrée.',
  'setting.openAfterCreate.name': 'Ouvrir la nouvelle note',
  'setting.openAfterCreate.desc': 'Ouvre une note juste après sa création. Une note existante est toujours ouverte.',
};

export default fr;

import {
  PERSONAL_ARCHIVES_SECTIONS,
  validateDirectory,
  validatePersonalFile,
  validateSelectedPersonalFileIntegrity
} from './personal-archives-validator.js';

export const PERSONAL_ARCHIVES_LOADING_STATE = Object.freeze({
  idle: 'idle',
  loading: 'loading',
  empty: 'empty',
  ready: 'ready',
  error: 'error'
});

export const PERSONAL_ARCHIVES_SECTION_LABELS = Object.freeze({
  'personal-dossier': 'Personal Dossier',
  'personal-history': 'Personal History',
  competencies: 'Competencies',
  augmentations: 'Augmentations',
  equipment: 'Equipment',
  connections: 'Connections',
  'personal-notes': 'Personal Notes',
  photographs: 'Photographs'
});

export function getSectionContentStatus(record, sectionId) {
  if (sectionId === 'personal-dossier') return 'available';
  const content = record?.sectionContent?.[sectionId];
  if (!content) return 'missing';
  if (content.status) return content.status;
  if (sectionId !== 'personal-history') return 'missing';

  const statuses = ['narrative', 'events']
    .map((key) => content[key]?.status)
    .filter(Boolean);
  if (statuses.length === 0) return 'missing';
  if (statuses.includes('incomplete')) return 'incomplete';
  if (statuses.includes('available')) {
    return statuses.every((status) => status === 'available') ? 'available' : 'incomplete';
  }
  for (const status of ['withheld', 'unknown', 'none', 'not-applicable']) {
    if (statuses.includes(status)) return status;
  }
  return 'missing';
}

export function getPublishedCharacters(directory) {
  if (!directory || !Array.isArray(directory.characters)) return [];
  return directory.characters
    .filter((character) => character?.published === true)
    .slice()
    .sort((left, right) => {
      const orderDifference = (left.displayOrder || 0) - (right.displayOrder || 0);
      if (orderDifference !== 0) return orderDifference;
      return String(left.id || '').localeCompare(String(right.id || ''));
    });
}

export class PersonalArchivesController {
  constructor(options = {}) {
    this.location = 'directory';
    this.loadingState = PERSONAL_ARCHIVES_LOADING_STATE.idle;
    this.fileLoadingState = PERSONAL_ARCHIVES_LOADING_STATE.idle;
    this.directory = null;
    this.error = null;
    this.fileError = null;
    this.selectedCharacterId = null;
    this.selectedSectionId = null;
    this.personalFile = null;
    this.navigationHistory = [];
    this.requestId = 0;
    this.activeRequestController = null;
    this.fetchDirectory = options.fetchDirectory || this.fetchDirectoryDefault;
    this.fetchPersonalFile = options.fetchPersonalFile || this.fetchPersonalFileDefault;
  }

  async fetchDirectoryDefault(signal) {
    const response = await fetch('./data/characters.json', {
      headers: { Accept: 'application/json' },
      signal
    });
    if (!response.ok) throw new Error(`Directory unavailable (${response.status}).`);
    return response.json();
  }

  async fetchPersonalFileDefault(path, signal) {
    const response = await fetch(`./${path}`, {
      headers: { Accept: 'application/json' },
      signal
    });
    if (!response.ok) throw new Error(`Personal File unavailable (${response.status}).`);
    return response.json();
  }

  abortPendingRequest() {
    if (this.activeRequestController) {
      this.activeRequestController.abort();
      this.activeRequestController = null;
    }
  }

  reset() {
    this.invalidate();
    this.location = 'directory';
    this.loadingState = PERSONAL_ARCHIVES_LOADING_STATE.idle;
    this.fileLoadingState = PERSONAL_ARCHIVES_LOADING_STATE.idle;
    this.directory = null;
    this.error = null;
    this.fileError = null;
    this.selectedCharacterId = null;
    this.selectedSectionId = null;
    this.personalFile = null;
    this.navigationHistory = [];
  }

  async open(onStateChange = () => {}) {
    this.abortPendingRequest();
    const requestId = ++this.requestId;
    const abortController = new AbortController();
    this.activeRequestController = abortController;
    this.location = 'directory';
    this.loadingState = PERSONAL_ARCHIVES_LOADING_STATE.loading;
    this.fileLoadingState = PERSONAL_ARCHIVES_LOADING_STATE.idle;
    this.directory = null;
    this.error = null;
    this.fileError = null;
    this.selectedCharacterId = null;
    this.selectedSectionId = null;
    this.personalFile = null;
    this.navigationHistory = [];
    onStateChange(this.getState());

    try {
      const payload = await this.fetchDirectory(abortController.signal);
      if (requestId !== this.requestId) return;

      const result = validateDirectory(payload);
      if (!result.valid) {
        const diagnostic = result.errors[0];
        this.loadingState = PERSONAL_ARCHIVES_LOADING_STATE.error;
        this.error = {
          title: 'INVALID DIRECTORY',
          message: 'Personal Archives could not validate the character directory.',
          diagnostic
        };
        onStateChange(this.getState());
        return;
      }

      this.directory = payload;
      const publishedCharacters = getPublishedCharacters(payload);
      this.loadingState = publishedCharacters.length === 0
        ? PERSONAL_ARCHIVES_LOADING_STATE.empty
        : PERSONAL_ARCHIVES_LOADING_STATE.ready;
      this.error = null;
      onStateChange(this.getState());
    } catch (error) {
      if (requestId !== this.requestId) return;
      this.loadingState = PERSONAL_ARCHIVES_LOADING_STATE.error;
      this.directory = null;
      this.error = {
        title: 'DIRECTORY UNAVAILABLE',
        message: 'Personal Archives could not load the character directory.',
        diagnostic: null,
        detail: error instanceof Error ? error.message : 'Request failed.'
      };
      onStateChange(this.getState());
    } finally {
      if (this.activeRequestController === abortController) this.activeRequestController = null;
    }
  }

  invalidate() {
    ++this.requestId;
    this.abortPendingRequest();
  }

  async selectCharacter(characterId, context = {}, onStateChange = () => {}) {
    if (typeof context === 'function') {
      onStateChange = context;
      context = {};
    }
    const entry = getPublishedCharacters(this.directory).find((character) => character.id === characterId);
    if (this.location !== 'directory' || !entry) return false;

    this.abortPendingRequest();
    const requestId = ++this.requestId;
    const abortController = new AbortController();
    this.activeRequestController = abortController;
    this.location = 'personal-file';
    this.selectedCharacterId = characterId;
    this.selectedSectionId = 'personal-dossier';
    this.personalFile = null;
    this.fileError = null;
    this.fileLoadingState = PERSONAL_ARCHIVES_LOADING_STATE.loading;
    const directoryContext = {
      location: 'directory',
      scrollTop: Number.isFinite(context.scrollTop) ? Math.max(0, context.scrollTop) : 0,
      focusCharacterId: context.focusCharacterId || characterId
    };
    this.navigationHistory = [
      directoryContext,
      { location: 'personal-file', characterId }
    ];
    onStateChange(this.getState());

    try {
      const record = await this.fetchPersonalFile(entry.personalFile, abortController.signal);
      if (requestId !== this.requestId) return false;

      const validation = validatePersonalFile(record);
      const integrity = validation.valid
        ? validateSelectedPersonalFileIntegrity(this.directory, characterId, record)
        : null;
      if (!validation.valid || !integrity.valid) {
        const diagnostic = validation.errors[0] || integrity.errors[0];
        this.fileLoadingState = PERSONAL_ARCHIVES_LOADING_STATE.error;
        this.fileError = {
          title: 'INVALID PERSONAL FILE',
          message: 'The selected Personal File could not be validated.',
          diagnostic
        };
        onStateChange(this.getState());
        return false;
      }

      this.personalFile = record;
      this.fileLoadingState = PERSONAL_ARCHIVES_LOADING_STATE.ready;
      onStateChange(this.getState());
      return true;
    } catch (error) {
      if (requestId !== this.requestId) return false;
      this.fileLoadingState = PERSONAL_ARCHIVES_LOADING_STATE.error;
      this.fileError = error instanceof SyntaxError
        ? {
            title: 'INVALID PERSONAL FILE',
            message: 'The selected Personal File contains invalid JSON.',
            diagnostic: null
          }
        : {
            title: 'PERSONAL FILE UNAVAILABLE',
            message: 'The selected Personal File could not be retrieved.',
            diagnostic: null,
            detail: error instanceof Error ? error.message : 'Request failed.'
          };
      onStateChange(this.getState());
      return false;
    } finally {
      if (this.activeRequestController === abortController) this.activeRequestController = null;
    }
  }

  selectSection(sectionId, onStateChange = () => {}) {
    if (this.location !== 'personal-file' || this.fileLoadingState !== PERSONAL_ARCHIVES_LOADING_STATE.ready) return false;
    if (!PERSONAL_ARCHIVES_SECTIONS.includes(sectionId) || this.personalFile?.sections?.[sectionId]?.enabled !== true) return false;
    this.selectedSectionId = sectionId;
    onStateChange(this.getState());
    return true;
  }

  returnToDirectory(onStateChange = () => {}) {
    if (this.location !== 'personal-file') return false;
    const directoryContext = this.navigationHistory.find((entry) => entry.location === 'directory');
    this.invalidate();
    this.location = 'directory';
    this.fileLoadingState = PERSONAL_ARCHIVES_LOADING_STATE.idle;
    this.selectedCharacterId = null;
    this.selectedSectionId = null;
    this.personalFile = null;
    this.fileError = null;
    this.navigationHistory = directoryContext ? [directoryContext] : [];
    onStateChange(this.getState());
    return true;
  }

  getState() {
    const loadingState = this.location === 'directory' ? this.loadingState : this.fileLoadingState;
    const directoryContext = [...this.navigationHistory].reverse().find((entry) => entry.location === 'directory');
    return {
      destination: 'personal-archives',
      archiveLocation: this.location,
      navigationHistory: this.navigationHistory.map((entry) => ({ ...entry })),
      selectedCharacterId: this.selectedCharacterId,
      selectedSectionId: this.selectedSectionId,
      loadingState,
      directoryLoadingState: this.loadingState,
      directory: this.directory,
      error: this.error,
      fileLoadingState: this.fileLoadingState,
      fileError: this.fileError,
      personalFile: this.personalFile,
      directoryScrollTop: directoryContext?.scrollTop || 0,
      directoryFocusCharacterId: directoryContext?.focusCharacterId || null
    };
  }
}

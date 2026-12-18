import {
  PersonalArchivesController,
  PERSONAL_ARCHIVES_LOADING_STATE,
  PERSONAL_ARCHIVES_SECTION_LABELS,
  getPublishedCharacters,
  getSectionContentStatus
} from './personal-archives.js';
import { PERSONAL_ARCHIVES_SECTIONS } from './personal-archives-validator.js';
import { SystemActivityController, SYSTEM_ACTIVITY_MESSAGES } from './system-activity-controller.js';
import { DigitalReconstructionEngine } from './digital-reconstruction.js';
import { getPresentationTiming, selectPresentationProfile } from './presentation-timing.js';
import { createPersonalDossier } from './personal-dossier-renderer.js';
import { createPersonalHistory } from './personal-history-renderer.js';
import { DatapadMediaViewer } from './datapad-media-viewer.js';

const SECTION_STATUS_LABELS = Object.freeze({
  available: 'SECTION DATA PRESENT',
  incomplete: 'INCOMPLETE INFORMATION',
  missing: 'NO RECORDS FOUND',
  unknown: 'UNKNOWN',
  withheld: 'WITHHELD',
  none: 'NONE',
  'not-applicable': 'NOT APPLICABLE'
});

export function transitionDatapadState(state, destination = 'home', action = 'activate') {
  if (action === 'close' || action === 'reset') return { state: 'standby', destination: 'home' };
  if (action === 'navigate') {
    if (destination === 'personal-archives') return { state: 'active', destination: 'personal-archives' };
    return { state: 'active', destination: destination === 'info' ? 'info' : 'home' };
  }

  if (state !== 'active') return { state: 'active', destination: 'home' };
  return { state: 'active', destination: 'home' };
}

export class DatapadApp {
  constructor() {
    this.state = 'standby';
    this.destination = 'home';
    this.elements = new Set();
    this.personalArchives = new PersonalArchivesController();
    this.reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.systemActivity = new SystemActivityController({
      reducedMotion: this.reducedMotionMedia.matches
    });
    this.reconstruction = new DigitalReconstructionEngine({
      reducedMotion: this.reducedMotionMedia.matches
    });
    this.deviceOwner = Object.freeze({ id: 'vespor', displayName: 'Vespor' });
    this.presentationReady = false;
    this.archivesDataReady = null;
    this.sectionNavigationFocus = null;
    this.mediaViewer = new DatapadMediaViewer();
    this.mediaViewerState = null;
    this.handleMediaOpen = (event) => this.openMediaViewer(event.detail);
    document.addEventListener('datapad-media-open', this.handleMediaOpen);
    this.portraitStatusObserver = typeof ResizeObserver === 'function'
      ? new ResizeObserver(() => this.syncPortraitStatusGeometry())
      : null;
    this.portraitStatusObservedHeader = null;
    this.trackSectionNavigationFocus = (event) => {
      if (event.target === document.body) return;
      if (!this.applicationHost?.contains(event.target)) {
        this.sectionNavigationFocus = null;
        return;
      }
      const control = event.target instanceof HTMLElement
        ? event.target.closest('[data-section-control]')
        : null;
      this.sectionNavigationFocus = control
        ? {
            sectionId: control.dataset.sectionId || control.value,
            controlKind: control.dataset.sectionControl
          }
        : null;
    };
    document.addEventListener('focusin', this.trackSectionNavigationFocus);
  }

  createElement() {
    const element = document.createElement('section');
    element.className = 'datapad-app';
    element.setAttribute('aria-label', 'Personal datapad application');
    this.applicationElement = element;

    this.applicationHost = document.createElement('div');
    this.applicationHost.className = 'datapad-app__host';

    this.activityElement = document.createElement('p');
    this.activityElement.className = 'datapad-system-status';
    this.activityElement.setAttribute('aria-live', 'polite');
    this.activityElement.setAttribute('aria-atomic', 'true');

    const indicator = document.createElement('span');
    indicator.className = 'datapad-system-status__bullet';
    indicator.setAttribute('aria-hidden', 'true');

    const message = document.createElement('span');
    message.className = 'datapad-system-status__message';

    this.activityElement.append(indicator, message);
    element.append(this.applicationHost, this.activityElement);

    this.elements.add(element);
    if (!this.activityUnsubscribe) {
      this.activityUnsubscribe = this.systemActivity.subscribe((activity) => this.renderSystemStatus(activity));
    }
    this.renderSystemStatus(this.systemActivity.getState());
    this.renderElement(element);

    requestAnimationFrame(() => this.syncPortraitStatusGeometry());
    this.syncPortraitStatusGeometry();
    return element;
  }

  activate() {
    const previousState = this.state;
    if (this.mediaViewer.isOpen()) {
      this.closeMediaViewer({ restoreFocus: false });
      this.state = 'active';
      this.destination = 'home';
      this.personalArchives.invalidate();
      this.reconstruction.cancel();
      this.presentationReady = false;
      this.archivesDataReady = null;
      this.render();
      return 'active';
    }
    const transition = transitionDatapadState(this.state);
    this.state = transition.state;
    this.destination = transition.destination;
    if (previousState === 'active') {
      this.personalArchives.invalidate();
      this.systemActivity.cancel();
      this.reconstruction.cancel();
      this.presentationReady = false;
      this.archivesDataReady = null;
    }
    this.render();
    return previousState === 'active' ? 'home' : 'active';
  }

  navigate(destination) {
    if (this.state !== 'active') return;
    if (this.mediaViewer.isOpen()) this.closeMediaViewer({ restoreFocus: false });
    const transition = transitionDatapadState(this.state, destination, 'navigate');
    this.destination = transition.destination;

    if (destination === 'personal-archives') {
      this.personalArchives.reset();
      this.startArchivesJourney(async () => {
        await this.personalArchives.open((state) => {
          this.archivesDataReady = state;
        });
      });
    } else {
      this.reconstruction.cancel();
      this.presentationReady = false;
      this.archivesDataReady = null;
      this.personalArchives.invalidate();
      this.systemActivity.cancel();
      this.render();
    }
  }

  startArchivesJourney(operation) {
    this.systemActivity.cancel();
    this.reconstruction.cancel();
    this.presentationReady = false;
    this.archivesDataReady = null;
    this.render();

    const operationStartedAt = performance.now();
    const presentationTiming = getPresentationTiming(selectPresentationProfile(window.innerWidth, window.innerHeight));
    this.systemActivity.presentationTiming = presentationTiming;
    this.reconstruction.begin(this.applicationHost, {
      reducedMotion: this.reducedMotionMedia.matches,
      startedAt: operationStartedAt,
      durationMs: presentationTiming.durationMs
    });

    this.systemActivity.start('openPersonalArchives', async () => {
      await operation();
      return this.personalArchives.getState();
    }).then((result) => {
      if (result.cancelled || this.destination !== 'personal-archives') return;
      const state = this.personalArchives.getState();
      this.archivesDataReady = state;
      this.presentationReady = true;
      this.render();
      if (result.error || state.loadingState === PERSONAL_ARCHIVES_LOADING_STATE.error) {
        this.reconstruction.error();
        this.focusPersonalFileHeading();
      } else {
        this.reconstruction.resolve();
        if (state.archiveLocation === 'personal-file') this.focusPersonalFileHeading();
      }
    });
  }

  reset() {
    if (this.mediaViewer.isOpen()) this.closeMediaViewer({ restoreFocus: false });
    const transition = transitionDatapadState(this.state, 'home', 'reset');
    this.state = transition.state;
    this.destination = transition.destination;
    this.personalArchives.reset();
    this.reconstruction.cancel();
    this.presentationReady = false;
    this.archivesDataReady = null;
    this.sectionNavigationFocus = null;
    this.portraitStatusObserver?.disconnect();
    this.portraitStatusObservedHeader = null;
    this.systemActivity.cancel();
    if (this.applicationHost) this.applicationHost.replaceChildren();
    if (this.activityElement) this.activityElement.hidden = true;
  }

  render() {
    for (const element of this.elements) {
      this.renderElement(element);
      requestAnimationFrame(() => this.syncPortraitStatusGeometry());
    }
  }

  renderElement(element) {
    element.dataset.state = this.state;
    element.hidden = this.state === 'standby';

    if (this.state === 'standby') {
      if (this.applicationHost) this.applicationHost.replaceChildren();
      if (this.activityElement) this.activityElement.hidden = true;
      return;
    }

    if (this.activityElement) this.activityElement.hidden = false;

    if (this.destination === 'personal-archives') {
      this.renderPersonalArchives(this.applicationHost);
    } else if (this.destination === 'info') {
      this.renderInfo(this.applicationHost);
    } else {
      this.renderHome(this.applicationHost);
    }
  }

  renderHome(element) {
    element.className = 'datapad-app__host';

    const header = this.createSharedHeader(`WELCOME, ${this.deviceOwner.displayName.toUpperCase()}`, 'HOME');

    const content = document.createElement('div');
    content.className = 'datapad-app__content';

    const panel = document.createElement('section');
    panel.className = 'datapad-app__panel';

    const heading = document.createElement('h4');
    heading.textContent = 'APPLICATION OVERVIEW';

    const message = document.createElement('p');
    message.textContent = 'The personal datapad is ready. Select Personal Archives to open Vespor’s Character Directory.';

    panel.append(heading, message);

    const navigation = document.createElement('nav');
    navigation.className = 'datapad-app__navigation';
    navigation.setAttribute('aria-label', 'Personal datapad navigation');

    const infoButton = document.createElement('button');
    infoButton.type = 'button';
    infoButton.className = 'datapad-app__nav-button';
    infoButton.dataset.destination = 'personal-archives';
    infoButton.textContent = 'Personal Archives';
    infoButton.addEventListener('click', () => this.navigate('personal-archives'));

    navigation.append(infoButton);
    content.append(panel, navigation);
    const footer = this.createSharedFooter();
    element.replaceChildren(header, content, footer);
  }

  renderInfo(element) {
    const header = document.createElement('header');
    header.className = 'datapad-app__header';

    const title = document.createElement('h3');
    title.tabIndex = -1;
    title.textContent = 'ARCHIVE INFORMATION';

    header.append(title);

    const content = document.createElement('div');
    content.className = 'datapad-app__content';

    const panel = document.createElement('section');
    panel.className = 'datapad-app__panel';

    const heading = document.createElement('h4');
    heading.textContent = 'CHARACTER ARCHIVE';

    const message = document.createElement('p');
    message.textContent = 'The character archive will become available in a subsequent development phase. No character records or dossiers are implemented in this shell.';

    panel.append(heading, message);

    const navigation = document.createElement('nav');
    navigation.className = 'datapad-app__navigation';
    navigation.setAttribute('aria-label', 'Personal datapad navigation');

    const homeButton = document.createElement('button');
    homeButton.type = 'button';
    homeButton.className = 'datapad-app__nav-button';
    homeButton.dataset.destination = 'home';
    homeButton.textContent = 'Return to Home';
    homeButton.addEventListener('click', () => this.navigate('home'));

    navigation.append(homeButton);
    content.append(panel, navigation);
    element.replaceChildren(header, content);
  }

  renderPersonalArchives(element) {
    const state = this.personalArchives.getState();

    element.className = 'datapad-app__host personal-archives';

    const isDirectory = state.archiveLocation === 'directory';
    const header = this.createSharedHeader('PERSONAL ARCHIVES', isDirectory ? 'CHARACTER DIRECTORY' : 'PERSONAL FILE');

    const content = document.createElement('div');
    content.className = `personal-archives__content${isDirectory ? '' : ' personal-archives__content--file'}`;
    content.setAttribute('role', 'region');
    content.setAttribute('aria-label', isDirectory ? 'Personal Archives Character Directory' : 'Personal File');

    if (isDirectory) {
      if (!this.presentationReady || state.loadingState === PERSONAL_ARCHIVES_LOADING_STATE.loading) {
        content.append(this.createArchivesStatus('LOADING DIRECTORY', 'Loading the character directory…', 'status'));
      } else if (state.loadingState === PERSONAL_ARCHIVES_LOADING_STATE.error) {
        content.append(this.createArchivesStatus(state.error.title, state.error.message, 'alert'));
      } else if (state.loadingState === PERSONAL_ARCHIVES_LOADING_STATE.empty) {
        content.append(this.createArchivesStatus('NO RECORDS FOUND', null, 'status', 'empty'));
      } else if (state.loadingState === PERSONAL_ARCHIVES_LOADING_STATE.ready) {
        content.append(this.createCharacterDirectory(state.directory));
      } else {
        content.append(this.createArchivesStatus('CHARACTER DIRECTORY', 'Initializing Personal Archives…', 'status'));
      }
    } else {
      this.renderPersonalFile(content, state);
    }

    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'personal-archives__back';
    back.setAttribute('aria-label', isDirectory ? 'Back' : 'Back to Character Directory');

    const chevron = document.createElement('span');
    chevron.className = 'personal-archives__back-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = '‹';

    const label = document.createElement('span');
    label.className = 'personal-archives__back-label';
    label.textContent = 'BACK';

    back.append(chevron, label);
    back.addEventListener('click', () => {
      if (isDirectory) this.navigate('home');
      else this.returnToDirectory();
    });

    const footer = this.createSharedFooter(back);

    element.replaceChildren(header, content, footer);
  }

  renderPersonalFile(content, state) {
    if (!this.presentationReady || state.fileLoadingState === PERSONAL_ARCHIVES_LOADING_STATE.loading) {
      content.append(this.createArchivesStatus('RETRIEVING PERSONAL FILE', 'Retrieving and validating the selected character record…', 'status'));
      return;
    }
    if (state.fileLoadingState === PERSONAL_ARCHIVES_LOADING_STATE.error) {
      content.append(this.createArchivesStatus(state.fileError.title, state.fileError.message, 'alert'));
      return;
    }

    const entry = state.directory?.characters?.find((character) => character.id === state.selectedCharacterId);
    if (!state.personalFile || !entry) {
      content.append(this.createArchivesStatus('PERSONAL FILE UNAVAILABLE', 'The selected Personal File could not be presented.', 'alert'));
      return;
    }
    content.append(this.createPersonalFile(state.personalFile, entry, state.selectedSectionId));
  }

  createPersonalFile(record, directoryEntry, selectedSectionId) {
    const file = document.createElement('div');
    file.className = 'personal-archives__file';
    file.dataset.characterId = record.id;

    const identity = document.createElement('header');
    identity.className = 'personal-archives__identity';

    const mark = document.createElement('span');
    mark.className = 'personal-archives__file-mark';
    const identityMark = record.artwork.identityMark || directoryEntry.identityMark;
    if (identityMark) {
      const image = document.createElement('img');
      image.src = identityMark;
      image.alt = `${record.displayName} Identity Mark`;
      image.loading = 'eager';
      image.addEventListener('error', () => {
        mark.replaceChildren(this.createNeutralIdentityMark(`${record.displayName} Identity Mark fallback`));
      }, { once: true });
      mark.append(image);
    } else {
      mark.append(this.createNeutralIdentityMark(`${record.displayName} Identity Mark fallback`));
    }

    const identityDetails = document.createElement('div');
    identityDetails.className = 'personal-archives__identity-details';
    const name = document.createElement('h4');
    name.className = 'personal-archives__character-name';
    name.tabIndex = -1;
    name.textContent = record.displayName;

    const occupation = document.createElement('p');
    occupation.className = 'personal-archives__occupation';
    const occupationLabel = document.createElement('span');
    occupationLabel.className = 'personal-archives__field-label';
    occupationLabel.textContent = 'OCCUPATION';
    const occupationValue = document.createElement('span');
    occupationValue.className = 'personal-archives__field-value';
    occupationValue.textContent = this.getStatusValue(record.identity.occupation);
    occupation.append(occupationLabel, occupationValue);
    identityDetails.append(name, occupation);
    identity.append(mark, identityDetails);

    if (record.artwork.nameplate) {
      const nameplate = document.createElement('img');
      nameplate.className = 'personal-archives__nameplate';
      nameplate.src = record.artwork.nameplate;
      nameplate.alt = '';
      nameplate.loading = 'lazy';
      nameplate.addEventListener('error', () => nameplate.remove(), { once: true });
      identity.append(nameplate);
    }

    const workspace = document.createElement('div');
    workspace.className = 'personal-archives__workspace';

    const navigation = document.createElement('nav');
    navigation.className = 'personal-archives__section-navigation';
    navigation.setAttribute('aria-label', 'Personal File sections');

    const sectionSelectLabel = document.createElement('label');
    sectionSelectLabel.className = 'personal-archives__section-select-label';
    sectionSelectLabel.textContent = 'Personal File section';
    const sectionSelect = document.createElement('select');
    sectionSelect.className = 'personal-archives__section-select';
    sectionSelect.setAttribute('aria-label', 'Personal File section');
    sectionSelect.dataset.sectionControl = 'select';

    for (const sectionId of PERSONAL_ARCHIVES_SECTIONS) {
      if (record.sections[sectionId]?.enabled !== true) continue;
      const label = PERSONAL_ARCHIVES_SECTION_LABELS[sectionId];

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'personal-archives__section-button';
      button.textContent = label;
      button.dataset.sectionControl = 'sidebar';
      button.dataset.sectionId = sectionId;
      if (sectionId === selectedSectionId) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', () => this.selectPersonalFileSection(sectionId, 'sidebar'));
      navigation.append(button);

      const option = document.createElement('option');
      option.value = sectionId;
      option.textContent = label;
      sectionSelect.append(option);
    }

    sectionSelect.value = selectedSectionId;
    sectionSelect.addEventListener('change', () => this.selectPersonalFileSection(sectionSelect.value, 'select'));
    sectionSelectLabel.append(sectionSelect);

    const sectionContent = document.createElement('section');
    sectionContent.className = 'personal-archives__section-content';
    sectionContent.setAttribute('aria-labelledby', 'personal-file-section-title');
    sectionContent.setAttribute('aria-live', 'polite');
    sectionContent.id = 'personal-file-section-content';
    sectionContent.tabIndex = 0;
    sectionSelect.setAttribute('aria-controls', sectionContent.id);

    const sectionTitle = document.createElement('h4');
    sectionTitle.id = 'personal-file-section-title';
    sectionTitle.textContent = PERSONAL_ARCHIVES_SECTION_LABELS[selectedSectionId];
    sectionContent.append(sectionTitle, this.createSectionPreview(record, selectedSectionId));

    workspace.append(navigation, sectionSelectLabel, sectionContent);
    file.append(identity, workspace);
    return file;
  }

  createSectionPreview(record, sectionId) {
    if (sectionId === 'personal-dossier') {
      return createPersonalDossier(record);
    }
    if (sectionId === 'personal-history') {
      return createPersonalHistory(record);
    }
    const preview = document.createElement('div');
    preview.className = 'personal-archives__section-preview';

    const status = getSectionContentStatus(record, sectionId);
    const heading = document.createElement('p');
    heading.className = 'personal-archives__section-state';
    heading.textContent = SECTION_STATUS_LABELS[status] || 'INFORMATION STATUS UNAVAILABLE';
    preview.append(heading);

    const note = document.createElement('p');
    note.className = 'personal-archives__provisional-note';
    note.textContent = sectionId === 'personal-dossier'
      ? 'Temporary DP-03.4 navigation preview. Detailed Personal Dossier rendering is deferred to DP-03.5.'
      : 'Temporary DP-03.4 navigation preview. Complete section rendering is deferred to later development phases.';
    preview.append(note);
    return preview;
  }

  getStatusValue(envelope) {
    if (envelope.status === 'available') return envelope.value;
    if (envelope.status === 'incomplete') {
      return envelope.value ? `${envelope.value} — INCOMPLETE` : 'INCOMPLETE';
    }
    return {
      missing: 'INFORMATION MISSING',
      unknown: 'UNKNOWN',
      withheld: 'WITHHELD',
      none: 'NONE',
      'not-applicable': 'NOT APPLICABLE'
    }[envelope.status] || 'INFORMATION STATUS UNAVAILABLE';
  }

  selectPersonalFileSection(sectionId, controlKind) {
    if (!this.personalArchives.selectSection(sectionId)) return;
    this.render();
    requestAnimationFrame(() => this.restoreSectionNavigationFocus(sectionId, controlKind));
  }

  restoreSectionNavigationFocus(sectionId, preferredControl = 'sidebar') {
    const controls = Array.from(this.applicationHost.querySelectorAll('[data-section-control]'));
    const control = controls.find((candidate) => (
      candidate.dataset.sectionId === sectionId &&
      candidate.dataset.sectionControl === preferredControl &&
      candidate.getClientRects().length > 0
    )) || controls.find((candidate) => (
      (candidate.dataset.sectionId === sectionId || candidate.value === sectionId) &&
      candidate.getClientRects().length > 0
    ));
    control?.focus({ preventScroll: true });
  }

  returnToDirectory() {
    this.systemActivity.cancel();
    this.reconstruction.cancel();
    if (!this.personalArchives.returnToDirectory()) return;
    this.presentationReady = true;
    this.render();

    const state = this.personalArchives.getState();
    requestAnimationFrame(() => {
      const content = this.applicationHost.querySelector('.personal-archives__content');
      if (content) content.scrollTop = state.directoryScrollTop;
      const row = Array.from(this.applicationHost.querySelectorAll('.personal-archives__directory-row'))
        .find((candidate) => candidate.dataset.characterId === state.directoryFocusCharacterId);
      row?.focus({ preventScroll: true });
    });
  }

  openPersonalFile(characterId) {
    const state = this.personalArchives.getState();
    const isPublished = getPublishedCharacters(state.directory)
      .some((character) => character.id === characterId);
    if (state.archiveLocation !== 'directory' ||
        state.loadingState !== PERSONAL_ARCHIVES_LOADING_STATE.ready ||
        !isPublished) return false;

    const content = this.applicationHost.querySelector('.personal-archives__content');
    this.presentationReady = false;
    const operation = this.personalArchives.selectCharacter(characterId, {
      scrollTop: content?.scrollTop || 0,
      focusCharacterId: characterId
    }, (nextState) => {
      this.archivesDataReady = nextState;
      this.render();
    });
    this.startArchivesJourney(() => operation);
    return true;
  }

  focusPersonalFileHeading() {
    const heading = this.applicationHost?.querySelector(
      '.personal-archives__character-name, .personal-archives__status h4'
    );
    heading?.focus({ preventScroll: true });
  }

  createArchivesStatus(title, message, role, variant = null) {
    const status = document.createElement('section');
    status.className = 'personal-archives__status';
    if (variant) status.classList.add(`personal-archives__status--${variant}`);

    const heading = document.createElement('h4');
    heading.tabIndex = -1;
    heading.textContent = title;
    if (message) {
      const text = document.createElement('p');
      text.textContent = message;
      status.append(heading, text);
    } else {
      status.append(heading);
    }

    if (role === 'alert') status.setAttribute('role', 'alert');
    else status.setAttribute('role', 'status');

    return status;
  }

  createCharacterDirectory(directory) {
    const list = document.createElement('div');
    list.className = 'personal-archives__directory';
    list.setAttribute('aria-label', 'Published characters');

    for (const character of getPublishedCharacters(directory)) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'personal-archives__directory-row';
      row.setAttribute('aria-label', character.displayName);
      row.dataset.characterId = character.id;

      const mark = document.createElement('span');
      mark.className = 'personal-archives__identity-mark';
      mark.setAttribute('aria-hidden', 'true');

      if (character.identityMark) {
        const image = document.createElement('img');
        image.src = character.identityMark;
        image.alt = '';
        image.loading = 'eager';
        image.addEventListener('error', () => {
          mark.replaceChildren(this.createNeutralIdentityMark());
        }, { once: true });
        mark.append(image);
      } else {
        mark.append(this.createNeutralIdentityMark());
      }

      const name = document.createElement('span');
      name.className = 'personal-archives__directory-name';
      name.textContent = character.displayName;

      const chevron = document.createElement('span');
      chevron.className = 'personal-archives__directory-chevron';
      chevron.setAttribute('aria-hidden', 'true');
      chevron.textContent = '›';

      row.append(mark, name, chevron);
      row.addEventListener('click', () => {
        this.openPersonalFile(character.id);
      });
      list.append(row);
    }
    return list;
  }

  createNeutralIdentityMark(accessibleName = null) {
    const fallback = document.createElement('span');
    fallback.className = 'personal-archives__identity-fallback';
    if (accessibleName) {
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', accessibleName);
    } else {
      fallback.setAttribute('aria-hidden', 'true');
    }
    fallback.textContent = '◇';
    return fallback;
  }

  openMediaViewer(detail) {
    if (!detail?.src || this.mediaViewer.isOpen()) return false;
    const content = this.applicationHost?.querySelector('.personal-archives__section-content');
    this.mediaViewerState = {
      characterId: this.personalArchives.selectedCharacterId,
      sectionId: this.personalArchives.selectedSectionId,
      contentScrollTop: content?.scrollTop || 0,
      initiator: detail.initiator instanceof HTMLElement ? detail.initiator : null
    };

    const element = this.mediaViewer.open({
      src: detail.src,
      alt: detail.alt,
      initiator: detail.initiator,
      onClose: () => this.restoreMediaViewer()
    });
    if (!this.applicationElement || !element) return false;
    this.applicationHost.hidden = true;
    this.applicationHost.style.display = 'none';
    this.applicationHost.inert = true;
    this.applicationHost.setAttribute('aria-hidden', 'true');
    if (this.activityElement) this.activityElement.hidden = true;
    this.applicationElement.append(element);
    requestAnimationFrame(() => this.mediaViewer.focusClose());
    return true;
  }

  closeMediaViewer(options = {}) {
    if (!this.mediaViewer.isOpen()) return false;
    const restoreFocus = options.restoreFocus !== false;
    if (!restoreFocus) {
      this.mediaViewerState = null;
      this.mediaViewer.close({ restoreFocus: false });
      this.applicationHost.hidden = false;
      this.applicationHost.style.removeProperty('display');
      this.applicationHost.inert = false;
      this.applicationHost.removeAttribute('aria-hidden');
      if (this.activityElement) this.activityElement.hidden = false;
      return true;
    }
    this.mediaViewer.close();
    return true;
  }

  restoreMediaViewer() {
    const state = this.mediaViewerState;
    this.mediaViewerState = null;
    if (this.applicationHost) {
      this.applicationHost.hidden = false;
      this.applicationHost.style.removeProperty('display');
      this.applicationHost.inert = false;
      this.applicationHost.removeAttribute('aria-hidden');
    }
    if (this.activityElement) this.activityElement.hidden = false;
    if (state) {
      const content = this.applicationHost?.querySelector('.personal-archives__section-content');
      if (content) content.scrollTop = state.contentScrollTop;
      requestAnimationFrame(() => {
        const restoredContent = this.applicationHost?.querySelector('.personal-archives__section-content');
        if (restoredContent) restoredContent.scrollTop = state.contentScrollTop;
        if (state.initiator?.isConnected) {
          state.initiator.focus({ preventScroll: true });
        }
      });
    }
  }

  isMediaViewerOpen() {
    return this.mediaViewer.isOpen();
  }

  handleResize() {
    if (this.mediaViewer.isOpen()) {
      this.mediaViewer.handleResize();
      return;
    }
    const active = document.activeElement;
    const activeControl = active instanceof HTMLElement && active.matches('[data-section-control]')
      ? active
      : null;
    const focus = activeControl
      ? {
          sectionId: activeControl.dataset.sectionId || activeControl.value,
          controlKind: activeControl.dataset.sectionControl
        }
      : this.sectionNavigationFocus;
    if (focus) {
      const nextControl = focus.controlKind === 'sidebar' ? 'select' : 'sidebar';
      requestAnimationFrame(() => {
        const current = document.activeElement;
        if (current instanceof HTMLElement &&
            current.matches('[data-section-control]') &&
            current.getClientRects().length > 0) return;
        this.restoreSectionNavigationFocus(focus.sectionId, nextControl);
      });
    }
    this.reconstruction.refreshGeometry();
    this.syncPortraitStatusGeometry();
  }

  renderSystemStatus(activity) {
    if (!this.activityElement) return;

    if (this.reconstruction && this.destination === 'personal-archives') {
      this.reconstruction.updateActivity(activity);
    }

    const presentation = this.systemActivity.getPresentation();
    const bullet = this.activityElement.querySelector('.datapad-system-status__bullet');
    const message = this.activityElement.querySelector('.datapad-system-status__message');
    bullet.dataset.colour = presentation.colour;
    bullet.dataset.animated = String(presentation.animated);
    this.activityElement.dataset.activityState = activity.state;
    message.textContent = presentation.label;
  }

  createSharedHeader(title, location) {
    const header = document.createElement('header');
    header.className = 'datapad-app__header personal-archives__header';

    const titleElement = document.createElement('h3');
    titleElement.className = 'personal-archives__title';
    titleElement.tabIndex = -1;
    titleElement.textContent = title;

    const locationElement = document.createElement('p');
    locationElement.className = 'personal-archives__location';
    locationElement.textContent = location;

    header.append(titleElement, locationElement);
    return header;
  }

  createSharedFooter(button = null) {
    const footer = document.createElement('footer');
    footer.className = 'personal-archives__footer';
    if (button) footer.append(button);
    return footer;
  }

  syncPortraitStatusGeometry() {
    const app = this.applicationElement;
    if (!app) return;

    const header = app.querySelector('.datapad-app__header');
    if (!header || !this.activityElement) return;

    const portrait = window.matchMedia('(max-width: 1023px) and (orientation: portrait), (max-height: 599px) and (orientation: portrait)').matches;
    header.style.removeProperty('height');
    this.activityElement.style.removeProperty('top');
    if (!portrait) {
      header.style.removeProperty('padding-bottom');
      this.portraitStatusObserver?.disconnect();
      this.portraitStatusObservedHeader = null;
      return;
    }

    if (this.portraitStatusObserver && this.portraitStatusObservedHeader !== header) {
      this.portraitStatusObserver.disconnect();
      this.portraitStatusObserver.observe(header);
      this.portraitStatusObserver.observe(this.activityElement);
      this.portraitStatusObservedHeader = header;
    }

    const rootStyles = getComputedStyle(document.documentElement);
    const separatorGap = parseFloat(rootStyles.getPropertyValue('--datapad-portrait-status-separator-gap')) || 0;
    const statusHeight = this.activityElement.getBoundingClientRect().height;
    header.style.paddingBottom = `${statusHeight + separatorGap}px`;

    const appTop = app.getBoundingClientRect().top;
    const headerBottom = header.getBoundingClientRect().bottom;
    this.activityElement.style.top = `${headerBottom - appTop - statusHeight - separatorGap}px`;
  }
}

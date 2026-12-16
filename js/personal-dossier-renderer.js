export const DOSSIER_STATUS_LABELS = Object.freeze({
  available: 'AVAILABLE',
  incomplete: 'DATA INCOMPLETE',
  missing: 'INFORMATION MISSING',
  unknown: 'UNKNOWN',
  withheld: 'WITHHELD',
  none: 'NONE',
  'not-applicable': 'NOT APPLICABLE'
});

export function formatPartialDate(value) {
  if (!value || typeof value !== 'object') return DOSSIER_STATUS_LABELS.unknown;
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const parts = [];
  if (Number.isInteger(value.day) && Number.isInteger(value.month)) {
    parts.push(monthNames[value.month - 1] || String(value.month));
    parts.push(String(value.day));
  } else if (Number.isInteger(value.month)) {
    parts.push(monthNames[value.month - 1] || String(value.month));
  }
  if (Number.isInteger(value.year)) parts.push(String(value.year));
  return parts.join(' ') || DOSSIER_STATUS_LABELS.unknown;
}

export function formatDossierValue(envelope) {
  if (!envelope || typeof envelope !== 'object') return DOSSIER_STATUS_LABELS.unknown;
  if (envelope.status === 'available') {
    if (Array.isArray(envelope.value)) return envelope.value.join(', ');
    if (typeof envelope.value === 'number') return String(envelope.value);
    if (typeof envelope.value === 'object') {
      if (Number.isFinite(envelope.value.centimeters)) return `${envelope.value.centimeters} cm`;
      if (Object.prototype.hasOwnProperty.call(envelope.value, 'year')) {
        return formatPartialDate(envelope.value);
      }
    }
    return String(envelope.value ?? '');
  }
  if (envelope.status === 'incomplete') {
    let value = '';
    if (Array.isArray(envelope.value)) value = envelope.value.join(', ');
    else if (typeof envelope.value === 'number') value = String(envelope.value);
    else if (typeof envelope.value === 'object') {
      if (Number.isFinite(envelope.value.centimeters)) value = `${envelope.value.centimeters} cm`;
      else if (Object.prototype.hasOwnProperty.call(envelope.value, 'year')) value = formatPartialDate(envelope.value);
    } else if (typeof envelope.value === 'string') value = envelope.value;
    return value ? `${value} — ${DOSSIER_STATUS_LABELS.incomplete}` : DOSSIER_STATUS_LABELS.incomplete;
  }
  return DOSSIER_STATUS_LABELS[envelope.status] || 'INFORMATION STATUS UNAVAILABLE';
}

export function getDossierCollectionItems(envelope) {
  if (!envelope || typeof envelope !== 'object') return [];
  if (envelope.status !== 'available' && envelope.status !== 'incomplete') return [];
  if (!Array.isArray(envelope.value)) return [];
  return envelope.value.filter((item) => typeof item === 'string');
}

export function createPersonalDossier(record) {
  const root = document.createElement('div');
  root.className = 'personal-dossier';

  const identity = record?.identity || {};
  const portraitAndDetails = document.createElement('div');
  portraitAndDetails.className = 'personal-dossier__primary';

  const portrait = document.createElement('figure');
  portrait.className = 'personal-dossier__portrait';
  const fallback = document.createElement('div');
  fallback.className = 'personal-dossier__portrait-fallback';
  fallback.setAttribute('role', 'img');
  fallback.setAttribute('aria-label', `${record?.displayName || 'Character'} portrait unavailable`);
  fallback.textContent = '◇';

  if (record?.artwork?.portrait) {
    const image = document.createElement('img');
    image.className = 'personal-dossier__portrait-image';
    image.src = record.artwork.portrait;
    image.alt = `${record.displayName} portrait`;
    image.loading = 'eager';
    image.addEventListener('error', () => {
      portrait.replaceChildren(fallback);
    }, { once: true });
    portrait.append(image);
  } else {
    portrait.append(fallback);
  }
  portraitAndDetails.append(portrait);

  const details = document.createElement('dl');
  details.className = 'personal-dossier__fields';
  const fields = [
    ['Name', identity.name],
    ['Aliases', identity.aliases],
    ['Age', identity.age],
    ['Date of Birth', identity.dateOfBirth],
    ['Pronouns', identity.pronouns],
    ['Height', identity.height],
    ['Heritage', identity.heritage],
    ['Occupation', identity.occupation],
    ['Specializations', identity.specializations],
    ['Affiliations', identity.affiliations],
    ['Residence', identity.residence]
  ];
  for (const [label, envelope] of fields) {
    const wrapper = document.createElement('div');
    wrapper.className = 'personal-dossier__field';
    const term = document.createElement('dt');
    term.className = 'personal-dossier__field-label';
    term.textContent = label;
    const description = document.createElement('dd');
    description.className = 'personal-dossier__field-value';
    if (
      (label === 'Specializations' || label === 'Affiliations') &&
      (envelope?.status === 'available' || envelope?.status === 'incomplete')
    ) {
      const items = getDossierCollectionItems(envelope);
      if (items.length > 0) {
        const list = document.createElement('ul');
        list.className = 'datapad-structured-list personal-dossier__collection-list';
        list.setAttribute('role', 'list');
        for (const item of items) {
          const listItem = document.createElement('li');
          listItem.textContent = item;
          list.append(listItem);
        }
        description.append(list);
        if (envelope.status === 'incomplete') {
          const status = document.createElement('span');
          status.className = 'personal-dossier__collection-status';
          status.textContent = DOSSIER_STATUS_LABELS.incomplete;
          description.append(status);
        }
      } else {
        description.textContent = formatDossierValue(envelope);
      }
    } else if (label === 'Aliases' && envelope?.status === 'available' && Array.isArray(envelope.value)) {
      description.textContent = envelope.value.join(', ');
    } else {
      description.textContent = formatDossierValue(envelope);
    }
    wrapper.append(term, description);
    details.append(wrapper);
  }
  portraitAndDetails.append(details);
  root.append(portraitAndDetails);

  const summaryEnvelope = identity.profileSummary || record?.profileSummary;
  const summary = document.createElement('section');
  summary.className = 'personal-dossier__summary';
  const summaryTitle = document.createElement('h5');
  summaryTitle.textContent = 'Profile Summary';
  summary.append(summaryTitle);
  if (summaryEnvelope?.status === 'available' || summaryEnvelope?.status === 'incomplete') {
    const paragraphs = Array.isArray(summaryEnvelope.value) ? summaryEnvelope.value : [];
    for (const paragraph of paragraphs) {
      const element = document.createElement('p');
      element.textContent = paragraph;
      summary.append(element);
    }
    if (summaryEnvelope.status === 'incomplete') {
      const status = document.createElement('p');
      status.className = 'personal-dossier__status-note';
      status.textContent = DOSSIER_STATUS_LABELS.incomplete;
      summary.append(status);
    }
  } else {
    const status = document.createElement('p');
    status.className = 'personal-dossier__status-note';
    status.textContent = formatDossierValue(summaryEnvelope);
    summary.append(status);
  }
  root.append(summary);
  return root;
}

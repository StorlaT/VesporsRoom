export const HISTORY_STATUS_LABELS = Object.freeze({
  available: 'AVAILABLE',
  incomplete: 'DATA INCOMPLETE',
  missing: 'NO RECORDS FOUND',
  unknown: 'UNKNOWN',
  withheld: 'UNDISCLOSED',
  none: 'NONE',
  'not-applicable': 'NOT APPLICABLE'
});

const MONTH_NAMES = Object.freeze([
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]);

export function formatPersonalHistoryDate(date) {
  if (!date || typeof date !== 'object') return HISTORY_STATUS_LABELS.unknown;

  const hasYear = Number.isInteger(date.year);
  const hasMonth = Number.isInteger(date.month) && date.month >= 1 && date.month <= 12;
  const hasDay = Number.isInteger(date.day);

  if (hasYear && hasMonth && hasDay) {
    return `${date.day} ${MONTH_NAMES[date.month - 1]} ${date.year}`;
  }
  if (hasYear && hasMonth) return `${MONTH_NAMES[date.month - 1]} ${date.year}`;
  if (hasYear) return String(date.year);
  if (hasMonth && hasDay) return `${date.day} ${MONTH_NAMES[date.month - 1]}`;
  if (hasMonth) return MONTH_NAMES[date.month - 1];
  return HISTORY_STATUS_LABELS.unknown;
}

function createStatusNotice(status) {
  const notice = document.createElement('p');
  notice.className = 'personal-history__status';
  notice.textContent = status === 'missing'
    ? 'NO RECORDS FOUND'
    : HISTORY_STATUS_LABELS[status] || 'INFORMATION STATUS UNAVAILABLE';
  return notice;
}

export function createPersonalHistory(record) {
  const root = document.createElement('div');
  root.className = 'personal-history';

  const history = record?.sectionContent?.['personal-history'];
  const narrative = history?.narrative;
  const events = history?.events;

  const biography = document.createElement('section');
  biography.className = 'personal-history__biography';
  const biographyTitle = document.createElement('h5');
  biographyTitle.textContent = 'Biography';
  biography.append(biographyTitle);

  if (narrative?.status === 'available' || narrative?.status === 'incomplete') {
    const paragraphs = Array.isArray(narrative.value) ? narrative.value : [];
    for (const paragraph of paragraphs) {
      const element = document.createElement('p');
      element.textContent = paragraph;
      biography.append(element);
    }
    if (narrative.status === 'incomplete') {
      biography.append(createStatusNotice('incomplete'));
    }
  } else if (narrative) {
    biography.append(createStatusNotice(narrative.status));
  } else {
    biography.append(createStatusNotice('missing'));
  }

  root.append(biography);

  const records = document.createElement('section');
  records.className = 'personal-history__records';
  const recordsTitle = document.createElement('h5');
  recordsTitle.textContent = 'Historical Records';
  records.append(recordsTitle);

  if (events?.status === 'available' || events?.status === 'incomplete') {
    const items = Array.isArray(events.value) ? events.value : [];
    if (items.length === 0) {
      records.append(createStatusNotice('missing'));
    } else {
      const list = document.createElement('ol');
      list.className = 'personal-history__event-list';
      list.setAttribute('role', 'list');

      for (const event of items) {
        if (!event || typeof event !== 'object') continue;
        const item = document.createElement('li');
        item.className = 'personal-history__event';

        const date = document.createElement('time');
        date.className = 'personal-history__event-date';
        if (event.date && typeof event.date === 'object') {
          date.textContent = formatPersonalHistoryDate(event.date);
          const dateParts = [];
          if (Number.isInteger(event.date.year)) dateParts.push(String(event.date.year).padStart(4, '0'));
          if (Number.isInteger(event.date.month)) dateParts.push(String(event.date.month).padStart(2, '0'));
          if (Number.isInteger(event.date.day)) dateParts.push(String(event.date.day).padStart(2, '0'));
          if (dateParts.length > 0) date.dateTime = dateParts.join('-');
        } else {
          date.textContent = HISTORY_STATUS_LABELS.unknown;
        }

        const title = document.createElement('h6');
        title.className = 'personal-history__event-title';
        title.textContent = typeof event.title === 'string' ? event.title : 'UNKNOWN';

        item.append(date, title);

        if (Array.isArray(event.description)) {
          for (const paragraph of event.description) {
            if (typeof paragraph !== 'string') continue;
            const description = document.createElement('p');
            description.className = 'personal-history__event-description';
            description.textContent = paragraph;
            item.append(description);
          }
        }

        if (Array.isArray(event.photographs) && event.photographs.length > 0) {
          const photograph = document.createElement('figure');
          photograph.className = 'personal-history__event-media';
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'personal-history__event-thumbnail';
          button.setAttribute('aria-label', `Enlarge photograph: ${event.title || 'Historical event'}`);

          const image = document.createElement('img');
          image.className = 'personal-history__event-image';
          image.src = event.photographs[0];
          image.alt = `${event.title || 'Historical event'} photograph`;
          image.loading = 'lazy';

          const indicator = document.createElement('span');
          indicator.className = 'personal-history__event-thumbnail-indicator';
          indicator.setAttribute('aria-hidden', 'true');
          indicator.textContent = '↗';
          button.append(image, indicator);

          const fallback = document.createElement('p');
          fallback.className = 'personal-history__event-media-fallback';
          fallback.textContent = 'PHOTOGRAPH UNAVAILABLE';
          fallback.hidden = true;
          image.addEventListener('error', () => {
            button.hidden = true;
            fallback.hidden = false;
          }, { once: true });
          button.addEventListener('click', () => {
            document.dispatchEvent(new CustomEvent('datapad-media-open', {
              detail: {
                src: event.photographs[0],
                alt: `${event.title || 'Historical event'} photograph`,
                initiator: button
              }
            }));
          });
          photograph.append(button, fallback);
          item.append(photograph);
        }

        list.append(item);
      }
      records.append(list);
      if (events.status === 'incomplete') {
        records.append(createStatusNotice('incomplete'));
      }
    }
  } else if (events) {
    records.append(createStatusNotice(events.status));
  } else {
    records.append(createStatusNotice('missing'));
  }

  root.append(records);
  return root;
}

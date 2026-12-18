import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';

import {
  PERSONAL_ARCHIVES_SCHEMA_VERSION,
  PERSONAL_ARCHIVES_STATUSES,
  PERSONAL_ARCHIVES_SECTIONS,
  validateDirectory,
  validatePersonalFile,
  validateStatusEnvelope,
  validateCrossRecordIntegrity,
  validateCharacterData
} from '../../js/personal-archives-validator.js';
import {
  DOSSIER_STATUS_LABELS,
  formatPartialDate,
  formatDossierValue
} from '../../js/personal-dossier-renderer.js';
import { formatPersonalHistoryDate, HISTORY_STATUS_LABELS } from '../../js/personal-history-renderer.js';

async function fixture(name) {
  const text = await readFile(new URL(`../fixtures/personal-archives/${name}`, import.meta.url), 'utf8');
  return JSON.parse(text);
}

function clone(value) {
  return structuredClone(value);
}

async function validateWithPersonalFileSchema(record) {
  const schemaText = await readFile(new URL('../../schemas/personal-archives-file.schema.json', import.meta.url), 'utf8');
  const schema = JSON.parse(schemaText);
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  const validate = ajv.compile(schema);
  return { valid: validate(record), errors: validate.errors || [] };
}

test('DP-031-001 schema constants and subsection order are stable', () => {
  assert.equal(PERSONAL_ARCHIVES_SCHEMA_VERSION, 1);
  assert.deepEqual(PERSONAL_ARCHIVES_SECTIONS, [
    'personal-dossier', 'personal-history', 'competencies', 'augmentations',
    'equipment', 'connections', 'personal-notes', 'photographs'
  ]);
  assert.deepEqual(PERSONAL_ARCHIVES_STATUSES, [
    'available', 'incomplete', 'missing', 'unknown', 'withheld', 'none', 'not-applicable'
  ]);
});

test('DP-031-002 empty directory fixture is valid', async () => {
  const directory = await fixture('directory-empty.json');
  assert.equal(validateDirectory(directory).valid, true);
});

test('DP-031-003 populated directory fixture is valid', async () => {
  const directory = await fixture('directory-populated.json');
  const result = validateDirectory(directory);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, []);
});

test('DP-031-004 duplicate character IDs are rejected', async () => {
  const directory = await fixture('directory-populated.json');
  directory.characters[1].id = directory.characters[0].id;
  const result = validateDirectory(directory);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.code === 'PA_DUPLICATE_CHARACTER_ID'));
});

test('DP-031-005 duplicate display order values are rejected', async () => {
  const directory = await fixture('directory-populated.json');
  directory.characters[1].displayOrder = 1;
  assert.ok(validateDirectory(directory).errors.some((error) => error.code === 'PA_DUPLICATE_DISPLAY_ORDER'));
});

test('DP-031-006 invalid record path and mismatched character ID are rejected', async () => {
  const directory = await fixture('directory-populated.json');
  directory.characters[0].personalFile = 'data/characters/other.json';
  const result = validateDirectory(directory);
  assert.ok(result.errors.some((error) => error.code === 'PA_RECORD_ID_MISMATCH'));
});

test('DP-031-007 publication visibility must be boolean', async () => {
  const directory = await fixture('directory-populated.json');
  directory.characters[0].published = 'yes';
  assert.ok(validateDirectory(directory).errors.some((error) => error.code === 'PA_INVALID_PUBLICATION'));
});

test('DP-031-008 unsupported directory schema is rejected', async () => {
  const directory = await fixture('directory-empty.json');
  directory.schemaVersion = 2;
  assert.ok(validateDirectory(directory).errors.some((error) => error.code === 'PA_UNSUPPORTED_SCHEMA'));
});

test('DP-031-009 minimal Personal File fixture is valid', async () => {
  const record = await fixture('minimal-personal-file.json');
  assert.equal(validatePersonalFile(record).valid, true);
});

test('DP-031-010 fully populated Personal File fixture is valid', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  const result = validatePersonalFile(record);
  assert.equal(result.valid, true, JSON.stringify(result.errors));
});

test('DP-031-011 partially populated Personal File fixture is valid', async () => {
  const record = await fixture('partially-populated-personal-file.json');
  assert.equal(validatePersonalFile(record).valid, true);
});

test('DP-031-012 supported status identifiers validate', () => {
  for (const status of PERSONAL_ARCHIVES_STATUSES) {
    const errors = [];
    validateStatusEnvelope({ status }, 'test', errors);
    if (status === 'available') assert.ok(errors.some((error) => error.code === 'PA_STATUS_VALUE_REQUIRED'));
    else assert.deepEqual(errors, []);
  }
});

test('DP-031-013 unsupported status is rejected', () => {
  const errors = [];
  validateStatusEnvelope({ status: 'draft', value: 'text' }, 'identity.name', errors);
  assert.ok(errors.some((error) => error.code === 'PA_UNSUPPORTED_STATUS'));
});

test('DP-031-014 available status requires value', () => {
  const errors = [];
  validateStatusEnvelope({ status: 'available' }, 'identity.name', errors);
  assert.ok(errors.some((error) => error.code === 'PA_STATUS_VALUE_REQUIRED'));
});

test('DP-031-015 withheld status cannot contain a value', () => {
  const errors = [];
  validateStatusEnvelope({ status: 'withheld', value: 'private text' }, 'identity.residence', errors);
  assert.ok(errors.some((error) => error.code === 'PA_STATUS_VALUE_FORBIDDEN'));
});

test('DP-031-016 incomplete status supports a partial value', () => {
  const errors = [];
  validateStatusEnvelope({ status: 'incomplete', value: 'partial' }, 'identity.name', errors, undefined, (value, path, resultErrors) => {
    if (typeof value !== 'string') resultErrors.push({ code: 'INVALID' });
  });
  assert.deepEqual(errors, []);
});

test('DP-031-017 missing and none remain distinct', () => {
  const missingErrors = [];
  const noneErrors = [];
  validateStatusEnvelope({ status: 'missing' }, 'test', missingErrors);
  validateStatusEnvelope({ status: 'none' }, 'test', noneErrors);
  assert.deepEqual(missingErrors, []);
  assert.deepEqual(noneErrors, []);
});

test('DP-031-018 Personal Dossier disablement is rejected', async () => {
  const record = await fixture('minimal-personal-file.json');
  record.sections['personal-dossier'].enabled = false;
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_MISSING_MANDATORY_DOSSIER'));
});

test('DP-031-019 unsupported subsection is rejected', async () => {
  const record = await fixture('minimal-personal-file.json');
  record.sections['secret-section'] = { enabled: true };
  const result = validatePersonalFile(record);
  assert.equal(result.valid, false);
});

test('DP-031-020 disabled subsection content is rejected', async () => {
  const record = await fixture('partially-populated-personal-file.json');
  record.sectionContent.competencies = { status: 'missing' };
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_DISABLED_SECTION_CONTENT'));
});

test('DP-031-021 enabled empty subsection remains valid', async () => {
  const record = await fixture('minimal-personal-file.json');
  record.sections['personal-history'] = { enabled: true };
  record.sectionContent['personal-history'] = {
    narrative: { status: 'missing' },
    events: { status: 'missing' }
  };
  assert.equal(validatePersonalFile(record).valid, true);
});

test('DP-031-022 Personal History supports narrative and event records', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  assert.equal(validatePersonalFile(record).valid, true);
});

test('DP-031-023 invalid partial date is rejected', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent['personal-history'].events.value[0].date = { year: 2096, month: 13, day: 40 };
  const result = validatePersonalFile(record);
  assert.ok(result.errors.some((error) => error.code.startsWith('PA_INVALID_DATE')));
});

test('DP-031-024 invalid competencies record is rejected', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent.competencies.value[0].description = '   ';
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_INVALID_TEXT'));
});

test('DP-031-025 confirmed augmentation absence differs from missing records', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  assert.equal(validatePersonalFile(record).valid, true);
  record.sectionContent.augmentations = { status: 'available', value: [] };
  assert.equal(validatePersonalFile(record).valid, true);
});

test('DP-031-026 invalid equipment quantity is rejected', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent.equipment.value[0].quantity = -1;
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_INVALID_QUANTITY'));
});

test('DP-031-027 standalone connections are valid', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  delete record.sectionContent.connections.value[0].personalFileReference;
  assert.equal(validatePersonalFile(record).valid, true);
});

test('DP-031-028 invalid connection reference identifier is rejected', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent.connections.value[0].personalFileReference = 'Bad ID';
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_INVALID_IDENTIFIER'));
});

test('DP-031-029 Personal Notes require narrative paragraphs', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent['personal-notes'].value[0].narrative = [];
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_INVALID_NARRATIVE'));
});

test('DP-031-030 photograph alternative text is required', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent.photographs.value[0].alt = '';
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_INVALID_TEXT'));
});

test('DP-031-031 invalid artwork path is rejected', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.artwork.portrait = 'C:\\private\\portrait.webp';
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_INVALID_ASSET_PATH'));
});

test('DP-031-032 missing optional artwork is valid', async () => {
  const record = await fixture('minimal-personal-file.json');
  assert.equal(validatePersonalFile(record).valid, true);
});

test('DP-031-033 unsupported Personal File schema is rejected', async () => {
  const record = await fixture('minimal-personal-file.json');
  record.schemaVersion = 99;
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_UNSUPPORTED_SCHEMA'));
});

test('DP-031-034 directory and Personal File identity consistency is validated', async () => {
  const directory = await fixture('directory-populated.json');
  const ember = await fixture('fully-populated-personal-file.json');
  ember.displayName = 'Different Name';
  const halcyon = await fixture('partially-populated-personal-file.json');
  const result = validateCrossRecordIntegrity(directory, { 'ember-test': ember, 'halcyon-test': halcyon });
  assert.ok(result.errors.some((error) => error.code === 'PA_RECORD_NAME_MISMATCH'));
});

test('DP-031-035 cross-character references must target published records', async () => {
  const directory = await fixture('directory-populated.json');
  directory.characters[1].published = false;
  const ember = await fixture('fully-populated-personal-file.json');
  const halcyon = await fixture('partially-populated-personal-file.json');
  ember.sectionContent.connections.value[0].personalFileReference = 'halcyon-test';
  const result = validateCrossRecordIntegrity(directory, { 'ember-test': ember, 'halcyon-test': halcyon });
  assert.ok(result.errors.some((error) => error.code === 'PA_UNPUBLISHED_CHARACTER_REFERENCE'));
});

test('DP-031-036 reciprocal connections do not recurse', async () => {
  const directory = await fixture('directory-populated.json');
  const ember = await fixture('fully-populated-personal-file.json');
  const halcyon = await fixture('partially-populated-personal-file.json');
  halcyon.sectionContent.connections = { status: 'available', value: [{ id: 'reverse-link', name: 'Ember Test', relationship: 'Colleague', description: 'Synthetic relationship.', personalFileReference: 'ember-test' }] };
  const result = validateCrossRecordIntegrity(directory, { 'ember-test': ember, 'halcyon-test': halcyon });
  assert.equal(result.valid, true);
});

test('DP-031-037 broken cross-character reference is rejected', async () => {
  const directory = await fixture('directory-populated.json');
  const ember = await fixture('fully-populated-personal-file.json');
  ember.sectionContent.connections.value[0].personalFileReference = 'missing-test';
  const result = validateCrossRecordIntegrity(directory, { 'ember-test': ember });
  assert.ok(result.errors.some((error) => error.code === 'PA_BROKEN_CHARACTER_REFERENCE'));
});

test('DP-031-038 validation diagnostics are stable and non-mutating', async () => {
  const record = await fixture('minimal-personal-file.json');
  const before = clone(record);
  const result = validatePersonalFile(record);
  assert.equal(result.valid, true);
  assert.deepEqual(record, before);
  assert.ok(Object.isFrozen(result));
});

test('DP-031-039 unexpected input is rejected', () => {
  assert.equal(validateDirectory(null).valid, false);
  assert.equal(validatePersonalFile([]).valid, false);
});

test('DP-031-040 whitespace-only required values are rejected', async () => {
  const record = await fixture('minimal-personal-file.json');
  record.displayName = '   ';
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_INVALID_TEXT'));
});

test('DP-031-041 invalid age type is rejected', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.identity.age = { status: 'available', value: 'old' };
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_INVALID_AGE'));
});

test('DP-031-042 invalid height measurement is rejected', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.identity.height = { status: 'available', value: { centimeters: -5 } };
  assert.ok(validatePersonalFile(record).errors.some((error) => error.code === 'PA_INVALID_HEIGHT'));
});

test('DP-031-043 system-specific extensions remain valid and TTRPG-independent', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  assert.equal(validatePersonalFile(record).valid, true);
  record.systemExtensions.properties.optionalRating = 7;
  assert.equal(validatePersonalFile(record).valid, true);
});

test('DP-031-044 combined character validation rejects malformed Personal Files', async () => {
  const directory = await fixture('directory-empty.json');
  const bad = await fixture('minimal-personal-file.json');
  bad.id = 'Bad ID';
  const result = validateCharacterData(directory, { 'bad-id': bad });
  assert.equal(result.valid, false);
});

test('DP-031-045 asset availability is optional structural verification', async () => {
  const directory = await fixture('directory-populated.json');
  const ember = await fixture('fully-populated-personal-file.json');
  const halcyon = await fixture('partially-populated-personal-file.json');
  const result = validateCrossRecordIntegrity(directory, { 'ember-test': ember, 'halcyon-test': halcyon }, { assetExists: () => false });
  assert.ok(result.errors.some((error) => error.code === 'PA_MISSING_ARTWORK'));
});

test('DP-035-001 partial dates preserve supplied components without invented values', () => {
  assert.equal(formatPartialDate({ year: 2096, month: 4 }), 'April 2096');
  assert.equal(formatPartialDate({ year: 2096 }), '2096');
  assert.equal(formatPartialDate({ month: 11, day: 8, year: 2085 }), 'November 8 2085');
});

test('DP-035-002 dossier values preserve status semantics and multiple values', () => {
  assert.equal(formatDossierValue({ status: 'available', value: ['Alpha', 'Beta'] }), 'Alpha, Beta');
  assert.equal(formatDossierValue({ status: 'available', value: { centimeters: 180 } }), '180 cm');
  assert.equal(formatDossierValue({ status: 'incomplete', value: ['Partial'] }), 'Partial — DATA INCOMPLETE');
  assert.equal(formatDossierValue({ status: 'incomplete' }), DOSSIER_STATUS_LABELS.incomplete);
  assert.equal(formatDossierValue({ status: 'missing' }), 'INFORMATION MISSING');
  assert.equal(formatDossierValue({ status: 'unknown' }), 'UNKNOWN');
  assert.equal(formatDossierValue({ status: 'withheld' }), 'WITHHELD');
  assert.equal(formatDossierValue({ status: 'none' }), 'NONE');
  assert.equal(formatDossierValue({ status: 'not-applicable' }), 'NOT APPLICABLE');
});

test('DP035-R1-001 representative synthetic dossier remains valid', async () => {
  const directory = await fixture('dp035-r1-directory.json');
  const record = await fixture('dp035-r1-mara-kestrel.json');
  assert.equal(validateDirectory(directory).valid, true);
  assert.equal(validatePersonalFile(record).valid, true);
  assert.equal(record.artwork.portrait, 'assets/datapad/characters/vespor/portrait.webp');
  assert.equal(record.identity.specializations.value.length, 3);
  assert.equal(record.identity.affiliations.value.length, 3);
  assert.equal(record.profileSummary.value.length, 3);
});

test('DP035-R2-001 structured collection ordering remains intact', async () => {
  const record = await fixture('dp035-r1-mara-kestrel.json');
  assert.deepEqual(record.identity.specializations.value, [
    'Dead-drop navigation',
    'Encrypted manifest recovery',
    'Urban counter-surveillance'
  ]);
  assert.deepEqual(record.identity.affiliations.value, [
    'Meridian Night Exchange',
    'Independent Courier Guild',
    'Kiteglass Signal Collective'
  ]);
  assert.deepEqual(record.identity.aliases.value, ['Kestrel', 'Night Ledger']);
});

test('DP0361-001 Personal History formats all approved date combinations', () => {
  assert.equal(formatPersonalHistoryDate({ year: 2048, month: 3, day: 17 }), '17 March 2048');
  assert.equal(formatPersonalHistoryDate({ year: 2048, month: 3 }), 'March 2048');
  assert.equal(formatPersonalHistoryDate({ year: 2048 }), '2048');
  assert.equal(formatPersonalHistoryDate({ month: 3, day: 17 }), '17 March');
  assert.equal(formatPersonalHistoryDate({ month: 3 }), 'March');
  assert.equal(formatPersonalHistoryDate({}), HISTORY_STATUS_LABELS.unknown);
});

test('DP0361-002 Mara Kestrel fixture provides representative Personal History data', async () => {
  const record = await fixture('dp035-r1-mara-kestrel.json');
  assert.equal(validatePersonalFile(record).valid, true);
  const history = record.sectionContent['personal-history'];
  assert.equal(history.narrative.status, 'available');
  assert.equal(history.narrative.value.length, 3);
  assert.equal(history.events.status, 'available');
  assert.equal(history.events.value.length, 5);
  assert.equal(history.events.value[0].photographs.length, 1);
  assert.equal(history.events.value[4].date.month, 5);
});

test('DP03601-001 machine schema accepts the reconciled fully populated Personal File', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  const runtime = validatePersonalFile(record);
  const machine = await validateWithPersonalFileSchema(record);
  assert.equal(runtime.valid, true, JSON.stringify(runtime.errors));
  assert.equal(machine.valid, true, JSON.stringify(machine.errors));
});

test('DP03601-002 machine schema accepts existing minimal and partial Personal Files', async () => {
  for (const name of ['minimal-personal-file.json', 'partially-populated-personal-file.json']) {
    const record = await fixture(name);
    assert.equal(validatePersonalFile(record).valid, true);
    const machine = await validateWithPersonalFileSchema(record);
    assert.equal(machine.valid, true, JSON.stringify(machine.errors));
  }
});

test('DP03601-R1-001 authoritative Personal History object remains valid', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  assert.equal(validatePersonalFile(record).valid, true);
  assert.equal((await validateWithPersonalFileSchema(record)).valid, true);
});

test('DP03601-R1-002 legacy Personal History status collection is rejected', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent['personal-history'] = { status: 'missing' };
  const runtime = validatePersonalFile(record);
  assert.ok(runtime.errors.some((error) => error.code === 'PA_LEGACY_PERSONAL_HISTORY'));
  assert.equal((await validateWithPersonalFileSchema(record)).valid, false);
});

test('DP03601-004 Personal History invalid narrative and event data are rejected by runtime', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent['personal-history'].narrative = { status: 'available', value: [''] };
  record.sectionContent['personal-history'].events.value[0].date = { month: 13 };
  const result = validatePersonalFile(record);
  assert.ok(result.errors.some((error) => error.code === 'PA_INVALID_NARRATIVE'));
  assert.ok(result.errors.some((error) => error.code === 'PA_INVALID_DATE_MONTH'));
});

test('DP03601-005 partial dates may omit unspecified year components', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent['personal-history'].events.value[0].date = { month: 5, day: 14 };
  assert.equal(validatePersonalFile(record).valid, true);
  const machine = await validateWithPersonalFileSchema(record);
  assert.equal(machine.valid, true, JSON.stringify(machine.errors));
});

test('DP03601-R1-003 approved partial-date combinations remain valid', async () => {
  const combinations = [
    { year: 2096, month: 2, day: 29 },
    { year: 2096, month: 4 },
    { year: 2096 },
    { month: 2, day: 29 },
    { month: 4 }
  ];
  for (const date of combinations) {
    const record = await fixture('fully-populated-personal-file.json');
    record.sectionContent['personal-history'].events.value[0].date = date;
    assert.equal(validatePersonalFile(record).valid, true, JSON.stringify(date));
    assert.equal((await validateWithPersonalFileSchema(record)).valid, true, JSON.stringify(date));
  }
});

test('DP03601-R1-004 unsupported partial-date combinations are rejected', async () => {
  const combinations = [{ day: 14 }, { year: 2096, day: 14 }, {}];
  for (const date of combinations) {
    const record = await fixture('fully-populated-personal-file.json');
    record.sectionContent['personal-history'].events.value[0].date = date;
    const runtime = validatePersonalFile(record);
    assert.equal(runtime.valid, false, JSON.stringify(date));
    assert.equal((await validateWithPersonalFileSchema(record)).valid, false, JSON.stringify(date));
  }
});

test('DP03601-R1-005 calendar-aware and unknown-year dates are validated', async () => {
  const invalidDates = [
    { year: 2096, month: 2, day: 30 },
    { year: 2097, month: 2, day: 29 },
    { month: 2, day: 30 },
    { month: 4, day: 31 },
    { month: 13, day: 1 },
    { year: 2096, month: 2, day: 29 }
  ];
  for (const date of invalidDates.slice(0, 5)) {
    const record = await fixture('fully-populated-personal-file.json');
    record.sectionContent['personal-history'].events.value[0].date = date;
    assert.equal(validatePersonalFile(record).valid, false, JSON.stringify(date));
  }
  for (const date of [invalidDates[5], { month: 2, day: 29 }]) {
    const record = await fixture('fully-populated-personal-file.json');
    record.sectionContent['personal-history'].events.value[0].date = date;
    assert.equal(validatePersonalFile(record).valid, true, JSON.stringify(date));
  }
});

test('DP03601-R1-006 omitted date components are preserved', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent['personal-history'].events.value[0].date = { month: 5, day: 14 };
  const date = record.sectionContent['personal-history'].events.value[0].date;
  assert.equal(Object.prototype.hasOwnProperty.call(date, 'year'), false);
  assert.equal(validatePersonalFile(record).valid, true);
  assert.deepEqual(date, { month: 5, day: 14 });
});

test('DP03601-006 detailed optional-section structures remain valid', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent.competencies.value[0].rating = { system: 'synthetic', value: 7 };
  record.sectionContent.augmentations = { status: 'available', value: [{
    id: 'synthetic-augmentation',
    name: 'Synthetic Augmentation',
    category: 'Interface',
    bodyLocation: 'Neural',
    description: 'Synthetic validation data.',
    capabilities: ['Data relay'],
    manufacturer: 'Synthetic',
    model: 'Model 1',
    condition: 'Stable',
    technicalSpecifications: { interface: 'test' }
  }] };
  record.sectionContent.equipment.value[0].technicalSpecifications = { mass: '1 kg' };
  record.sectionContent.connections.value[0].identityMark = 'assets/datapad/characters/halcyon-test/emblem.webp';
  record.sectionContent['personal-notes'].value[0].title = 'Test Note';
  record.sectionContent.photographs.value[0].date = { year: 2096 };
  assert.equal(validatePersonalFile(record).valid, true);
  const machine = await validateWithPersonalFileSchema(record);
  assert.equal(machine.valid, true, JSON.stringify(machine.errors));
});

test('DP03601-007 optional-section invalid types are rejected consistently', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent.competencies.value[0].specializations = [1];
  record.sectionContent.augmentations.value = [{
    id: 'bad-augmentation',
    name: 'Bad Augmentation',
    category: 'Interface',
    description: 'Synthetic invalid data.',
    technicalSpecifications: 'not-an-object'
  }];
  record.sectionContent.photographs.value[0].photograph = 'https://example.com/photo.webp';
  const result = validatePersonalFile(record);
  assert.ok(result.errors.some((error) => error.code === 'PA_INVALID_STRING_ARRAY'));
  assert.ok(result.errors.some((error) => error.code === 'PA_TYPE_OBJECT'));
  assert.ok(result.errors.some((error) => error.code === 'PA_INVALID_ASSET_PATH'));
});

test('DP03601-008 withheld and missing collection values remain forbidden', async () => {
  const record = await fixture('fully-populated-personal-file.json');
  record.sectionContent.equipment = { status: 'withheld', value: [] };
  record.sectionContent.photographs = { status: 'missing', value: [] };
  const result = validatePersonalFile(record);
  assert.ok(result.errors.some((error) => error.code === 'PA_STATUS_VALUE_FORBIDDEN'));
  assert.equal((await validateWithPersonalFileSchema(record)).valid, false);
});

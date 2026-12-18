import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

import {
  PersonalArchivesController,
  PERSONAL_ARCHIVES_LOADING_STATE,
  getSectionContentStatus
} from '../../js/personal-archives.js';

async function fixture(name) {
  const contents = await readFile(new URL(`../fixtures/personal-archives/${name}`, import.meta.url), 'utf8');
  return JSON.parse(contents);
}

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

test('DP-034-002 directory loading does not retrieve any individual Personal File', async () => {
  const directory = await fixture('dp034-directory.json');
  const requestedFiles = [];
  const controller = new PersonalArchivesController({
    fetchDirectory: async () => directory,
    fetchPersonalFile: async (path) => {
      requestedFiles.push(path);
      return fixture('dp034-ember-test.json');
    }
  });

  await controller.open();

  assert.equal(controller.getState().loadingState, PERSONAL_ARCHIVES_LOADING_STATE.ready);
  assert.deepEqual(requestedFiles, []);
});

test('DP-034-001 through DP-034-010 selecting one published character retrieves only its validated record', async () => {
  const directory = await fixture('dp034-directory.json');
  const record = await fixture('dp034-ember-test.json');
  const requestedFiles = [];
  const controller = new PersonalArchivesController({
    fetchDirectory: async () => directory,
    fetchPersonalFile: async (path) => {
      requestedFiles.push(path);
      return record;
    }
  });

  await controller.open();
  assert.equal(await controller.selectCharacter('ember-test', { scrollTop: 212, focusCharacterId: 'ember-test' }), true);

  const state = controller.getState();
  assert.deepEqual(requestedFiles, ['data/characters/ember-test.json']);
  assert.equal(state.archiveLocation, 'personal-file');
  assert.equal(state.selectedCharacterId, 'ember-test');
  assert.equal(state.selectedSectionId, 'personal-dossier');
  assert.equal(state.fileLoadingState, PERSONAL_ARCHIVES_LOADING_STATE.ready);
  assert.equal(state.personalFile.id, 'ember-test');
  assert.deepEqual(state.navigationHistory.map(({ location }) => location), ['directory', 'personal-file']);
});

test('DP-034-003 unpublished selections are rejected without requesting a record', async () => {
  const directory = await fixture('dp034-directory.json');
  let requested = false;
  const controller = new PersonalArchivesController({
    fetchDirectory: async () => directory,
    fetchPersonalFile: async () => {
      requested = true;
      return fixture('dp034-ember-test.json');
    }
  });

  await controller.open();
  assert.equal(await controller.selectCharacter('hidden-test'), false);
  assert.equal(requested, false);
  assert.equal(controller.getState().archiveLocation, 'directory');
});

test('DP-034-004 unsupported records and identity mismatches cannot produce a Personal File', async (t) => {
  const directory = await fixture('dp034-directory.json');
  const validRecord = await fixture('dp034-ember-test.json');

  for (const [label, invalidRecord] of [
    ['unsupported schema', { ...validRecord, schemaVersion: 99 }],
    ['identifier mismatch', { ...validRecord, id: 'archive-alpha' }],
    ['display-name mismatch', { ...validRecord, displayName: 'Not Ember' }]
  ]) {
    await t.test(label, async () => {
      const controller = new PersonalArchivesController({
        fetchDirectory: async () => directory,
        fetchPersonalFile: async () => invalidRecord
      });

      await controller.open();
      assert.equal(await controller.selectCharacter('ember-test'), false);
      assert.equal(controller.getState().fileLoadingState, PERSONAL_ARCHIVES_LOADING_STATE.error);
      assert.equal(controller.getState().fileError.title, 'INVALID PERSONAL FILE');
      assert.equal(controller.getState().personalFile, null);
    });
  }
});

test('DP-034-010 information statuses remain distinct and explicit empty collections stay available', async () => {
  const record = await fixture('dp034-ember-test.json');

  assert.equal(getSectionContentStatus(record, 'competencies'), 'available');
  assert.equal(getSectionContentStatus(record, 'augmentations'), 'none');
  assert.equal(getSectionContentStatus(record, 'equipment'), 'missing');
  assert.equal(getSectionContentStatus(record, 'connections'), 'withheld');
  assert.equal(getSectionContentStatus(record, 'personal-notes'), 'unknown');
  assert.equal(getSectionContentStatus(record, 'photographs'), 'not-applicable');
  assert.equal(getSectionContentStatus({}, 'personal-history'), 'missing');
});

test('DP03601-R1-007 Personal History status uses narrative and events only', () => {
  assert.equal(getSectionContentStatus({
    sectionContent: {
      'personal-history': {
        narrative: { status: 'available' },
        events: { status: 'missing' }
      }
    }
  }, 'personal-history'), 'incomplete');
  assert.equal(getSectionContentStatus({
    sectionContent: {
      'personal-history': { status: 'missing' }
    }
  }, 'personal-history'), 'missing');
});

test('DP-034-011 selected section changes only when the validated section is enabled', async () => {
  const directory = await fixture('dp034-directory.json');
  const records = {
    'data/characters/ember-test.json': await fixture('dp034-ember-test.json'),
    'data/characters/archive-alpha.json': await fixture('dp034-archive-alpha.json')
  };
  const controller = new PersonalArchivesController({
    fetchDirectory: async () => directory,
    fetchPersonalFile: async (path) => records[path]
  });

  await controller.open();
  await controller.selectCharacter('ember-test');
  assert.equal(controller.selectSection('photographs'), true);
  assert.equal(controller.getState().selectedSectionId, 'photographs');
  assert.equal(controller.selectSection('unknown-section'), false);

  await controller.returnToDirectory();
  await controller.selectCharacter('archive-alpha');
  assert.equal(controller.getState().selectedSectionId, 'personal-dossier');
});

test('DP-034-020 and DP-034-021 Back restores directory context and clears the previous file', async () => {
  const directory = await fixture('dp034-directory.json');
  const records = {
    'data/characters/ember-test.json': await fixture('dp034-ember-test.json'),
    'data/characters/archive-alpha.json': await fixture('dp034-archive-alpha.json')
  };
  const controller = new PersonalArchivesController({
    fetchDirectory: async () => directory,
    fetchPersonalFile: async (path) => records[path]
  });

  await controller.open();
  await controller.selectCharacter('ember-test', { scrollTop: 356, focusCharacterId: 'ember-test' });
  await controller.returnToDirectory();

  const returnedState = controller.getState();
  assert.equal(returnedState.archiveLocation, 'directory');
  assert.equal(returnedState.directoryScrollTop, 356);
  assert.equal(returnedState.directoryFocusCharacterId, 'ember-test');
  assert.equal(returnedState.selectedCharacterId, null);
  assert.equal(returnedState.personalFile, null);
  assert.deepEqual(returnedState.navigationHistory.map(({ location }) => location), ['directory']);

  await controller.selectCharacter('archive-alpha', { scrollTop: 0, focusCharacterId: 'archive-alpha' });
  const switchedState = controller.getState();
  assert.equal(switchedState.personalFile.id, 'archive-alpha');
  assert.equal(switchedState.selectedSectionId, 'personal-dossier');
  assert.equal(switchedState.directoryFocusCharacterId, 'archive-alpha');
});

test('DP-034-025 and DP-034-026 stale success and failure cannot replace the directory', async (t) => {
  const directory = await fixture('dp034-directory.json');
  const record = await fixture('dp034-ember-test.json');

  await t.test('stale success', async () => {
    const request = deferred();
    const controller = new PersonalArchivesController({
      fetchDirectory: async () => directory,
      fetchPersonalFile: () => request.promise
    });
    await controller.open();
    const selected = controller.selectCharacter('ember-test');
    controller.returnToDirectory();
    request.resolve(record);

    assert.equal(await selected, false);
    assert.equal(controller.getState().archiveLocation, 'directory');
    assert.equal(controller.getState().personalFile, null);
    assert.equal(controller.getState().error, null);
  });

  await t.test('stale failure', async () => {
    const request = deferred();
    const controller = new PersonalArchivesController({
      fetchDirectory: async () => directory,
      fetchPersonalFile: () => request.promise
    });
    await controller.open();
    const selected = controller.selectCharacter('ember-test');
    controller.returnToDirectory();
    request.reject(new Error('Obsolete synthetic failure'));

    assert.equal(await selected, false);
    assert.equal(controller.getState().archiveLocation, 'directory');
    assert.equal(controller.getState().personalFile, null);
    assert.equal(controller.getState().fileError, null);
  });
});

test('DP-034-029 JSON, retrieval and invalid-record failures remain recoverable', async (t) => {
  const directory = await fixture('dp034-directory.json');

  for (const [label, fetchPersonalFile, title] of [
    ['invalid JSON', async () => { throw new SyntaxError('Malformed synthetic JSON'); }, 'INVALID PERSONAL FILE'],
    ['unavailable record', async () => { throw new Error('Synthetic record unavailable'); }, 'PERSONAL FILE UNAVAILABLE'],
    ['invalid record', async () => ({ schemaVersion: 1 }), 'INVALID PERSONAL FILE']
  ]) {
    await t.test(label, async () => {
      const controller = new PersonalArchivesController({
        fetchDirectory: async () => directory,
        fetchPersonalFile
      });

      await controller.open();
      assert.equal(await controller.selectCharacter('ember-test'), false);
      assert.equal(controller.getState().fileLoadingState, PERSONAL_ARCHIVES_LOADING_STATE.error);
      assert.equal(controller.getState().fileError.title, title);
      assert.equal(controller.getState().personalFile, null);
      assert.equal(controller.returnToDirectory(), true);
      assert.equal(controller.getState().archiveLocation, 'directory');
    });
  }
});

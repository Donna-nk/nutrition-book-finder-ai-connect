
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BOOK_TOOLS,
  BOOKS,
  SUBJECTS,
  LEVELS,
  readMaxPages,
  searchBooks,
} from './catalog.mjs';

const titles = (found) => found.books.map((book) => book.title);

test('a numeric page limit filters books correctly', () => {
  assert.deepEqual(
    titles(searchBooks({ maxPages: 600 })),
    [
      'Advanced Nutrition and Human Metabolism',
      'Public Health Nutrition',
    ],
  );

  for (const maxPages of ['600', ' 600 ', '6e2', '600.5']) {
    assert.deepEqual(
      titles(searchBooks({ maxPages })),
      [
        'Advanced Nutrition and Human Metabolism',
        'Public Health Nutrition',
      ],
      String(maxPages),
    );
  }
});

test('books can be searched by subject', () => {
  assert.deepEqual(
    titles(searchBooks({ subject: 'Public Health Nutrition' })),
    ['Public Health Nutrition'],
  );

  assert.deepEqual(
    titles(searchBooks({ subject: 'clinical nutrition' })),
    ['Krause and Mahan’s Food and the Nutrition Care Process'],
  );
});

test('books can be searched by topic', () => {
  assert.deepEqual(
    titles(searchBooks({ topic: 'metabolism' })),
    ['Advanced Nutrition and Human Metabolism'],
  );

  assert.deepEqual(
    titles(searchBooks({ topic: 'food preservation' })),
    ['Food Science'],
  );
});

test('books can be filtered by reading level', () => {
  assert.deepEqual(
    titles(searchBooks({ level: 'Beginner' })),
    ['Understanding Nutrition'],
  );

  assert.deepEqual(
    titles(searchBooks({ level: 'Intermediate' })),
    ['Public Health Nutrition', 'Food Science'],
  );
});

test('different search filters can be combined', () => {
  assert.deepEqual(
    titles(
      searchBooks({
        subject: 'Public Health Nutrition',
        level: 'Intermediate',
        maxPages: 500,
      }),
    ),
    ['Public Health Nutrition'],
  );
});

test('no page limit, or a null limit, finds books of any length', () => {
  assert.equal(searchBooks({}).books.length, BOOKS.length);
  assert.equal(searchBooks({ maxPages: null }).books.length, BOOKS.length);
});

test('an invalid page limit returns a helpful error', () => {
  for (const maxPages of [
    '300 pages',
    'abc',
    '',
    true,
    [300],
    'Infinity',
    Number.NaN,
    { pages: 300 },
  ]) {
    const found = searchBooks({ maxPages });
    assert.ok('error' in found, JSON.stringify(maxPages));
    assert.match(found.error, /^maxPages must be a number of pages/);
  }

  assert.equal(
    readMaxPages('300 pages').error,
    'maxPages must be a number of pages, such as 300, or left out. It was "300 pages".',
  );
});

test('the search tool describes its nutrition search features', () => {
  assert.match(BOOK_TOOLS[0].description, /nutrition/i);
  assert.match(BOOK_TOOLS[0].description, /With no arguments/i);

  assert.ok(SUBJECTS.includes('Human Nutrition'));
  assert.ok(LEVELS.includes('Beginner'));

  assert.deepEqual(titles(searchBooks({})), BOOKS.map((book) => book.title));
});

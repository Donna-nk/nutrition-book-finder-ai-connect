// Nutrition and Food Science book catalogue and MCP search tool.

export const BOOKS = [
  {
    title: 'Understanding Nutrition',
    author: 'Eleanor Noss Whitney and Sharon Rady Rolfes',
    subject: 'Human Nutrition',
    topics: ['macronutrients', 'micronutrients', 'diet', 'nutrition fundamentals'],
    level: 'Beginner',
    pages: 720,
  },
  {
    title: 'Advanced Nutrition and Human Metabolism',
    author: 'Sareen S. Gropper and Jack L. Smith',
    subject: 'Nutritional Biochemistry',
    topics: ['metabolism', 'enzymes', 'vitamins', 'minerals', 'biochemistry'],
    level: 'Advanced',
    pages: 600,
  },
  {
    title: 'Krause and Mahan’s Food and the Nutrition Care Process',
    author: 'Janice L. Raymond and Kelly Morrow',
    subject: 'Clinical Nutrition',
    topics: ['nutrition assessment', 'medical nutrition therapy', 'diet planning'],
    level: 'Advanced',
    pages: 1200,
  },
  {
    title: 'Public Health Nutrition',
    author: 'Michael J. Gibney and colleagues',
    subject: 'Public Health Nutrition',
    topics: ['community nutrition', 'nutrition policy', 'food security'],
    level: 'Intermediate',
    pages: 400,
  },
  {
    title: 'Food Science',
    author: 'Norman N. Potter and Joseph H. Hotchkiss',
    subject: 'Food Science',
    topics: ['food processing', 'food preservation', 'food chemistry'],
    level: 'Intermediate',
    pages: 608,
  },
];

export const SUBJECTS = [
  ...new Set(BOOKS.map((book) => book.subject)),
].sort();

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const LONGEST_BOOK = Math.max(...BOOKS.map((book) => book.pages));

export const SEARCH_BOOKS = 'search_books';

export const BOOK_TOOLS = [
  {
    name: SEARCH_BOOKS,
    description:
      'Find nutrition, dietetics and food science books by subject, topic, reading level and maximum page length. With no arguments, list every book.',
    inputSchema: {
      type: 'object',
      properties: {
        subject: {
          type: 'string',
          enum: SUBJECTS,
          description: 'The subject area of interest. Leave out for any subject.',
        },
        topic: {
          type: 'string',
          description: 'A specific nutrition or food science topic to search for.',
        },
        level: {
          type: 'string',
          enum: LEVELS,
          description: 'The preferred reading level. Leave out for any level.',
        },
        maxPages: {
          type: 'number',
          maximum: LONGEST_BOOK,
          description: 'The maximum number of pages. Leave out for any length.',
        },
      },
    },
    annotations: { readOnlyHint: true },
  },
];

export function readMaxPages(value) {
  if (value === undefined || value === null) {
    return { maxPages: Infinity };
  }

  const number =
    typeof value === 'string' && value.trim() !== ''
      ? Number(value)
      : value;

  if (typeof number === 'number' && Number.isFinite(number)) {
    return { maxPages: number };
  }

  return {
    error: `maxPages must be a number of pages, such as 300, or left out. It was ${JSON.stringify(value)}.`,
  };
}

export function searchBooks(args = {}) {
  const limit = readMaxPages(args.maxPages);

  if ('error' in limit) {
    return limit;
  }

  const subject =
    typeof args.subject === 'string' ? args.subject.toLowerCase() : null;

  const topic =
    typeof args.topic === 'string' ? args.topic.toLowerCase().trim() : null;

  const level =
    typeof args.level === 'string' ? args.level.toLowerCase() : null;

  return {
    books: BOOKS.filter((book) => {
      const matchesSubject =
        !subject || book.subject.toLowerCase() === subject;

      const matchesTopic =
        !topic ||
        book.topics.some((item) =>
          item.toLowerCase().includes(topic)
        );

      const matchesLevel =
        !level || book.level.toLowerCase() === level;

      return (
        matchesSubject &&
        matchesTopic &&
        matchesLevel &&
        book.pages <= limit.maxPages
      );
    }),
  };
}

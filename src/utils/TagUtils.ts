// src/utils/tagUtils.ts

export const getTagClass = (tag: string): string => {
  const normalizedTag = tag.toLowerCase().replace(/\s+/g, '-') as keyof typeof tagClassMap
  return tagClassMap[normalizedTag] || 'tag-default'
}

const tagClassMap = {
  api: 'tag-api',
  'getting-started': 'tag-getting-started',
  guide: 'tag-guide',
  javascript: 'tag-javascript',
  typescript: 'tag-typescript',
  framework: 'tag-framework',
  laravel: 'tag-laravel',
  php: 'tag-php',
  'node-js': 'tag-node-js',
  python: 'tag-python',
  dart: 'tag-dart',
  flutter: 'tag-flutter',
} satisfies Record<string, string>

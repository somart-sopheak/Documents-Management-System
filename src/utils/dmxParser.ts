import { CodeQuestionBlock, ContentBlock, ContentType, TableBlock } from './ModuleType'

type BlockWithAdditionalProps = ContentBlock & Record<string, unknown>

function createEmptyBlock(type: ContentType): BlockWithAdditionalProps {
  switch (type) {
    case 'header':
      return { type, level: 1, content: '' }
    case 'paragraph':
      return { type, content: '' }
    case 'list':
      return { type, items: [] }
    case 'code':
      return { type, language: 'other', code: '' }
    case 'mcq':
      return { type, question: '', options: [], correctAnswer: '' }
    case 'true_false':
      return { type, question: '', correctAnswer: false }
    case 'code_question':
      return { type, question: '', codeSnippet: '', language: 'other', correctAnswer: '' }
    case 'table':
      return { type, headers: [], rows: [] }
    default:
      throw new Error(`Unknown block type: ${type}`)
  }
}

export function parseDMX(dmxContent: string): ContentBlock[] {
  const lines = dmxContent.split('\n')
  const blocks: ContentBlock[] = []
  let currentBlock: BlockWithAdditionalProps | null = null

  for (const line of lines) {
    if (!line.trim()) continue

    const blockStartMatch = line.match(/^\[(\w+)(?:\s+(.*))?\]$/)
    if (blockStartMatch) {
      if (currentBlock) {
        blocks.push(currentBlock)
      }

      const blockType = blockStartMatch[1] as ContentType
      currentBlock = createEmptyBlock(blockType)

      // Parse attributes
      const attributes = blockStartMatch[2] || ''
      const attrRegex = /(\w+)=([^\s]+)/g
      let attrMatch
      while ((attrMatch = attrRegex.exec(attributes)) !== null) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const [_, key, value] = attrMatch
        if (!currentBlock) continue

        switch (key) {
          case 'level':
            if (currentBlock.type === 'header') {
              currentBlock.level = parseInt(value) as 1 | 2 | 3
            }
            break
          case 'language':
            if (currentBlock.type === 'code' || currentBlock.type === 'code_question') {
              currentBlock.language = value as 'javascript' | 'python' | 'html' | 'css' | 'other'
            }
            break
          case 'ordered':
            if (currentBlock.type === 'list') {
              currentBlock.ordered = value === 'true'
            }
            break
          default:
            ;(currentBlock as Record<string, unknown>)[key] = value
        }
      }
      continue
    }

    if (!currentBlock) continue

    // Content accumulation logic remains the same...
    switch (currentBlock.type) {
      case 'header':
        currentBlock.content += line + '\n'
        break
      case 'paragraph':
        currentBlock.content += line + '\n'
        break
      case 'list':
        if (line.startsWith('- ')) {
          currentBlock.items.push(line.substring(2))
        }
        break
      case 'code':
        currentBlock.code += line + '\n'
        break
      case 'mcq':
        if (line.startsWith('* ')) {
          const optionText = line.substring(2)
          if (optionText.includes('[correct]')) {
            currentBlock.correctAnswer = String.fromCharCode(65 + currentBlock.options.length)
            currentBlock.options.push(optionText.replace(' [correct]', ''))
          } else {
            currentBlock.options.push(optionText)
          }
        }
        break
      case 'true_false':
        if (line.startsWith('While ')) {
          currentBlock.explanation = line
        }
        break
      case 'code_question':
        if (line.startsWith('```starter')) {
          ;(currentBlock as CodeQuestionBlock).starterCode = ''
        } else if (line.startsWith('```solution')) {
          ;(currentBlock as CodeQuestionBlock).solution = ''
        } else if (line.startsWith('```')) {
          // Skip delimiter lines
        } else if ((currentBlock as CodeQuestionBlock).starterCode !== undefined) {
          ;(currentBlock as CodeQuestionBlock).starterCode += line + '\n'
        } else if ((currentBlock as CodeQuestionBlock).solution !== undefined) {
          ;(currentBlock as CodeQuestionBlock).solution += line + '\n'
        } else {
          ;(currentBlock as CodeQuestionBlock).question =
            ((currentBlock as CodeQuestionBlock).question || '') + line + '\n'
        }
        break
      case 'table':
        if (!(currentBlock as TableBlock).headers) {
          const headerMatch = line.match(/^\|(.+)\|$/)
          if (headerMatch) {
            ;(currentBlock as TableBlock).headers = headerMatch[1]
              .split('|')
              .map((h) => h.trim())
              .filter((h) => h)
          }
        } else if (!(currentBlock as TableBlock).rows) {
          ;(currentBlock as TableBlock).rows = []
        } else {
          const rowMatch = line.match(/^\|(.+)\|$/)
          if (rowMatch) {
            ;(currentBlock as TableBlock).rows.push(
              rowMatch[1].split('|').map((cell) => cell.trim())
            )
          }
        }
        break
    }
  }

  if (currentBlock) {
    blocks.push(currentBlock)
  }

  return blocks
}

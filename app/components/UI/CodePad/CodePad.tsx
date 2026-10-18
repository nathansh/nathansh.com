import { LuGitBranch } from 'react-icons/lu';
import CodeLines from './CodeLines';
import styles from './CodePad.module.scss';

// One pass, one regex: each alternative is a token class. Anything unmatched (names,
// whitespace) passes through as plain text.
const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|(\b(?:const|export default)\b)|(\b[A-Za-z_]\w*(?=\())|(\b[A-Za-z_]\w*(?=:))|([{}[\](),;:=])/g;

// Class for each capture group above, in order
const KINDS = ['comment', 'string', 'num', 'keyword', 'call', 'key', 'punct'];

const highlight = (line: string) => {
  const nodes: React.ReactNode[] = [];
  let last = 0;

  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    const kind =
      KINDS[match.slice(1).findIndex((group) => group !== undefined)];

    if (index > last) nodes.push(line.slice(last, index));
    nodes.push(
      <span key={index} className={styles[kind]}>
        {match[0]}
      </span>,
    );
    last = index + match[0].length;
  }

  if (last < line.length) nodes.push(line.slice(last));
  return nodes;
};

type CodePadProps = {
  code: string;
  filename: string;
  // the git branch shown at the right of the title bar
  branch: string;
  // 1-based line the blinking caret sits at the end of
  caretLine: number;
  // shown at the right of the footer; can carry icons
  footer: React.ReactNode;
};

const CodePad = ({
  code,
  filename,
  branch,
  caretLine,
  footer,
}: CodePadProps) => {
  const lines = code.split('\n');

  return (
    <aside className={styles.panel} aria-label="Profile source">
      {/* The bar and the code share a wrapper so the sticky bar comes to rest above the
          footer instead of riding over it */}
      <div className={styles.body}>
        <div className={styles.bar}>
          <div className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span className={styles.file}>{filename}</span>
          <span className={styles.branch}>
            <LuGitBranch aria-hidden="true" />
            {branch}
          </span>
        </div>

        <CodeLines lines={lines.map(highlight)} caretLine={caretLine} />
      </div>

      <div className={styles.foot}>
        <span>ts · {lines.length} lines</span>
        <span>{footer}</span>
      </div>
    </aside>
  );
};

export default CodePad;

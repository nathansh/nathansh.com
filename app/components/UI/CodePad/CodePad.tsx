import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import dracula from 'react-syntax-highlighter/dist/esm/styles/prism/dracula';
import js from 'react-syntax-highlighter/dist/esm/languages/prism/javascript';
import styles from './CodePad.module.scss';

SyntaxHighlighter.registerLanguage('javascript', js);

type CodePadProps = {
  code: string;
};

const CodePad = ({ code }: CodePadProps) => {
  return (
    <div className={styles.codePad}>
      <SyntaxHighlighter
        showLineNumbers
        language="javascript"
        wrapLines
        wrapLongLines
        style={dracula}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodePad;

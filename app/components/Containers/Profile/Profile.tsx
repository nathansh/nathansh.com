import Container from '@/components/Layout/Container';

const Profile = () => {
  return (
    <Container isNarrow noPadding>
      <pre
        style={{
          color: 'var(--dracula-comment)',
          whiteSpace: 'pre',
          fontFamily: 'monospace',
        }}
      >
        {`
// Profile Skills Object
const skills = {
  /*
    ____             __ _ _      
  |  _ \\ _ __ ___  / _(_) | ___ 
  | |_) | '__/ _ \\| |_| | |/ _ \\
  |  __/| | | (_) |  _| | |  __/
  |_|   |_|  \\___/|_| |_|_|\\___|
                                
  {
    frontend: [React, TypeScript, CSS],
    ...
  }
                                
  < Code, FHBH (for humans by humans) />
  */
        };`}
      </pre>
    </Container>
  );
};

export default Profile;

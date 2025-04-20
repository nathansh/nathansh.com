import Container from '@/components/Layout/Section';
import CodePad from '@/components/UI/CodePad';
import profileObject from './profileObject';

const Profile = () => {
  return (
    <Container isNarrow>
      <CodePad code={profileObject} />
    </Container>
  );
};

export default Profile;

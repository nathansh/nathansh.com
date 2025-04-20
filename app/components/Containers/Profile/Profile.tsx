import Container from '@/components/Layout/Container';
import CodePad from '@/components/UI/CodePad';
import profileObject from './profileObject';

const Profile = () => {
  return (
    <Container isNarrow noPadding>
      <CodePad code={profileObject} />
    </Container>
  );
};

export default Profile;

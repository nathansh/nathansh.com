import styles from './Hero.module.scss';
import clsx from 'clsx';

import Container from '@/components/Layout/Container';
import Avatar from '@/components/UI/Avatar';
import Intro from '@/components/UI/Intro';

const Hero = () => {
  return (
    <Container>
      <div className={clsx(styles.hero)}>
        <Avatar className={clsx(styles.avatar)} />
        <Intro />
      </div>
    </Container>
  );
};

export default Hero;

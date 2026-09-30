import clsx from 'clsx';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

import styles from './ContactMethods.module.scss';

export const EMAIL = 'hello@nathansh.com';

const methods = [
  {
    key: 'email',
    href: `mailto:${EMAIL}`,
    icon: FaEnvelope,
    button: EMAIL,
    plain: null,
  },
  {
    key: 'github',
    href: 'https://github.com/nathansh',
    icon: FaGithub,
    button: 'GitHub',
    plain: 'github.com/nathansh',
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/nathanshubertharbison/',
    icon: FaLinkedin,
    button: 'LinkedIn',
    plain: 'linkedin.com/in/nathanshubertharbison',
  },
] as const;

type ContactMethodsProps = {
  // buttons: the hero row, email first and emphasised
  // links: the contact section, profiles only (the email has its own copy box)
  variant: 'buttons' | 'links';
  className?: string;
};

const ContactMethods = ({ variant, className }: ContactMethodsProps) => {
  const shown =
    variant === 'buttons'
      ? methods
      : methods.filter((method) => method.plain !== null);

  return (
    <div
      className={clsx(styles[variant], className)}
      data-snap={variant === 'buttons' ? 28 : undefined}
    >
      {shown.map(({ key, href, icon: Icon, button, plain }) => (
        <a
          key={key}
          href={href}
          className={clsx(styles.item, {
            [styles.key]: variant === 'buttons' && key === 'email',
          })}
          {...(key !== 'email' && {
            target: '_blank',
            rel: 'noopener noreferrer',
          })}
        >
          <Icon className={styles.icon} aria-hidden="true" />
          {variant === 'buttons' ? button : plain}
        </a>
      ))}
    </div>
  );
};

export default ContactMethods;

import ContactMethods from '@/components/UI/ContactMethods';
import style from './ContactShortcuts.module.scss';

const ContactShortcuts = () => {
  return (
    <div className={style.contactShortcuts}>
      <ContactMethods layout="vertical" hasLabels={false} />
    </div>
  );
};

export default ContactShortcuts;

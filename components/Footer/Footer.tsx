// app/components/Footer/Footer.tsx

import css from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Dmytro Kitseliuk</p>
          <p>
            Contact us:{' '}
            <a href="mailto:dima_kitseliuk@ukr.net">dima_kitseliuk@ukr.net</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

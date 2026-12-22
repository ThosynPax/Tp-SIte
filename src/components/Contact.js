import React from 'react';
import '../App.css';
import useSEO from '../hooks/useSEO';
import LabContact from './lab/LabContact';

const Contact = () => {
  useSEO({
    title: 'Contact | Thosyn Pax',
    description:
      'Get in touch with Thosyn Pax and The Product Lab for product architecture, teaching, sponsorship, and collaboration.',
  });

  return (
    <main
      className="site-body"
      style={{
        marginTop: 0,
        paddingTop: 0,
        backgroundColor: '#ffffff',
        color: '#111111',
      }}
    >
      <LabContact />
    </main>
  );
};

export default Contact;

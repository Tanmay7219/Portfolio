import { useState } from 'react';
import { ArrowUpRight, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { profile } from '../data/portfolio.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const update = event => setForm(prev => ({ ...prev, [event.target.name]: event.target.value }));
  const submit = event => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Hello Tanmay,\n\n${form.message}\n\nRegards,\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${profile.email}`; }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionTitle eyebrow="Get in touch" title="Have an opportunity or idea?" description="I’m open to entry-level opportunities, internships, and conversations about software development." />
        <div className="contact-grid">
          <div className="contact-copy reveal">
            <p className="contact-lead">Let’s build something useful.</p>
            <p className="muted-copy">For opportunities, project discussions, or collaboration, feel free to reach out through email or phone.</p>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><span className="contact-detail-icon"><Mail size={17} /></span><span><small>EMAIL</small><strong>{profile.email}</strong></span><ArrowUpRight size={16} /></a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}><span className="contact-detail-icon"><Phone size={17} /></span><span><small>PHONE</small><strong>{profile.phone}</strong></span><ArrowUpRight size={16} /></a>
              <div><span className="contact-detail-icon"><MapPin size={17} /></span><span><small>LOCATION</small><strong>{profile.location}</strong></span></div>
            </div>
            <button className="copy-email" onClick={copyEmail}><Copy size={15} /> {copied ? 'Email copied' : 'Copy email address'}</button>
          </div>
          <form className="contact-form reveal" onSubmit={submit}>
            <div className="form-heading"><span>WRITE A MESSAGE</span><Send size={18} /></div>
            <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Enter your name" required /></label>
            <label>Your email<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
            <label>Message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me about the opportunity or idea..." rows="5" required /></label>
            <button className="btn btn-primary submit-btn" type="submit">Prepare email <ArrowUpRight size={16} /></button>
            <p className="form-note">This form opens your email app with the message filled in. It does not send data to a server.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

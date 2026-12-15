import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SocialLinks } from '../components/home/Hero';
import { profile } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copy email address', profile.email);
    }
  }
  return <section id="contact" className="band">
    <div className="frame split">
      <div><h2>Get in touch</h2><SocialLinks /></div>
      <div>
        <div className="contact-email">
          <a href={'mailto:' + profile.email}>{profile.email}</a>
          <button onClick={copy} aria-label="Copy email address">{copied ? <Check size={19}/> : <Copy size={19}/>}</button>
          <span className="sr-only" role="status">{copied && 'Email copied'}</span>
        </div>
        <p>Have an embedded systems role, a PCB design question, or a project in mind? I’d love to hear from you.</p>
        <Link className="text-link" to="/contact">Write a message <ArrowUpRight size={17} /></Link>
      </div>
    </div>
  </section>;
}

export function ContactPage() {
  function compose(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject')));
    const body = encodeURIComponent([data.get('message'), '', data.get('name'), data.get('email')].join('\n'));
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body;
  }
  return <div className="portfolio subpage">
    <div className="frame split">
      <div>
        <h1>Get in touch</h1>
        <a className="text-link" href={'mailto:' + profile.email}>{profile.email}</a>
        <SocialLinks />
      </div>
      <form className="contact-form" onSubmit={compose}>
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Reply email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Subject<input name="subject" required /></label>
        <label>Message<textarea name="message" rows={5} required /></label>
        <button className="solid"><Mail size={18} /> Open email draft</button>
        <p>Review and send your message in your email app.</p>
      </form>
    </div>
  </div>;
}

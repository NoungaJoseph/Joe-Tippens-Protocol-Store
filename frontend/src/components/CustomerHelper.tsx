import { useState, type FormEvent } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { API_URL } from '../config/api';

const CustomerHelper = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject: 'Website chat inquiry', message }),
      });
      if (!response.ok) throw new Error('Support request failed');
      setStatus('sent');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="support-chat">
      {open && (
        <section className="support-chat-panel" aria-label="Contact customer support">
          <header className="support-chat-header">
            <div className="support-chat-avatar" aria-hidden="true"><MessageCircle size={21} strokeWidth={2.2} /></div>
            <div className="support-chat-heading">
              <h2>How can we help?</h2>
              <p><span className="support-chat-online" aria-hidden="true" /> PureProtocol customer care</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close support chat"><X size={19} /></button>
          </header>
          <div className="support-chat-body">
            {status === 'sent' ? (
              <div className="support-chat-success" role="status">
                <strong>Thanks, {name}.</strong>
                <p>Your message has been sent. We’ll reply to {email} by email.</p>
                <button type="button" onClick={() => setStatus('idle')}>Send another message</button>
              </div>
            ) : (
              <>
                <p className="support-chat-prompt">Need something? Tell us how we can help.</p>
                <form onSubmit={submit} className="support-chat-form">
                  <label>Name<input required maxLength={100} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} /></label>
                  <label>Email<input required type="email" maxLength={254} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
                  <label>Message<textarea required maxLength={4000} rows={3} value={message} onChange={(event) => setMessage(event.target.value)} /></label>
                  {status === 'error' && <p className="support-chat-error" role="alert">Couldn’t send your message. Please try again.</p>}
                  <button type="submit" disabled={status === 'sending'}><Send size={16} />{status === 'sending' ? 'Sending…' : 'Send message'}</button>
                </form>
              </>
            )}
          </div>
          <p className="support-chat-compose">Replies are sent to your email address.</p>
        </section>
      )}
      <button className="support-chat-launcher" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Close customer support' : 'Open customer support'}>
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        <span>{open ? 'Close' : 'Need help?'}</span>
      </button>
    </div>
  );
};

export default CustomerHelper;

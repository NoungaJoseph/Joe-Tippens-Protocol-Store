import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Headphones, PackageSearch, Search, Truck, X } from 'lucide-react';

const DISPLAY_TIME = 10_000;
const BETWEEN_MESSAGES = 15_000;
const FIRST_MESSAGE_DELAY = 7_000;

const messages = [
  {
    eyebrow: 'Find what you need',
    title: 'Looking for a specific product?',
    text: 'Browse the full catalog and use the search and category filters to narrow the results.',
    action: 'Search the catalog',
    to: '/all-pills',
    icon: Search,
  },
  {
    eyebrow: 'Order updates',
    title: 'Already placed an order?',
    text: 'Keep your order details nearby and visit the tracking page for the latest delivery information.',
    action: 'Track my order',
    to: '/track-order',
    icon: PackageSearch,
  },
  {
    eyebrow: 'Delivery guide',
    title: 'Have a shipping question?',
    text: 'Review delivery information and what to expect before completing your purchase.',
    action: 'View shipping policy',
    to: '/shipping-policy',
    icon: Truck,
  },
  {
    eyebrow: 'Customer support',
    title: 'Need help choosing your next step?',
    text: 'Send the support team your question and they will help you find the right store information.',
    action: 'Contact support',
    to: '/contact',
    icon: Headphones,
  },
];

const CustomerHelper = () => {
  const { pathname } = useLocation();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const displayTimer = useRef<number | undefined>(undefined);
  const nextTimer = useRef<number | undefined>(undefined);

  const clearDisplayTimer = () => window.clearTimeout(displayTimer.current);

  const scheduleNext = (delay = BETWEEN_MESSAGES) => {
    window.clearTimeout(nextTimer.current);
    nextTimer.current = window.setTimeout(() => setVisible(true), delay);
  };

  const close = () => {
    setVisible(false);
    setIndex((current) => (current + 1) % messages.length);
    scheduleNext();
  };

  useEffect(() => {
    scheduleNext(FIRST_MESSAGE_DELAY);
    return () => window.clearTimeout(nextTimer.current);
  }, []);

  useEffect(() => {
    if (!visible) return;
    clearDisplayTimer();
    displayTimer.current = window.setTimeout(close, DISPLAY_TIME);
    return clearDisplayTimer;
  }, [visible, index]);

  useEffect(() => {
    setVisible(false);
  }, [pathname]);

  if (!visible) return null;
  const message = messages[index];
  const Icon = message.icon;

  return (
    <aside
      className="customer-helper"
      role="status"
      aria-live="polite"
      aria-label="Helpful store suggestion"
      onMouseEnter={clearDisplayTimer}
      onMouseLeave={() => { displayTimer.current = window.setTimeout(close, DISPLAY_TIME); }}
      onFocus={clearDisplayTimer}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) displayTimer.current = window.setTimeout(close, DISPLAY_TIME);
      }}
    >
      <button type="button" className="customer-helper-close" onClick={close} aria-label="Close suggestion">
        <X size={18} aria-hidden="true" />
      </button>
      <div className="customer-helper-icon" aria-hidden="true"><Icon size={23} /></div>
      <div>
        <p className="customer-helper-eyebrow">{message.eyebrow}</p>
        <h2>{message.title}</h2>
        <p className="customer-helper-copy">{message.text}</p>
        <Link to={message.to} className="customer-helper-action" onClick={close}>{message.action} <span aria-hidden="true">→</span></Link>
      </div>
      <div className="customer-helper-progress" aria-hidden="true" />
    </aside>
  );
};

export default CustomerHelper;

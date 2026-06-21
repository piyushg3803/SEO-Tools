'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import './Testimonial.css';

const features = [
  {
    dot: 'green',
    title: 'Zero Clutter Interface',
    desc: 'Designed with a "Quiet Workspace" philosophy to maximize your focus.',
  },
  {
    dot: 'red',
    title: 'Privacy-First Execution',
    desc: 'Your text never leaves your browser. All analysis happens locally.',
  },
  {
    dot: 'blue',
    title: 'Editorial-Grade Speed',
    desc: 'Optimized for large documents with real-time feedback loops.',
  },
];

const testimonials = [
  {
    quote: 'Toolmint transformed how we audit our technical documentation. The interface is remarkably quiet and the performance is unmatched in the browser space.',
    name: 'Sara Jenkins',
    role: 'Lead Editor, TechWise',
    avatar: 'SJ',
  },
  {
    quote: 'The SEO tools on Toolmint save me hours every week. The keyword density checker and meta tag generator are incredibly accurate and fast.',
    name: 'Arjun Mehta',
    role: 'Digital Marketing Manager, BrightPath Solutions',
    avatar: 'AM',
  },
  {
    quote: 'As a freelance developer, I rely on Toolmint daily for JSON formatting and HTML minification. Clean UI, zero distractions, just results.',
    name: 'Priya Sharma',
    role: 'Full-Stack Developer, Freelance',
    avatar: 'PS',
  },
];

export default function Testimonial() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef({ startX: 0, currentX: 0 });

  const next = useCallback(() => {
    setActive(prev => (prev + 1) % testimonials.length);
  }, []);

  // Autoplay
  useEffect(() => {
    if (paused || dragging) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, dragging, next]);

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    setDragging(true);
    dragRef.current.startX = e.clientX;
    dragRef.current.currentX = e.clientX;
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    dragRef.current.currentX = e.clientX;
  };

  const handleMouseUp = () => {
    if (!dragging) return;
    const diff = dragRef.current.startX - dragRef.current.currentX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setActive(prev => (prev + 1) % testimonials.length);
      } else {
        setActive(prev => (prev - 1 + testimonials.length) % testimonials.length);
      }
    }
    setDragging(false);
  };

  // Touch drag handlers
  const handleTouchStart = (e) => {
    dragRef.current.startX = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    dragRef.current.currentX = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = dragRef.current.startX - dragRef.current.currentX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setActive(prev => (prev + 1) % testimonials.length);
      } else {
        setActive(prev => (prev - 1 + testimonials.length) % testimonials.length);
      }
    }
  };

  const t = testimonials[active];

  return (
    <section className="testimonial-section" id="about">
      <div className="container testimonial-inner">
        {/* Features */}
        <div className="features-block">
          <h2>The Editor&apos;s Choice for Precision.</h2>
          {features.map(f => (
            <div className="feature-item" key={f.title}>
              <span className={`feature-dot ${f.dot}`}></span>
              <div className="feature-text">
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Carousel - drag to scroll, autoplay, no arrows/dots */}
        <div
          className="testimonial-carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => { setPaused(false); handleMouseUp(); }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ cursor: dragging ? 'grabbing' : 'grab', userSelect: 'none' }}
        >
          <div className="testimonial-card" key={active}>
            <div className="card-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p className="testimonial-quote">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">{t.avatar}</div>
              <div className="author-info">
                <h5>{t.name}</h5>
                <p>{t.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import WebWhiteboard from './WebWhiteboard';
import GrammyLLM from './GrammyLLM';
import BillSplitter from './BillSplitter';
import SportsTalk from './SportsTalk';
import PosterDesigns from './PosterDesigns';
import './App.css';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('About Me');
  const [activeProject, setActiveProject] = useState(null);

  const codingProjects = [
    { label: 'Grammy LLM' },
    { label: 'Web Whiteboard' },
    { label: 'Bill Splitter' },
    { label: 'Sports Talk AI' },
  ];

  const designProjects = [
    { label: 'Posters Designs' },
  ];

  const handleProjectClick = (label) => {
    setActiveProject(label);
    setActiveSection(label);
  };

  const renderContent = () => {
    if (activeProject === 'Web Whiteboard') return <WebWhiteboard />;
    if (activeProject === 'Grammy LLM') return <GrammyLLM />;
    if (activeProject === 'Bill Splitter') return <BillSplitter />;
    if (activeProject === 'Sports Talk AI') return <SportsTalk />;
    if (activeProject === 'Posters Designs') return <PosterDesigns />;

    return (
      <div className="about-content" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Top: avatar + title + bio */}
        <div className="about-top">
          <div className="avatar-frame">
            <img src="/avatar.png" alt="David pixel avatar" className="avatar-img" />
          </div>
          <div className="about-text">
            <h1 className="about-title">About Me</h1>
            <div className="title-underline"></div>
            <p>
              Hello! My name is David J. Ortiz and this is my portfolio website. I
              am currently a senior studying Computer Science at Syracuse
              University, also working as an IT Student Consultant. After college, I
              will be continuing my career in computer science as a Technology
              Analyst as a part of DTCC's EDGE Program. Click around to learn
              more about me and my projects!
            </p>
          </div>
        </div>

        {/* Bottom: link icon cards */}
        <div className="link-icons">
          <a
            href="https://github.com/davidortiz2587"
            target="_blank"
            rel="noopener noreferrer"
            className="link-card"
          >
            <div className="link-icon-wrapper github">
              <svg viewBox="0 0 98 96" xmlns="http://www.w3.org/2000/svg" className="link-svg">
                <path fillRule="evenodd" clipRule="evenodd"
                  d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="link-label">GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/david-jack-ortiz/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-card"
          >
            <div className="link-icon-wrapper linkedin">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="link-svg">
                <path
                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="link-label">LinkedIn</span>
          </a>

          <a
            href="/David%20J.%20Ortiz%20-%20Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="link-card"
          >
            <div className="link-icon-wrapper resume">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="link-svg">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="14,2 14,8 20,8"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="16" y1="13" x2="8" y2="13"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="16" y1="17" x2="8" y2="17"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="link-label">Resume</span>
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="portfolio-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-logo-wrapper">
          <button
            className="sidebar-logo-btn"
            onClick={() => {
              setActiveSection('About Me');
              setActiveProject(null);
            }}
            aria-label="Home"
          >
            <img src="/personal_logo.png" alt="Home logo" className="sidebar-logo-img" />
          </button>
        </div>
        <div className="sidebar-group">
          <button className="category-btn">Coding Projects</button>
          <ul className="project-list">
            {codingProjects.map((p) => (
              <li key={p.label}>
                <button
                  className={`project-item ${activeSection === p.label ? 'active' : ''}`}
                  onClick={() => handleProjectClick(p.label)}
                >
                  {p.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-group">
          <button className="category-btn">Design Projects</button>
          <ul className="project-list">
            {designProjects.map((p) => (
              <li key={p.label}>
                <button
                  className={`project-item ${activeSection === p.label ? 'active' : ''}`}
                  onClick={() => handleProjectClick(p.label)}
                >
                  {p.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dark panel */}
      <div className="main-content">
        <div className="dark-panel">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

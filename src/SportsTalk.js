import React from 'react';

export default function SportsTalk() {
  return (
    <div className="about-content">
      <div className="about-header">
        <h1 className="about-title">Sports Talk AI</h1>
        <div className="title-underline"></div>
      </div>

      <div className="demo-video">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="whiteboard-demo"
          controls
          onError={(e) => console.error('Video error:', e)}>
            
          <source src={`${process.env.PUBLIC_URL}/sports_demo.mov`} type="video/quicktime"/>
          <source src={`${process.env.PUBLIC_URL}/sports_demo.mov`} type="video/mp4"/>
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="sports-overview">
        <p>
          Sports Talk AI is an interactive web app that lets users pick a sport and catch up on what's
          happening through an AI-powered interface. Right now it covers American Football, Basketball,
          and Hockey &mdash; making it easy to walk into a conversation with friends actually knowing what's going on.
          Click <a href="#" className="inline-link">here</a> to try it out yourself!
        </p>
      </div>

      <div className="tech-blocks">
        <div className="tech-block">
          <div className="tech-image-wrapper tech-image-dark">
            <img 
              src={`${process.env.PUBLIC_URL}/gemini_logo.png`} 
              alt="Google Gemini logo" 
              className="tech-image"
            />
          </div>
          <div className="tech-text">
            <h3 className="tech-heading">Powered by Gemini</h3>
            <p>
              The brains of the app run on the Google Gemini API. When a user picks a sport, the selection
              is fed into a carefully prompt-engineered request that asks Gemini to surface recent news,
              scores, and storylines, then return them as a tight, readable summary. I built and iterated
              on the prompts inside Google AI Studio before wiring everything into the live app.
            </p>
          </div>
        </div>

        <div className="tech-block tech-block-reverse">
          <div className="tech-image-wrapper tech-image-dark">
            <img 
              src={`${process.env.PUBLIC_URL}/react_logo.png`} 
              alt="React logo" 
              className="tech-image"
            />
          </div>
          <div className="tech-text">
            <h3 className="tech-heading">Built in React</h3>
            <p>
              This was a "vibe coded" project. AI Studio gave me the base scaffolding, and I took it
              from there. I rebuilt the UI in React and styled it from scratch with custom CSS to match
              the look and feel I wanted, turning a generic starter into something that actually feels
              like mine.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

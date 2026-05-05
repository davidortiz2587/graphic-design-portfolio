import React from 'react';

export default function WebWhiteboard() {
  return (
    <div className="about-content">
      <div className="about-header">
        <h1 className="about-title">Web Whiteboard</h1>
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
            
          <source src={`${process.env.PUBLIC_URL}/whiteboard_demo.mov`} type="video/quicktime"/>
          <source src={`${process.env.PUBLIC_URL}/whiteboard_demo.mov`} type="video/mp4"/>
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="intro-text whiteboard-intro">
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
          <p>
            A web-based whiteboard application that allows users to draw on a virtual canvas without having to 
            worry about complex tools, setting up an account, or downloading software. Perfect for quick sketches, 
            written out math problems, and annotating images that can be uploaded to the canvas.
          </p>
          <a href="https://davidortiz2587.github.io/web-whiteboard/" target="_blank" rel="noopener noreferrer">
            <button className="access-button">access here</button>
          </a>
        </div>
      </div>

      <div className="tech-stack-section">
        <div className="tech-stack-header">
          <h2 className="tech-stack-title">Tech Stack Used</h2>
          <div className="tech-stack-underline"></div>
        </div>

        <div className="tech-stack-rows">
          <div className="tech-row">
            <div className="tech-row-logo">
              <img 
                src={`${process.env.PUBLIC_URL}/js_logo.png`} 
                alt="JavaScript logo" 
                className="tech-logo-img"
              />
            </div>
            <div className="tech-row-arrow tech-arrow-right">›</div>
            <div className="tech-row-text">
              Functions such as stroke(), lineTo(), and drawImage() were used from different APIs to achieve drawing and erasing on the whiteboard.
            </div>
          </div>

          <div className="tech-row tech-row-reverse">
            <div className="tech-row-logo">
              <img 
                src={`${process.env.PUBLIC_URL}/html5_logo.png`} 
                alt="HTML5 logo" 
                className="tech-logo-img"
              />
            </div>
            <div className="tech-row-arrow tech-arrow-left">‹</div>
            <div className="tech-row-text tech-row-text-right">
              Handled APIs such as the Canvas 2D API and the HTML5 Canvas API. Also, handled image file uploading for custom backgrounds to annotate.
            </div>
          </div>

          <div className="tech-row">
            <div className="tech-row-logo">
              <img 
                src={`${process.env.PUBLIC_URL}/css3_logo.png`} 
                alt="CSS3 logo" 
                className="tech-logo-img"
              />
            </div>
            <div className="tech-row-arrow tech-arrow-right">›</div>
            <div className="tech-row-text">
              Designed and sized everything in CSS files, also handled color picking for the pen and background color.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
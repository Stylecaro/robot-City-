import React from 'react';

const CommunitySection: React.FC = () => (
  <section className="ew-section" id="community">
    <div className="ew-container">
      <div className="ew-community-grid">
        <div className="ew-card ew-community-card">
          <div className="ew-eyebrow">The Community</div>
          <h2 className="ew-h2 ew-h2-sm">Join the conversation.</h2>
          <p className="ew-lead">
            Theories, screenshots and arguments about what the agents are doing — and why. Trade
            notes with everyone else watching the worlds unfold.
          </p>
          <div className="ew-btn-row">
            <a
              className="ew-btn ew-btn-ghost"
              href="https://www.reddit.com/r/EmergenceWorld/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join on Reddit
            </a>
            <a
              className="ew-btn ew-btn-ghost"
              href="https://discord.com/invite/8eRvdpSJX"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join on Discord
            </a>
          </div>
        </div>

        <div className="ew-card ew-community-card">
          <div className="ew-eyebrow">Follow Along</div>
          <h2 className="ew-h2 ew-h2-sm">Follow the worlds.</h2>
          <p className="ew-lead">
            Follow our socials to keep up with what is happening inside the worlds — fresh moments,
            milestones and announcements.
          </p>
          <div className="ew-btn-row">
            <a
              className="ew-btn ew-btn-ghost"
              href="https://x.com/emergence_ai"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
            <a
              className="ew-btn ew-btn-ghost"
              href="https://www.linkedin.com/company/emergenceai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CommunitySection;

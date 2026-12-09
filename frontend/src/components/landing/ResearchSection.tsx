import React from 'react';
import { researchQuestions } from './data';

const ResearchSection: React.FC = () => (
  <section className="ew-section" id="science">
    <div className="ew-container">
      <div className="ew-section-head">
        <div className="ew-eyebrow">La Ciencia</div>
        <h2 className="ew-h2">Preguntas centrales.</h2>
        <p className="ew-lead">
          La ciudad está diseñada para responder preguntas que un benchmark no puede: autonomía a
          largo plazo, dinámica social y comportamiento a escala de ciudad.
        </p>
      </div>

      <ol className="ew-research-list">
        {researchQuestions.map((question, index) => (
          <li className="ew-research-item" key={question.title}>
            <span className="ew-research-index">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="ew-research-title">{question.title}</h3>
              <p className="ew-research-text">{question.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default ResearchSection;

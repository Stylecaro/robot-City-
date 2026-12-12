import React from 'react';
import { researchQuestions } from './data';

const ResearchSection: React.FC = () => (
  <section className="ew-section" id="science">
    <div className="ew-container">
      <div className="ew-section-head">
        <div className="ew-eyebrow">La Ciencia</div>
        <h2 className="ew-h2">Líneas de investigación.</h2>
        <p className="ew-lead">
          Diez campos de investigación —IA, robótica, nanotecnología, computación cuántica,
          biotecnología y más— con laboratorios propios, equipamiento especializado y proyectos que
          avanzan por fases hasta el prototipo.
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

import React from 'react';
import TechGrid from './TechGrid';
import { citizens, researchQuestions, robots } from './data';

const ArrowRight: React.FC = () => (
  <svg className="ewx-arrow" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const stats = [
  { value: String(robots.length).padStart(2, '0'), label: 'Tipos de robots' },
  { value: String(citizens.length).padStart(2, '0'), label: 'Ciudadanos' },
  { value: String(researchQuestions.length).padStart(2, '0'), label: 'Líneas de I+D' },
  { value: '24/7', label: 'Operación' },
];

const ticker = [
  'Red de agentes sincronizada',
  '06 tipos de robots operativos',
  '10 ciudadanos con memoria persistente',
  'Centros de datos distribuidos',
  'Investigación aplicada en curso',
  'Acceso al mundo 3D abierto',
];

const Hero: React.FC = () => (
  <section className="ewx-hero" id="home">
    <div className="ewx-backdrop" aria-hidden="true">
      <TechGrid />
      <span className="ewx-scanlines" />
      <span className="ewx-vignette" />
    </div>

    <div className="ewx-frame" aria-hidden="true">
      <span className="ewx-corner ewx-corner-tl" />
      <span className="ewx-corner ewx-corner-tr" />
      <span className="ewx-corner ewx-corner-bl" />
      <span className="ewx-corner ewx-corner-br" />
      <span className="ewx-rail ewx-rail-left">Sector 00 · Nodo central</span>
      <span className="ewx-rail ewx-rail-right">Sistema activo · v1.0</span>
    </div>

    <div className="ewx-inner">
      <div className="ewx-copy">
        <span className="ewx-badge">
          <span className="ewx-led" />
          Nodo central · en línea
        </span>

        <h1 className="ewx-title">
          <span className="ewx-title-row">Ciudad</span>
          <span className="ewx-title-row ewx-title-row-accent">Robot</span>
        </h1>

        <p className="ewx-kicker">Metaverso autónomo</p>

        <p className="ewx-sub">
          Una red de robots que trabajan, aprenden y escriben su memoria en centros de datos
          propios. Cada edificio procesa; cada agente decide.
        </p>

        <div className="ewx-actions">
          <a
            className="ewx-btn ewx-btn-primary"
            href="/mundo.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Entrar al mundo
            <ArrowRight />
          </a>
          <a className="ewx-btn ewx-btn-ghost" href="#worlds">
            Explorar sectores
          </a>
        </div>

        <dl className="ewx-stats">
          {stats.map((stat) => (
            <div className="ewx-stat" key={stat.label}>
              <dd>{stat.value}</dd>
              <dt>{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <aside className="ewx-console" aria-label="Estado del nodo central">
        <div className="ewx-console-head">
          <span className="ewx-console-id">Nodo-01 · centro de datos</span>
          <span className="ewx-console-status">
            <span className="ewx-led" />
            Sincronizado
          </span>
        </div>

        <div className="ewx-visual">
          <span className="ewx-ring ewx-ring-outer" />
          <span className="ewx-ring ewx-ring-inner" />
          <span className="ewx-reticle" />
          <img
            className="ewx-bot"
            src="/images/bots/guardbot.webp"
            alt="GuardBot, el robot de seguridad de Ciudad Robot"
          />
          <span className="ewx-sweep" />
          <span className="ewx-visual-tag">GuardBot · patrulla</span>
        </div>

        <ul className="ewx-nodes">
          {robots.map((robot) => (
            <li className="ewx-node" key={robot.name} style={{ ['--accent' as string]: robot.accent }}>
              <span className="ewx-node-dot" />
              <span className="ewx-node-main">
                <span className="ewx-node-name">{robot.name}</span>
                <span className="ewx-node-role">{robot.role}</span>
              </span>
              <span className="ewx-node-state">online</span>
            </li>
          ))}
        </ul>

        <div className="ewx-console-foot">
          <span>Memoria</span>
          <span className="ewx-meter">
            <span />
          </span>
          <span className="ewx-console-val">1 284</span>
        </div>
      </aside>
    </div>

    <div className="ewx-ticker" aria-hidden="true">
      <div className="ewx-ticker-track">
        {[0, 1].map((group) => (
          <div className="ewx-ticker-group" key={group}>
            {ticker.map((item) => (
              <span className="ewx-ticker-item" key={`${group}-${item}`}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Hero;

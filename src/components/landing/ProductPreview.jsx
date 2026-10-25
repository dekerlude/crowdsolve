import { useState } from 'react';
import Icon from '../common/Icon';

const stages = ['Reported', 'Under Review', 'In Progress', 'Resolved'];
const actions = ['Report this issue', 'Review report', 'Start repair', 'Mark resolved'];
const updates = ['Report added', 'Admin is reviewing', 'Repair is underway', 'Neighbors notified'];

// This walkthrough only changes its own state, never real community data.
export default function ProductPreview() {
  const [stage, setStage] = useState(-1);
  const resolved = stage === 3;

  return (
    <div className={'lp-demo ' + (resolved ? 'is-resolved' : '')}>
      <div className="lp-demo-top">
        <span><Icon name="pin" size={14} /> Your neighborhood</span>
        <span className="lp-example-label">Interactive example</span>
      </div>

      <div className="lp-neighborhood">
        <svg viewBox="0 0 560 270" role="img" aria-label={resolved ? 'Neighborhood with a repaired, glowing streetlight' : 'Neighborhood with a streetlight that needs repair'}>
          <defs>
            <pattern id="landing-windows" width="27" height="30" patternUnits="userSpaceOnUse">
              <rect x="8" y="6" width="11" height="16" rx="2" fill="#CCB499" />
              <path d="M13.5 6v16" stroke="#EBEFEE" strokeWidth="1.3" />
            </pattern>
          </defs>
          <ellipse cx="282" cy="244" rx="224" ry="15" fill="#4A413C" opacity=".06" />
          <path d="M65 211 282 149 507 211 289 266Z" fill="#CCB499" />
          <path d="m65 211 224 55v-8L65 202Z" fill="#BCA387" />
          <path d="m289 266 218-55v-9l-218 56Z" fill="#C8906D" />
          <path d="m88 207 194-50 200 50-193 47Z" fill="#EBEFEE" />
          <path d="m118 215 165-46 168 47" fill="none" stroke="#D5D9D4" strokeWidth="13" />
          <path d="m120 215 164-46 167 47" fill="none" stroke="#FAF8F4" strokeWidth="1.8" strokeDasharray="7 7" />

          <g className="lp-building-back">
            <path d="m259 75 74-18 56 27-75 20Z" fill="#CCB499" />
            <path d="m259 75 55 29v95l-55-27Z" fill="#C8906D" />
            <path d="m314 104 75-20v95l-75 20Z" fill="#BB6C43" />
            <path d="M271 93v60m16-52v59m16-51v58" stroke="#EBEFEE" strokeWidth="7" opacity=".65" />
            <path d="m329 117 46-12m-46 35 46-12m-46 35 46-12" stroke="#CCB499" strokeWidth="9" />
            <path d="m263 71 70-18 51 25-70 19Z" fill="#E3D5C5" />
            <path d="m276 69 51-12 37 18-50 13Z" fill="#4A413C" opacity=".12" />
          </g>

          <g className="lp-building-front">
            <path d="m135 99 78-22 65 33-80 25Z" fill="#E5D6C3" />
            <path d="m135 99 63 36v90l-63-32Z" fill="#CCB499" />
            <path d="m198 135 80-25v92l-80 23Z" fill="#F7F4EF" />
            <path d="m139 94 74-21 61 31-76 25Z" fill="#F7F4EF" />
            <path d="m154 92 58-15 43 23-57 16Z" fill="#C8906D" />
            <path d="M148 118v61m19-51v62m18-51v59" stroke="#4A413C" strokeWidth="8" opacity=".55" />
            <path d="m210 146 55-17v57l-55 18Z" fill="url(#landing-windows)" />
            <path d="m222 218 0-25 15-4v24" fill="#4A413C" />
            <path d="m126 188 72 37 90-27" fill="none" stroke="#B59A7D" strokeWidth="3" />
          </g>

          <g className="lp-tree">
            <path d="M411 190v29" stroke="#4A413C" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="411" cy="175" rx="22" ry="28" fill="#CCB499" />
            <ellipse cx="403" cy="172" rx="15" ry="22" fill="#B5A68F" />
          </g>
          <g className="lp-tree lp-tree-small">
            <path d="M106 179v25" stroke="#4A413C" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="106" cy="165" rx="17" ry="24" fill="#C8906D" />
            <ellipse cx="100" cy="161" rx="12" ry="19" fill="#D5AD8B" />
          </g>

          <ellipse className="lp-lamp-glow" cx="354" cy="223" rx="30" ry="10" fill="#F3D6A1" />
          <path d="M353 222v-70q0-12 12-12h9" fill="none" stroke="#4A413C" strokeWidth="4" strokeLinecap="round" />
          <path d="m365 144 18 0-3-7h-12Z" fill={resolved ? '#BB6C43' : '#4A413C'} />
          <circle className="lp-lamp-glow" cx="374" cy="147" r="14" fill="#F6D599" opacity=".65" />
          <path className="lp-lamp-glow" d="m367 148-26 75h65l-25-75" fill="#F3D6A1" opacity=".2" />
          <path d="m302 235 22-6m-21 11 22-6" stroke="#BB6C43" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="lp-map-label"><span /> Rajpura, Punjab</span>
        <div className="lp-map-pin"><Icon name={resolved ? 'check' : 'issues'} size={18} /></div>
        {stage >= 0 && <div key={stage} className="lp-map-notification" role="status"><Icon name={resolved ? 'check' : 'bell'} size={14} />{updates[stage]}</div>}
      </div>

      <div className="lp-demo-report">
        <div className="lp-demo-report-heading">
          <span className="lp-demo-icon"><Icon name="sun" size={22} /></span>
          <div><span className="lp-overline">PARK LANE · ELECTRICITY</span><h3>{resolved ? 'A brighter walk home.' : 'Streetlight not working'}</h3></div>
          {resolved && <span className="lp-solved-seal"><Icon name="check" size={17} /></span>}
        </div>
        <ol className="lp-report-steps" aria-label="Example issue progress">
          {stages.map((label, index) => (
            <li key={label} className={index <= stage ? 'is-complete' : ''} aria-current={index === stage ? 'step' : undefined}>
              <span>{index <= stage ? <Icon name="check" size={11} /> : index + 1}</span>
              <small>{label}</small>
            </li>
          ))}
        </ol>
        <div className="lp-demo-actions">
          <span>{resolved ? 'That’s how progress happens.' : 'Tap through the journey.'}</span>
          <button type="button" className="lp-button lp-button-small" onClick={() => setStage(resolved ? -1 : stage + 1)}>
            {resolved ? 'Try again' : actions[stage + 1]}<Icon name={resolved ? 'plus' : 'arrow'} size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

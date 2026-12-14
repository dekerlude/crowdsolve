import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon';

const features = [
  { label: 'Community', icon: 'community', title: 'Say hello. Lend a hand.', copy: 'Ideas, questions, and everyday conversations with your neighbors.', action: 'Meet your community', to: '/community' },
  { label: 'Events', icon: 'events', title: 'Good plans. Close to home.', copy: 'Find a local event and let everyone know you’re joining.', action: 'Explore events', to: '/events' },
  { label: 'Polls', icon: 'polls', title: 'Your voice counts.', copy: 'Help choose what happens next. One person, one vote.', action: 'Explore polls', to: '/polls' },
  { label: 'Updates', icon: 'bell', title: 'Know what’s happening.', copy: 'Official notices and issue updates, all in one place.', action: 'Read community updates', to: '/updates' },
  { label: 'Admin', icon: 'shield', title: 'See it. Sort it.', copy: 'Manage content, change issue status, and spot what needs attention.', action: 'Open admin access', to: '/admin-signup' }
];

export default function FeatureExplorer({ user }) {
  const [selected, setSelected] = useState(0);
  const [liked, setLiked] = useState(false);
  const [joined, setJoined] = useState(false);
  const [vote, setVote] = useState(null);
  const [read, setRead] = useState(false);
  const [openOnly, setOpenOnly] = useState(false);
  const feature = features[selected];
  const adminLink = user ? (user.role === 'Admin' ? '/admin' : '/login') : '/admin-signup';
  const votes = [24 + (vote === 0 ? 1 : 0), 16 + (vote === 1 ? 1 : 0)];
  const totalVotes = votes[0] + votes[1];

  // Follow the usual keyboard controls for a horizontal tab list.
  const switchWithKeyboard = (event, index) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % features.length;
    else if (event.key === 'ArrowLeft') next = (index + features.length - 1) % features.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = features.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    document.getElementById('feature-tab-' + next)?.focus();
  };

  return (
    <div className="lp-explorer">
      <div className="lp-feature-tabs" role="tablist" aria-label="Explore CrowdSolve features">
        {features.map((item, index) => (
          <button type="button" key={item.label} id={'feature-tab-' + index} role="tab"
            aria-selected={selected === index} aria-controls="feature-panel"
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={event => switchWithKeyboard(event, index)}>
            <Icon name={item.icon} size={20} /><span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="lp-feature-panel" id="feature-panel" role="tabpanel" aria-labelledby={'feature-tab-' + selected} tabIndex={0}>
        <div className="lp-feature-copy" key={feature.label}>
          <span className="lp-feature-icon"><Icon name={feature.icon} size={29} /></span>
          <h3>{feature.title}</h3>
          <p>{feature.copy}</p>
          <Link to={selected === 4 ? adminLink : feature.to}>{feature.action}<Icon name="arrow" size={17} /></Link>
        </div>

        <div className="lp-feature-playground">
          <span className="lp-example-label">A little preview. Give it a try.</span>
          <div className="lp-example-content" key={feature.label}>
            {selected === 0 && (
              <div className="lp-sample-post">
                <div className="lp-sample-person"><span className="lp-initial">N</span><div><strong>Your neighbor</strong><small>Community board</small></div><Icon name="chat" size={18} /></div>
                <p>Park cleanup this Sunday?<br />A little help goes a long way.</p>
                <div className="lp-post-visual" aria-hidden="true"><Icon name="leaf" size={46} /><span>Little actions.<br /><em>Big difference.</em></span><Icon name="sun" size={29} /></div>
                <button type="button" className={'lp-demo-toggle ' + (liked ? 'is-selected' : '')} aria-pressed={liked} onClick={() => setLiked(!liked)}><Icon name="heart" size={18} />{liked ? 'You and 12 neighbors like this' : '12 neighbors like this'}<span>{liked ? 'Liked' : 'Like'}</span></button>
              </div>
            )}
            {selected === 1 && (
              <div className="lp-sample-event">
                <div className="lp-event-picture" aria-hidden="true"><span>SUN<strong>09:00</strong></span><Icon name="leaf" size={88} /><i /></div>
                <h4>A greener Sunday.</h4>
                <p><Icon name="pin" size={14} />Central garden · Community cleanup</p>
                <button type="button" className={'lp-demo-toggle ' + (joined ? 'is-selected' : '')} aria-pressed={joined} onClick={() => setJoined(!joined)}><Icon name={joined ? 'check' : 'plus'} size={18} />{joined ? 'You’re interested!' : 'Count me in'}<span>{joined ? '19' : '18'} interested</span></button>
              </div>
            )}
            {selected === 2 && (
              <div className="lp-sample-poll">
                <span className="lp-overline">HAVE YOUR SAY</span>
                <h4>Our next community event?</h4>
                {['A neighborhood cleanup', 'An evening of music'].map((option, index) => (
                  <button type="button" key={option} className={'lp-vote-option ' + (vote === index ? 'is-selected' : '')} disabled={vote !== null} onClick={() => setVote(index)}>
                    <span>{vote === index && <Icon name="check" size={14} />}{option}</span>
                    {vote === null ? <i /> : <strong>{Math.round(votes[index] * 100 / totalVotes)}%</strong>}
                    {vote !== null && <span className="lp-vote-fill" style={{ width: (votes[index] * 100 / totalVotes) + '%' }} />}
                  </button>
                ))}
                <div className="lp-poll-feedback" aria-live="polite"><span>{vote === null ? 'Pick an option to see the results.' : 'Your sample vote is counted.'}</span>{vote !== null && <button type="button" onClick={() => setVote(null)}>Reset</button>}</div>
              </div>
            )}
            {selected === 3 && (
              <div className="lp-sample-notice">
                <div className="lp-notice-header"><span className="lp-feature-icon"><Icon name="updates" size={25} /></span><span className="lp-notice-status">{read ? 'All caught up' : '1 unread'}</span></div>
                <span className="lp-overline">COMMUNITY DESK</span>
                <h4>Our park is ready.</h4>
                <p>The walking path is repaired.<br />See you on your evening walk.</p>
                <button type="button" className={'lp-demo-toggle ' + (read ? 'is-selected' : '')} aria-pressed={read} onClick={() => setRead(!read)}><Icon name={read ? 'check' : 'bell'} size={18} />{read ? 'Marked as read' : 'Mark as read'}<Icon name="arrow" size={16} /></button>
              </div>
            )}
            {selected === 4 && (
              <div className="lp-sample-admin">
                <div className="lp-chart-heading"><h4>Issues at a glance</h4><span>{openOnly ? 'Open' : 'All'}</span></div>
                <div className="lp-sample-bars" aria-label={openOnly ? 'Example open issues: Water 4, Lighting 2, Maintenance 3' : 'Example issues: Water 8, Lighting 5, Maintenance 6'}>
                  {['Water', 'Lighting', 'Maintenance'].map((category, index) => (
                    <div key={category}><span className="lp-chart-track"><i style={{ height: ((openOnly ? [4, 2, 3] : [8, 5, 6])[index] * 11) + '%' }}><strong>{(openOnly ? [4, 2, 3] : [8, 5, 6])[index]}</strong></i></span><small>{category}</small></div>
                  ))}
                </div>
                <button type="button" className={'lp-demo-toggle ' + (openOnly ? 'is-selected' : '')} aria-pressed={openOnly} onClick={() => setOpenOnly(!openOnly)}><Icon name="issues" size={17} />{openOnly ? 'Show all issues' : 'Show open issues'}<Icon name="arrow" size={16} /></button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

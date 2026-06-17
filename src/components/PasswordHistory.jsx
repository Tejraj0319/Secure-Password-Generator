import PasswordCard from './PasswordCard';

/**
 * Displays the last 3 generated passwords (session-only, no localStorage)
 */
function PasswordHistory({ history, onCopy }) {
  const slots = [0, 1, 2];

  return (
    <section className="section history" aria-labelledby="history-title">
      <div className="container">
        <div className="section__header">
          <h2 id="history-title" className="section__title">
            Password History
          </h2>
          <p className="section__subtitle">
            Last 3 manually generated passwords (resets on page refresh)
          </p>
        </div>

        <div className="glass-card history__card">
          {history.length === 0 ? (
            <p className="history__empty" role="status">
              No passwords generated yet. Create one above to see history here.
            </p>
          ) : (
            <div className="history__list">
              {slots.map((slot) => (
                history[slot] ? (
                  <PasswordCard
                    key={`history-${slot}-${history[slot]}`}
                    password={history[slot]}
                    index={slot}
                    onCopy={onCopy}
                    label={`History ${slot + 1}`}
                  />
                ) : null
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default PasswordHistory;

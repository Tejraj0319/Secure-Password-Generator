const SECURITY_TIPS = [
  'Use unique passwords for every account.',
  'Never reuse passwords across different services.',
  'Use at least 12 characters for better security.',
  'Enable two-factor authentication whenever possible.',
  'Store passwords in a trusted password manager.',
  'Avoid personal information in your passwords.',
];

/**
 * Security tips section with best-practice guidance
 */
function SecurityTips() {
  return (
    <section className="section tips" aria-labelledby="tips-title">
      <div className="container">
        <div className="section__header">
          <h2 id="tips-title" className="section__title">
            Security Tips
          </h2>
          <p className="section__subtitle">
            Follow these practices to keep your accounts safe
          </p>
        </div>

        <div className="glass-card tips__card">
          <ul className="tips__list">
            {SECURITY_TIPS.map((tip) => (
              <li key={tip} className="tips__item">
                <span className="tips__check" aria-hidden="true">✓</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default SecurityTips;

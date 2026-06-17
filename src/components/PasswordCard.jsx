/**
 * Reusable password display card with copy button
 */
function PasswordCard({ password, index, onCopy, label }) {
  const handleCopy = async () => {
    if (!password) return;

    try {
      await navigator.clipboard.writeText(password);
      onCopy('Password copied to clipboard!');
    } catch {
      onCopy('Failed to copy password. Please try again.', 'error');
    }
  };

  const displayLabel = label || (index !== undefined ? `Password ${index + 1}` : 'Password');

  return (
    <div className="password-card">
      <div className="password-card__header">
        <span className="password-card__label">{displayLabel}</span>
        <span className="password-card__count" aria-label={`${password?.length || 0} characters`}>
          {password?.length || 0} chars
        </span>
      </div>
      <div className="password-card__body">
        <output
          className="password-card__value"
          htmlFor="password-options"
          aria-live="polite"
        >
          {password || '—'}
        </output>
        <button
          type="button"
          className="password-card__copy btn btn--icon"
          onClick={handleCopy}
          disabled={!password}
          aria-label={`Copy ${displayLabel} to clipboard`}
          title="Copy to clipboard"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
            <path
              d="M5 15V5a2 2 0 0 1 2-2h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default PasswordCard;

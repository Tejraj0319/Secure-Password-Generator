import { calculateEntropy, getStrengthFromEntropy } from '../utils/passwordUtils';

/**
 * Password strength indicator with label and animated progress bar
 */
function StrengthMeter({ password, options }) {
  const entropy = calculateEntropy(password, options);
  const strength = getStrengthFromEntropy(entropy);

  const strengthClass = `strength-meter__value--level-${strength.level}`;

  if (!password) {
    return (
      <div className="strength-meter strength-meter--empty" aria-label="Password strength not available">
        <div className="strength-meter__header">
          <span className="strength-meter__label">Strength</span>
          <span className="strength-meter__value strength-meter__value--none">—</span>
        </div>
        <div
          className="strength-meter__track"
          role="progressbar"
          aria-valuenow={0}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Password strength"
        >
          <div className="strength-meter__fill strength-meter__fill--none" style={{ width: '0%' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="strength-meter">
      <div className="strength-meter__header">
        <span className="strength-meter__label">Strength</span>
        <span className={`strength-meter__value ${strengthClass}`}>{strength.label}</span>
      </div>
      <div
        className="strength-meter__track"
        role="progressbar"
        aria-valuenow={strength.percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Password strength: ${strength.label}`}
      >
        <div
          className={`strength-meter__fill strength-meter__fill--level-${strength.level}`}
          style={{ width: `${strength.percentage}%` }}
        />
      </div>
    </div>
  );
}

export default StrengthMeter;

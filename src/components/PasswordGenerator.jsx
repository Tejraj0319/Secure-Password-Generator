import { useState } from 'react';
import StrengthMeter from './StrengthMeter';
import PasswordCard from './PasswordCard';
import {
  DEFAULT_OPTIONS,
  generatePassword,
  generateMultiplePasswords,
  calculateEntropy,
  hasValidOptions,
} from '../utils/passwordUtils';

const CHECKBOX_OPTIONS = [
  { key: 'uppercase', label: 'Uppercase letters', hint: 'A–Z' },
  { key: 'lowercase', label: 'Lowercase letters', hint: 'a–z' },
  { key: 'numbers', label: 'Numbers', hint: '0–9' },
  { key: 'symbols', label: 'Symbols', hint: '!@#$%...' },
  { key: 'excludeSimilar', label: 'Exclude similar characters', hint: 'I, l, 1, O, 0' },
];

/**
 * Main password generator with controls, display, and multi-password section
 */
function PasswordGenerator({ onPasswordGenerated, onCopy }) {
  const [options, setOptions] = useState({ ...DEFAULT_OPTIONS });
  const [password, setPassword] = useState('');
  const [multiplePasswords, setMultiplePasswords] = useState([]);
  const [error, setError] = useState('');

  const generate = () => {
    if (!hasValidOptions(options)) {
      setError('Select at least one character type.');
      return;
    }

    setError('');
    const newPassword = generatePassword(options);
    setPassword(newPassword);
    onPasswordGenerated(newPassword);
  };

  const generateThree = () => {
    if (!hasValidOptions(options)) {
      setError('Select at least one character type.');
      setMultiplePasswords([]);
      return;
    }

    setError('');
    const passwords = generateMultiplePasswords(options, 3);
    setMultiplePasswords(passwords);
    onPasswordGenerated(passwords);
  };

  const handleReset = () => {
    setOptions({ ...DEFAULT_OPTIONS });
    setPassword('');
    setMultiplePasswords([]);
    setError('');
  };

  const handleOptionChange = (key) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleLengthChange = (e) => {
    setOptions((prev) => ({ ...prev, length: Number(e.target.value) }));
  };

  const handleCopyMain = async () => {
    if (!password) return;

    try {
      await navigator.clipboard.writeText(password);
      onCopy('Password copied to clipboard!');
    } catch {
      onCopy('Failed to copy password. Please try again.', 'error');
    }
  };

  const entropy = calculateEntropy(password, options);

  return (
    <>
      <section className="section generator" aria-labelledby="generator-title">
        <div className="container">
          <div className="glass-card generator__card">
            <h2 id="generator-title" className="generator__title sr-only">
              Password Generator
            </h2>

            <form
              id="password-options"
              className="generator__form"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Password generation options"
            >
              {/* Length Slider */}
              <div className="generator__field">
                <div className="generator__field-header">
                  <label htmlFor="password-length" className="generator__label">
                    Password Length
                  </label>
                  <span className="generator__length-value" aria-live="polite">
                    {options.length}
                  </span>
                </div>
                <input
                  type="range"
                  id="password-length"
                  className="generator__slider"
                  min={8}
                  max={64}
                  value={options.length}
                  onChange={handleLengthChange}
                  aria-valuemin={8}
                  aria-valuemax={64}
                  aria-valuenow={options.length}
                  aria-label={`Password length: ${options.length} characters`}
                />
                <div className="generator__slider-labels">
                  <span>8</span>
                  <span>64</span>
                </div>
              </div>

              {/* Character Options */}
              <fieldset className="generator__fieldset">
                <legend className="generator__legend">Character Options</legend>
                <div className="generator__checkboxes">
                  {CHECKBOX_OPTIONS.map(({ key, label, hint }) => (
                    <label key={key} className="checkbox">
                      <input
                        type="checkbox"
                        className="checkbox__input"
                        checked={options[key]}
                        onChange={() => handleOptionChange(key)}
                        aria-describedby={`hint-${key}`}
                      />
                      <span className="checkbox__box" aria-hidden="true" />
                      <span className="checkbox__content">
                        <span className="checkbox__label">{label}</span>
                        <span id={`hint-${key}`} className="checkbox__hint">{hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {error && (
                <p className="generator__error" role="alert">
                  {error}
                </p>
              )}

              {/* Password Display */}
              <div className="generator__output">
                <div className="generator__output-header">
                  <span className="generator__output-label">Generated Password</span>
                  <span className="generator__char-count" aria-label={`${password.length} characters`}>
                    {password.length} characters
                  </span>
                </div>
                <div className="generator__password-row">
                  <output
                    className="generator__password"
                    htmlFor="password-options password-length"
                    aria-live="polite"
                    aria-label="Generated password"
                  >
                    {password || 'Configure options and generate'}
                  </output>
                  <button
                    type="button"
                    className="btn btn--primary generator__copy"
                    onClick={handleCopyMain}
                    disabled={!password}
                    aria-label="Copy password to clipboard"
                  >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="btn__icon">
                      <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
                      <path d="M5 15V5a2 2 0 0 1 2-2h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    Copy
                  </button>
                </div>
              </div>

              {/* Strength & Entropy */}
              <div className="generator__metrics">
                <StrengthMeter password={password} options={options} />
                <div className="generator__entropy">
                  <span className="generator__entropy-label">Entropy</span>
                  <span className="generator__entropy-value" aria-label={`${entropy} bits of entropy`}>
                    {entropy} <small>bits</small>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="generator__actions">
                <button
                  type="button"
                  className="btn btn--primary btn--large"
                  onClick={generate}
                  aria-label="Generate new password"
                >
                  Generate Password
                </button>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={handleReset}
                  aria-label="Reset all options to default values"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Multiple Passwords Section */}
      <section className="section multiple" aria-labelledby="multiple-title">
        <div className="container">
          <div className="section__header">
            <h2 id="multiple-title" className="section__title">
              Generate 3 Passwords
            </h2>
            <p className="section__subtitle">
              Create multiple unique passwords at once
            </p>
          </div>

          <div className="glass-card multiple__card">
            <button
              type="button"
              className="btn btn--primary btn--large multiple__generate"
              onClick={generateThree}
              aria-label="Generate three passwords at once"
            >
              Generate 3 Passwords
            </button>

            {multiplePasswords.length > 0 && (
              <div className="multiple__list">
                {multiplePasswords.map((pwd, index) => (
                  <PasswordCard
                    key={`multi-${index}-${pwd}`}
                    password={pwd}
                    index={index}
                    onCopy={onCopy}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default PasswordGenerator;

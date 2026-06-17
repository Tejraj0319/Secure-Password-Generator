/**
 * Character sets for password generation
 */
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{}|;:,.<>?';

/** Characters excluded when "Exclude similar" is enabled */
const SIMILAR_CHARS = new Set(['I', 'l', '1', 'O', '0']);

export const DEFAULT_OPTIONS = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeSimilar: false,
};

/**
 * Build the character pool based on selected options
 * @param {Object} options - Password generation options
 * @returns {string} Available characters
 */
export function buildCharset(options) {
  let charset = '';

  if (options.uppercase) charset += UPPERCASE;
  if (options.lowercase) charset += LOWERCASE;
  if (options.numbers) charset += NUMBERS;
  if (options.symbols) charset += SYMBOLS;

  if (options.excludeSimilar) {
    charset = [...charset].filter((char) => !SIMILAR_CHARS.has(char)).join('');
  }

  return charset;
}

/**
 * Cryptographically secure random integer in range [0, max)
 * @param {number} max - Exclusive upper bound
 * @returns {number}
 */
function secureRandomInt(max) {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

/**
 * Generate a single secure random password
 * @param {Object} options - Password generation options
 * @returns {string|null} Generated password or null if charset is empty
 */
export function generatePassword(options) {
  const charset = buildCharset(options);

  if (!charset.length) return null;

  const requiredChars = [];
  const pools = [];

  if (options.uppercase) {
    const pool = options.excludeSimilar
      ? [...UPPERCASE].filter((c) => !SIMILAR_CHARS.has(c)).join('')
      : UPPERCASE;
    pools.push(pool);
    requiredChars.push(pool[secureRandomInt(pool.length)]);
  }

  if (options.lowercase) {
    const pool = options.excludeSimilar
      ? [...LOWERCASE].filter((c) => !SIMILAR_CHARS.has(c)).join('')
      : LOWERCASE;
    pools.push(pool);
    requiredChars.push(pool[secureRandomInt(pool.length)]);
  }

  if (options.numbers) {
    const pool = options.excludeSimilar
      ? [...NUMBERS].filter((c) => !SIMILAR_CHARS.has(c)).join('')
      : NUMBERS;
    pools.push(pool);
    requiredChars.push(pool[secureRandomInt(pool.length)]);
  }

  if (options.symbols) {
    pools.push(SYMBOLS);
    requiredChars.push(SYMBOLS[secureRandomInt(SYMBOLS.length)]);
  }

  const passwordChars = [...requiredChars];

  while (passwordChars.length < options.length) {
    passwordChars.push(charset[secureRandomInt(charset.length)]);
  }

  // Fisher-Yates shuffle for unbiased ordering
  for (let i = passwordChars.length - 1; i > 0; i -= 1) {
    const j = secureRandomInt(i + 1);
    [passwordChars[i], passwordChars[j]] = [passwordChars[j], passwordChars[i]];
  }

  return passwordChars.join('');
}

/**
 * Generate multiple passwords at once
 * @param {Object} options - Password generation options
 * @param {number} count - Number of passwords to generate
 * @returns {string[]} Array of generated passwords
 */
export function generateMultiplePasswords(options, count = 3) {
  return Array.from({ length: count }, () => generatePassword(options)).filter(Boolean);
}

/**
 * Calculate password entropy in bits
 * Entropy = log2(charset_size) × password_length
 * @param {string} password - The password to analyze
 * @param {Object} options - Options used during generation
 * @returns {number} Entropy in bits (rounded)
 */
export function calculateEntropy(password, options) {
  if (!password) return 0;

  const charset = buildCharset(options);
  if (!charset.length) return 0;

  const uniqueCharsetSize = new Set(charset).size;
  const entropy = Math.log2(uniqueCharsetSize) * password.length;

  return Math.round(entropy);
}

/**
 * Determine password strength based on entropy score
 * @param {number} entropy - Entropy in bits
 * @returns {{ label: string, level: number, percentage: number }}
 */
export function getStrengthFromEntropy(entropy) {
  if (entropy < 40) {
    return { label: 'Weak', level: 1, percentage: 25 };
  }
  if (entropy < 60) {
    return { label: 'Medium', level: 2, percentage: 50 };
  }
  if (entropy < 80) {
    return { label: 'Strong', level: 3, percentage: 75 };
  }
  return { label: 'Very Strong', level: 4, percentage: 100 };
}

/**
 * Validate that at least one character type is selected
 * @param {Object} options - Password generation options
 * @returns {boolean}
 */
export function hasValidOptions(options) {
  return options.uppercase || options.lowercase || options.numbers || options.symbols;
}

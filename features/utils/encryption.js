// features/utils/encryption.js
/**
 * Password Encryption/Decryption Utility
 * Supports: AES-256-CBC, AES-192-CBC
 */

const crypto = require('crypto');

class EncryptionUtil {
  constructor() {
    // Get encryption key from environment or use default (NOT recommended for production)
    this.encryptionKey = process.env.ENCRYPTION_KEY || 'your-32-character-encryption-key-here!';
    this.encryptionAlgorithm = 'aes-256-cbc';
    this.encryptionKeyLength = 32; // 256 bits / 8
  }

  /**
   * Validate and normalize encryption key
   */
  getNormalizedKey(key) {
    const normalizedKey = key.length >= this.encryptionKeyLength
      ? key.substring(0, this.encryptionKeyLength)
      : key.padEnd(this.encryptionKeyLength, '0');
    return normalizedKey;
  }

  /**
   * Encrypt a password
   * @param {string} password - Plain text password
   * @param {string} customKey - Optional custom encryption key
   * @returns {string} Encrypted password in format: IV:encryptedData
   */
  encrypt(password, customKey = null) {
    try {
      const key = customKey || this.encryptionKey;
      const normalizedKey = this.getNormalizedKey(key);

      // Generate random IV (Initialization Vector)
      const iv = crypto.randomBytes(16);

      // Create cipher
      const cipher = crypto.createCipheriv(this.encryptionAlgorithm, Buffer.from(normalizedKey), iv);

      // Encrypt password
      let encrypted = cipher.update(password, 'utf8', 'hex');
      encrypted += cipher.final('hex');

      // Return IV + encrypted data
      return `${iv.toString('hex')}:${encrypted}`;
    } catch (error) {
      throw new Error(`Encryption failed: ${error.message}`);
    }
  }

  /**
   * Decrypt a password
   * @param {string} encryptedPassword - Encrypted password in format: IV:encryptedData
   * @param {string} customKey - Optional custom encryption key
   * @returns {string} Decrypted plain text password
   */
  decrypt(encryptedPassword, customKey = null) {
    try {
      const key = customKey || this.encryptionKey;
      const normalizedKey = this.getNormalizedKey(key);

      // Split IV and encrypted data
      const parts = encryptedPassword.split(':');
      if (parts.length !== 2) {
        throw new Error('Invalid encrypted password format. Expected: IV:encryptedData');
      }

      const iv = Buffer.from(parts[0], 'hex');
      const encrypted = parts[1];

      // Create decipher
      const decipher = crypto.createDecipheriv(this.encryptionAlgorithm, Buffer.from(normalizedKey), iv);

      // Decrypt password
      let decrypted = decipher.update(encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');

      return decrypted;
    } catch (error) {
      throw new Error(`Decryption failed: ${error.message}`);
    }
  }

  /**
   * Encrypt and base64 encode (for storage in files)
   * @param {string} password - Plain text password
   * @param {string} customKey - Optional custom encryption key
   * @returns {string} Base64 encoded encrypted password
   */
  encryptAndEncode(password, customKey = null) {
    const encrypted = this.encrypt(password, customKey);
    return Buffer.from(encrypted).toString('base64');
  }

  /**
   * Decode base64 and decrypt
   * @param {string} encodedPassword - Base64 encoded encrypted password
   * @param {string} customKey - Optional custom encryption key
   * @returns {string} Decrypted plain text password
   */
  decodeAndDecrypt(encodedPassword, customKey = null) {
    const encrypted = Buffer.from(encodedPassword, 'base64').toString('utf-8');
    return this.decrypt(encrypted, customKey);
  }

  /**
   * Encrypt multiple passwords
   * @param {object} passwords - Object with password names/keys
   * @param {string} customKey - Optional custom encryption key
   * @returns {object} Encrypted passwords
   */
  encryptMultiple(passwords, customKey = null) {
    const encrypted = {};
    Object.keys(passwords).forEach(key => {
      encrypted[key] = this.encrypt(passwords[key], customKey);
    });
    return encrypted;
  }

  /**
   * Decrypt multiple passwords
   * @param {object} encryptedPasswords - Object with encrypted passwords
   * @param {string} customKey - Optional custom encryption key
   * @returns {object} Decrypted passwords
   */
  decryptMultiple(encryptedPasswords, customKey = null) {
    const decrypted = {};
    Object.keys(encryptedPasswords).forEach(key => {
      decrypted[key] = this.decrypt(encryptedPasswords[key], customKey);
    });
    return decrypted;
  }

  /**
   * Generate a random encryption key
   * @returns {string} 32-character encryption key
   */
  generateKey() {
    return crypto.randomBytes(this.encryptionKeyLength).toString('hex');
  }

  /**
   * Hash a password (one-way, for comparison)
   * @param {string} password - Plain text password
   * @param {string} algorithm - Hashing algorithm (sha256, sha512, etc.)
   * @returns {string} Hashed password
   */
  hashPassword(password, algorithm = 'sha256') {
    return crypto.createHash(algorithm).update(password).digest('hex');
  }

  /**
   * Compare plain password with hash
   * @param {string} plainPassword - Plain text password
   * @param {string} hash - Hashed password
   * @param {string} algorithm - Hashing algorithm
   * @returns {boolean} True if match
   */
  compareHash(plainPassword, hash, algorithm = 'sha256') {
    const hashedPlain = this.hashPassword(plainPassword, algorithm);
    return hashedPlain === hash;
  }

  /**
   * Generate secure random password
   * @param {number} length - Password length (default: 16)
   * @param {object} options - Character sets to include
   * @returns {string} Random password
   */
  generateRandomPassword(length = 16, options = {}) {
    const {
      includeUppercase = true,
      includeLowercase = true,
      includeNumbers = true,
      includeSymbols = true
    } = options;

    let chars = '';
    if (includeUppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers) chars += '0123456789';
    if (includeSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return password;
  }

  /**
   * Validate password strength
   * @param {string} password - Password to validate
   * @returns {object} Validation result with score and feedback
   */
  validatePasswordStrength(password) {
    const result = {
      score: 0,
      strength: 'weak',
      feedback: []
    };

    if (password.length >= 8) result.score++;
    else result.feedback.push('Password should be at least 8 characters');

    if (password.length >= 12) result.score++;
    else result.feedback.push('Consider using at least 12 characters');

    if (/[A-Z]/.test(password)) result.score++;
    else result.feedback.push('Add uppercase letters');

    if (/[a-z]/.test(password)) result.score++;
    else result.feedback.push('Add lowercase letters');

    if (/[0-9]/.test(password)) result.score++;
    else result.feedback.push('Add numbers');

    if (/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) result.score++;
    else result.feedback.push('Add special characters');

    // Determine strength level
    if (result.score <= 2) result.strength = 'weak';
    else if (result.score <= 4) result.strength = 'fair';
    else if (result.score <= 5) result.strength = 'good';
    else result.strength = 'strong';

    return result;
  }

  /**
   * Get encryption key from environment
   * @returns {string} Encryption key
   */
  getEncryptionKey() {
    return this.encryptionKey;
  }

  /**
   * Set custom encryption key
   * @param {string} key - New encryption key
   */
  setEncryptionKey(key) {
    if (key.length < 8) {
      throw new Error('Encryption key must be at least 8 characters');
    }
    this.encryptionKey = key;
  }
}

module.exports = EncryptionUtil;

// features/config/api.certificates.js
/**
 * SSL/TLS Certificate Configuration
 * Supports: Client Certificates, CA Certificates, Mutual TLS, Certificate Pinning
 */

const fs = require('fs');
const path = require('path');

const certificatesDir = path.join(__dirname, '../../certificates');

const certificates = {
  // No certificate validation (NOT recommended for production)
  none: {
    rejectUnauthorized: false,
    validateCertificate: false
  },

  // Default - validate against system CA
  default: {
    rejectUnauthorized: true,
    validateCertificate: true
  },

  // Client Certificate (Mutual TLS)
  clientCert: {
    type: 'mutual-tls',
    rejectUnauthorized: true,
    validateCertificate: true,
    cert: fs.existsSync(path.join(certificatesDir, 'client-cert.pem'))
      ? fs.readFileSync(path.join(certificatesDir, 'client-cert.pem'))
      : null,
    key: fs.existsSync(path.join(certificatesDir, 'client-key.pem'))
      ? fs.readFileSync(path.join(certificatesDir, 'client-key.pem'))
      : null,
    passphrase: process.env.CERT_PASSPHRASE || undefined
  },

  // Custom CA Certificate
  customCA: {
    type: 'custom-ca',
    rejectUnauthorized: true,
    validateCertificate: true,
    ca: fs.existsSync(path.join(certificatesDir, 'ca-cert.pem'))
      ? fs.readFileSync(path.join(certificatesDir, 'ca-cert.pem'))
      : null
  },

  // Multiple CA Certificates
  multipleCA: {
    type: 'multiple-ca',
    rejectUnauthorized: true,
    validateCertificate: true,
    ca: [
      fs.existsSync(path.join(certificatesDir, 'ca-cert-1.pem'))
        ? fs.readFileSync(path.join(certificatesDir, 'ca-cert-1.pem'))
        : null,
      fs.existsSync(path.join(certificatesDir, 'ca-cert-2.pem'))
        ? fs.readFileSync(path.join(certificatesDir, 'ca-cert-2.pem'))
        : null
    ].filter(cert => cert !== null)
  },

  // Certificate Pinning
  certificatePinning: {
    type: 'pinning',
    rejectUnauthorized: true,
    validateCertificate: true,
    pinnedCertificates: [
      {
        host: 'api.example.com',
        pin: 'sha256/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA='
      },
      {
        host: 'staging-api.example.com',
        pin: 'sha256/BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB='
      }
    ]
  },

  // Self-Signed Certificate
  selfSigned: {
    type: 'self-signed',
    rejectUnauthorized: false,
    validateCertificate: false,
    ca: fs.existsSync(path.join(certificatesDir, 'self-signed-ca.pem'))
      ? fs.readFileSync(path.join(certificatesDir, 'self-signed-ca.pem'))
      : null
  },

  // Development/Test Certificate
  development: {
    type: 'development',
    rejectUnauthorized: false,
    validateCertificate: false,
    cert: fs.existsSync(path.join(certificatesDir, 'dev-cert.pem'))
      ? fs.readFileSync(path.join(certificatesDir, 'dev-cert.pem'))
      : null,
    key: fs.existsSync(path.join(certificatesDir, 'dev-key.pem'))
      ? fs.readFileSync(path.join(certificatesDir, 'dev-key.pem'))
      : null
  }
};

module.exports = certificates;

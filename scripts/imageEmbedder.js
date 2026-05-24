// scripts/imageEmbedder.js
// Utility for embedding images in DOCX reports with fallback approaches

const fs = require('fs');
const path = require('path');
const { Image, Paragraph } = require('docx');
const sizeOf = require('image-size');

/**
 * Embed image in DOCX paragraph with multiple fallback strategies
 * @param {string} imagePath - Path to image file
 * @param {number} maxWidth - Max width in pixels
 * @param {number} maxHeight - Max height in pixels
 * @returns {Paragraph} - Paragraph containing embedded image or error message
 */
function embedImage(imagePath, maxWidth = 550, maxHeight = 350) {
  try {
    // Check if file exists
    if (!fs.existsSync(imagePath)) {
      return createErrorParagraph(`File not found: ${path.basename(imagePath)}`);
    }

    // Get file stats
    const stats = fs.statSync(imagePath);
    if (stats.size === 0) {
      return createErrorParagraph(`Empty file: ${path.basename(imagePath)}`);
    }

    // Read file as buffer
    const imageBuffer = fs.readFileSync(imagePath);

    // Strategy 1: Try buffer parameter (docx 8.0+)
    try {
      return new Paragraph({
        children: [
          new Image({
            buffer: imageBuffer,
            transformation: {
              width: maxWidth,
              height: maxHeight
            }
          })
        ],
        spacing: { after: 150 }
      });
    } catch (e1) {
      console.log(`Buffer approach failed for ${path.basename(imagePath)}, trying base64...`);
    }

    // Strategy 2: Try with data property (base64)
    try {
      const base64Data = imageBuffer.toString('base64');
      return new Paragraph({
        children: [
          new Image({
            data: base64Data,
            transformation: {
              width: maxWidth,
              height: maxHeight
            }
          })
        ],
        spacing: { after: 150 }
      });
    } catch (e2) {
      console.log(`Base64 approach failed for ${path.basename(imagePath)}, trying alt buffer...`);
    }

    // Strategy 3: Try alternate buffer approach with mime type
    try {
      return new Paragraph({
        children: [
          new Image({
            buffer: imageBuffer,
            type: 'png',
            transformation: {
              width: maxWidth,
              height: maxHeight
            }
          })
        ],
        spacing: { after: 150 }
      });
    } catch (e3) {
      console.log(`Alt buffer approach failed for ${path.basename(imagePath)}`);
    }

    // All strategies failed - return error paragraph
    return createErrorParagraph(`Cannot embed: ${path.basename(imagePath)}`);

  } catch (error) {
    console.error(`Image embedding exception for ${imagePath}:`, error.message);
    return createErrorParagraph(`Error: ${path.basename(imagePath)}`);
  }
}

/**
 * Create error paragraph with useful information
 * @param {string} message - Error message
 * @returns {Paragraph} - Formatted error paragraph
 */
function createErrorParagraph(message) {
  return new Paragraph({
    text: `[${message}]`,
    italics: true,
    color: '808080',
    size: 20
  });
}

/**
 * Get image dimensions
 * @param {string} imagePath - Path to image
 * @returns {object} - Width and height or null
 */
function getImageDimensions(imagePath) {
  try {
    if (fs.existsSync(imagePath)) {
      return sizeOf(imagePath);
    }
  } catch (e) {
    // Ignore
  }
  return null;
}

/**
 * Validate image file
 * @param {string} imagePath - Path to image
 * @returns {boolean} - True if valid
 */
function isValidImage(imagePath) {
  try {
    if (!fs.existsSync(imagePath)) {
      return false;
    }
    const stats = fs.statSync(imagePath);
    return stats.size > 0 && (imagePath.endsWith('.png') || imagePath.endsWith('.jpg') || imagePath.endsWith('.jpeg'));
  } catch (e) {
    return false;
  }
}

module.exports = {
  embedImage,
  createErrorParagraph,
  getImageDimensions,
  isValidImage
};

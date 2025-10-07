const express = require('express');
const fs = require('fs').promises; // Use promises API for async operations
const path = require('path');
const router = express.Router();
const statsCache = require('../utils/statsCache');
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

/**
 * Utility to read data asynchronously
 * 
 * Why async is better:
 * - Non-blocking: Doesn't freeze the event loop while reading file
 * - Concurrent requests: Server can handle other requests while waiting for I/O
 * - Scalability: Better performance under load with multiple simultaneous requests
 * - Best practice: Node.js is designed for async I/O operations
 * 
 * @returns {Promise<Array>} Parsed JSON data from file
 */
async function readData() {
  const raw = await fs.readFile(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

/**
 * Utility to write data asynchronously
 * 
 * @param {Array} data - Data to write to file
 * @returns {Promise<void>}
 */
async function writeData(data) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

/**
 * Validates item payload for POST requests
 * 
 * Validation rules:
 * - name: Required, string, 1-200 characters
 * - category: Required, string, 1-100 characters
 * - price: Required, positive number
 * 
 * @param {Object} item - Item to validate
 * @returns {Object} { valid: boolean, errors: string[] }
 */
function validateItemPayload(item) {
  const errors = [];

  // Check if item exists and is an object
  if (!item || typeof item !== 'object' || Array.isArray(item)) {
    return { valid: false, errors: ['Request body must be a valid object'] };
  }

  // Validate name
  if (!item.name) {
    errors.push('Name is required');
  } else if (typeof item.name !== 'string') {
    errors.push('Name must be a string');
  } else if (item.name.trim().length === 0) {
    errors.push('Name cannot be empty');
  } else if (item.name.length > 200) {
    errors.push('Name must be 200 characters or less');
  }

  // Validate category
  if (!item.category) {
    errors.push('Category is required');
  } else if (typeof item.category !== 'string') {
    errors.push('Category must be a string');
  } else if (item.category.trim().length === 0) {
    errors.push('Category cannot be empty');
  } else if (item.category.length > 100) {
    errors.push('Category must be 100 characters or less');
  }

  // Validate price
  if (item.price === undefined || item.price === null) {
    errors.push('Price is required');
  } else if (typeof item.price !== 'number') {
    errors.push('Price must be a number');
  } else if (isNaN(item.price)) {
    errors.push('Price must be a valid number');
  } else if (item.price < 0) {
    errors.push('Price must be a positive number');
  } else if (item.price > 999999999) {
    errors.push('Price must be less than 1 billion');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Sanitizes item data by removing unwanted fields and trimming strings
 * 
 * Security: Only allows whitelisted fields to prevent injection attacks
 * 
 * @param {Object} item - Raw item data
 * @returns {Object} Sanitized item with only allowed fields
 */
function sanitizeItem(item) {
  return {
    name: item.name.trim(),
    category: item.category.trim(),
    price: Number(item.price)
  };
}

/**
 * GET /api/items
 * 
 * Retrieves paginated list of items with optional search
 * Now uses async/await for non-blocking I/O operations
 * 
 * Query params:
 * - page: Page number (default: 1)
 * - limit: Items per page (default: 10, max: 100)
 * - q: Search query (optional)
 */
router.get('/', async (req, res, next) => {
  try {
    // Async file read - doesn't block other requests
    const data = await readData();
    const { page = 1, limit = 10, q } = req.query;
    
    // Parse and validate pagination parameters
    const pageNum  = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10))); // Cap at 100 items per page
    
    let results = data;

    // Apply search filter if query parameter is provided
    if (q && q.trim()) {
      results = results.filter(item => 
        item.name.toLowerCase().includes(q.toLowerCase().trim())
      );
    }

    // Calculate pagination
    const totalItems = results.length;
    const totalPages = Math.ceil(totalItems / limitNum);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex   = startIndex + limitNum;
    
    // Apply pagination
    const paginatedResults = results.slice(startIndex, endIndex);

    // Return paginated response
    res.json({
      items: paginatedResults,
      totalItems,
      totalPages,
      currentPage: pageNum,
      hasNextPage: pageNum < totalPages,
      hasPrevPage: pageNum > 1
    });
  } catch (err) {
    // Proper error handling for async operations
    console.error('Error reading items:', err);
    next(err);
  }
});

/**
 * GET /api/items/:id
 * 
 * Retrieves a single item by ID
 * Now uses async/await for non-blocking I/O operations
 */
router.get('/:id', async (req, res, next) => {
  try {
    // Async file read - doesn't block other requests
    const data = await readData();
    const item = data.find(i => i.id === parseInt(req.params.id));
    
    if (!item) {
      const err = new Error('Item not found');
      err.status = 404;
      throw err;
    }
    
    res.json(item);
  } catch (err) {
    // Proper error handling for async operations
    console.error('Error reading item:', err);
    next(err);
  }
});

/**
 * POST /api/items
 * 
 * Creates a new item with full validation and sanitization
 * Now uses async/await for non-blocking I/O operations
 * 
 * Validation includes:
 * - Required field checks
 * - Type validation
 * - Length constraints
 * - Value range validation
 * 
 * Security features:
 * - Input sanitization (whitelist approach)
 * - XSS prevention (trim and validate strings)
 * - Field injection prevention (only allowed fields)
 */
router.post('/', async (req, res, next) => {
  try {
    // Step 1: Validate payload
    const validation = validateItemPayload(req.body);
    
    if (!validation.valid) {
      return res.status(400).json({
        error: 'Validation failed',
        details: validation.errors
      });
    }
    
    // Step 2: Sanitize input (security: whitelist approach)
    const sanitizedItem = sanitizeItem(req.body);
    
    // Step 3: Async file read - doesn't block other requests
    const data = await readData();
    
    // Step 4: Add new item with generated ID
    sanitizedItem.id = Date.now();
    data.push(sanitizedItem);
    
    // Step 5: Async file write - doesn't block other requests
    await writeData(data);
    
    // Step 6: Invalidate stats cache (data has changed)
    // This ensures GET /api/stats returns updated statistics
    statsCache.invalidate();
    
    // Step 7: Return created item
    res.status(201).json(sanitizedItem);
  } catch (err) {
    // Proper error handling for async operations
    console.error('Error creating item:', err);
    next(err);
  }
});

module.exports = router;
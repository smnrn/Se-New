# Backend Utilities

## Data Pipeline (`dataPipeline.js`)

Enterprise-grade data sanitization and validation utilities.

### Functions

#### `cleanPersonalInfo(data)`
Sanitizes and validates personal information fields.

**Cleans:**
- Names (first, middle, last)
- Email addresses
- Phone numbers
- Government IDs (SSS, PhilHealth, TIN, Pag-IBIG)
- Facebook names
- Contact numbers
- Height and weight
- Birthdate and age
- Citizenship and civil status

**Returns:** Cleaned data object with sanitized values

### Usage

```javascript
const dataPipeline = require('./utils/dataPipeline');

const rawData = {
  firstName: '  John  ',
  email: 'JOHN@EXAMPLE.COM',
  contactNo: '09171234567',
  // ...
};

const cleaned = dataPipeline.cleanPersonalInfo(rawData);
// Returns sanitized and validated data
```

### Features

- Removes extra whitespace
- Normalizes email addresses
- Validates phone numbers
- Sanitizes special characters
- Prevents SQL injection
- XSS protection
- Data type validation

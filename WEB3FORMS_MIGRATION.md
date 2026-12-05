# Web3Forms Migration

## Overview
Successfully migrated all form submissions from **Formspree** and temporary backend API to **Web3Forms**. All quote request forms now submit directly to Web3Forms with automatic email notifications.

## Architecture

```
Tyhjennyspalvelu.fi form (2 forms)
        ↓
Web3Forms API (https://api.web3forms.com/submit)
        ↓
Email Notification (to configured recipient)
```

## Forms Migrated

### 1. Footer Quote Form
**File:** `src/components/FooterContactForm.astro`
- Appears on every page footer
- Quick quote request form
- Submit button: "Pyydä tarjous"

### 2. Dedicated Quote Page
**File:** `src/components/pages/QuotePage.astro`
- Full /tarjous page with photo upload support
- Multi-step form (location → service → photos → contact)
- Photo metadata included in submission

## Configuration

### Environment Variables
Add to your `.env` and `.env.example`:

```env
PUBLIC_WEB3FORMS_ACCESS_KEY=your-web3forms-access-key
```

Get your access key from: https://web3forms.com

### Form Data Submitted

**Standard fields:**
- `name` (required)
- `phone` (required)
- `email` (required)
- `city` (required)
- `service_type` (required)
- `timeline` (optional)
- `message` (optional)
- `language` (automatically populated)

**QuotePage only:**
- `photos` (optional, JSON stringified array of photo metadata)

**Professional context (when applicable):**
- Professional fields folded into `message` for business context

## Implementation Details

### FooterContactForm.astro (line 278)
```javascript
const web3formsData = {
  ...data,
  access_key: import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY,
};

const res = await fetch('https://api.web3forms.com/submit', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  body: JSON.stringify(web3formsData),
});
```

### QuotePage.astro (line 336)
```javascript
const web3formsData = {
  ...data,
  photos: photos.length > 0 ? JSON.stringify(photos) : undefined,
  access_key: import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY,
};

const res = await fetch('https://api.web3forms.com/submit', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  body: JSON.stringify(web3formsData),
});
```

## Verification

✅ **All forms updated to Web3Forms**
- FooterContactForm.astro - footer form on all pages
- QuotePage.astro - dedicated /tarjous page

✅ **No legacy endpoints remain**
- No Formspree references
- No /api/quote backend API calls from forms
- Clean, simple direct Web3Forms integration

✅ **Environment configured**
- `.env` and `.env.example` updated
- `PUBLIC_WEB3FORMS_ACCESS_KEY` ready for configuration

## Deployment Checklist

- [ ] Get Web3Forms account: https://web3forms.com
- [ ] Create a form and get access key
- [ ] Set `PUBLIC_WEB3FORMS_ACCESS_KEY` in Vercel environment variables
- [ ] Configure email recipient in Web3Forms dashboard
- [ ] Test form submission locally with `npm run dev`
- [ ] Deploy to production

## Web3Forms Features

Web3Forms provides:
- ✅ Spam protection (CAPTCHA, validation)
- ✅ Email notifications
- ✅ Form submissions dashboard
- ✅ File upload support (via attachment fields)
- ✅ Custom email templates
- ✅ Webhook support
- ✅ No backend database required
- ✅ Free tier available

## Notes

- All form submissions are sent directly to Web3Forms
- Emails are configured in Web3Forms dashboard (separate from this code)
- Photo metadata is included as JSON in the message field
- Professional fields are folded into the message for business context
- Form validation and error handling remain the same from user perspective

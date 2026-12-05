# Deployment Guide: Web3Forms Integration

## Architecture
```
Tyhjennyspalvelu.fi website (fully static SSG)
          ↓
   Web3Forms API
          ↓
  Email notification
```

## Status
✅ **Code complete and ready for deployment**

All form submissions now use Web3Forms exclusively. No backend API, no Supabase, no Formspree.

## Testing Path

### 1. Verify Locally
```bash
npm install
npm run dev
# Visit http://localhost:4321
# Test both forms:
#   - Footer form (every page)
#   - /tarjous page (full quote form with photos)
```

### 2. Push to GitHub
```bash
git add .
git commit -m "Migrate to Web3Forms: remove Formspree & backend API"
git push origin main
```

### 3. Deploy to Vercel Preview
- Vercel will automatically create a preview deployment from GitHub
- Test the forms in the preview environment
- All forms should submit successfully to Web3Forms

### 4. Production Deployment
Once satisfied with preview:
1. Merge to production branch (or Vercel auto-deploys from main)
2. Visit preview URL to verify
3. **Only after verification:** Connect `tyhjennyspalvelu.fi` domain to this Vercel project
4. Update production DNS to point to Vercel

## Configuration Steps

### 1. Create Web3Forms Account
- Visit https://web3forms.com
- Sign up for a free account
- Create a new form

### 2. Get Access Key
- Copy your access key from the Web3Forms dashboard
- This is a public key (safe to expose in client-side code)

### 3. Set Environment Variables

**In Vercel Dashboard:**
1. Project Settings → Environment Variables
2. Add: `PUBLIC_WEB3FORMS_ACCESS_KEY` = your-key-from-web3forms
3. Apply to: Preview & Production

**In `.env` locally:**
```env
PUBLIC_WEB3FORMS_ACCESS_KEY=your-actual-key-from-web3forms
```

### 4. Configure Email Notifications

In Web3Forms dashboard:
1. Go to your form settings
2. Set recipient email address (where form submissions are sent)
3. Save

## Files Modified

### Forms Updated
- `src/components/FooterContactForm.astro` - Footer form on every page
- `src/components/pages/QuotePage.astro` - Dedicated /tarjous page

### Files Removed
- `src/pages/api/quote.js` - Backend API (no longer needed)
- `src/lib/supabase.js` - Supabase client (no longer needed)
- `package-lock.json` entries for `@supabase/supabase-js` dependency

### Files Updated
- `package.json` - Removed Supabase dependency
- `astro.config.mjs` - Updated comments to reflect Web3Forms architecture
- `.env.example` - Web3Forms configuration only
- `.env` - Web3Forms configuration only

## Form Data Submitted

All forms submit:
- `name` (required)
- `email` (required)
- `phone` (required)
- `city` (required)
- `service_type` (required)
- `timeline` (optional)
- `message` (optional)
- `language` (auto-populated)
- `access_key` (Web3Forms authentication)

QuotePage additionally includes:
- `photos` (optional, JSON stringified array of photo metadata)

## Security Notes

- ✅ `PUBLIC_WEB3FORMS_ACCESS_KEY` is a public key (safe for client-side use)
- ✅ Form submissions are validated by Web3Forms
- ✅ No sensitive data in URLs or localStorage
- ✅ HTTPS only (both client and Web3Forms)
- ✅ Honeypot field in both forms prevents bot spam

## Rollback Plan

If issues occur before production:
1. Web3Forms can be disabled by removing the access key
2. No database to migrate or clean up
3. All submission data stored in Web3Forms dashboard
4. Previous Formspree history is separate (no data loss)

## Verification Checklist

- [ ] Local testing passes (both forms work)
- [ ] GitHub push successful
- [ ] Vercel preview deployment created
- [ ] Preview forms submit successfully
- [ ] Web3Forms account created
- [ ] Access key added to Vercel environment
- [ ] Email recipient configured in Web3Forms
- [ ] Production deployment complete
- [ ] Domain connected to Vercel (final step only)
- [ ] Production forms tested

## Troubleshooting

### "Access key is invalid"
- Check `PUBLIC_WEB3FORMS_ACCESS_KEY` is set in Vercel environment
- Verify it matches your Web3Forms dashboard key exactly
- Redeploy after updating environment variables

### "Form submissions not received"
- Check Web3Forms dashboard email recipient setting
- Verify email is correct and account is active
- Check spam folder for test emails

### "Network error submitting form"
- Check browser console for errors
- Verify Web3Forms API endpoint is accessible
- Check internet connection

## Next Steps

1. ✅ Code is clean and ready
2. → Push to GitHub
3. → Deploy to Vercel preview
4. → Verify forms work in preview
5. → Configure Web3Forms credentials
6. → Test production deployment
7. → Connect production domain

**Do NOT connect production domain until after verification steps are complete.**

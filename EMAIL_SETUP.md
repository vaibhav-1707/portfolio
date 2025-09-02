# EmailJS Setup Guide

## Current Status
✅ Contact form is now functional with EmailJS integration
✅ Form validation and error handling implemented
✅ Loading states and success/error messages added
✅ Client-side email sending (no server required!)

## To Enable Real Email Sending with EmailJS

### Step 1: Create EmailJS Account

1. **Sign up for EmailJS**:
   - Go to https://dashboard.emailjs.com/admin
   - Create a free account
   - EmailJS offers 200 free emails per month

### Step 2: Set Up Email Service

1. **Add Email Service**:
   - In your EmailJS dashboard, go to "Email Services"
   - Click "Add New Service"
   - Choose your email provider (Gmail, Outlook, etc.)
   - Follow the setup instructions for your provider

### Step 3: Create Email Template

1. **Create Template**:
   - Go to "Email Templates" in your dashboard
   - Click "Create New Template"
   - Use this template content:

   **Subject**: Portfolio inquiry from {{from_name}}
   
   **Content**:
   ```
   New contact form submission from your portfolio:
   
   Name: {{from_name}}
   Email: {{from_email}}
   Message: {{message}}
   
   Submitted at: {{sent_date}}
   ```

2. **Save the template** and note the Template ID

### Step 4: Get Your Credentials

1. **Get Service ID**: From your Email Services page
2. **Get Template ID**: From your Email Templates page  
3. **Get Public Key**: From your Account page

### Step 5: Configure Environment Variables

1. **Create `.env.local` file** in your project root:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id_here
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```

2. **Restart your development server**:
   ```bash
   npm run dev
   ```

## Current Behavior

- **Without credentials**: Shows error message asking to configure EmailJS
- **With credentials**: Actually sends emails to vaibhavgautam1707@gmail.com

## Testing

1. Fill out the contact form on your website
2. Submit the form
3. Check your email (if credentials are configured)
4. Check the browser console for any errors

## Why EmailJS is Better

✅ **No server required** - works entirely client-side
✅ **Free tier** - 200 emails/month free
✅ **Easy setup** - no complex API configurations
✅ **Reliable** - direct integration with email providers
✅ **Secure** - public key is safe to expose

## Security Notes

- Public keys are safe to expose in client-side code
- Never commit your private keys to version control
- EmailJS handles all the security for you

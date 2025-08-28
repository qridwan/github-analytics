# GitHub OAuth Setup Guide 🔐

This guide will walk you through setting up GitHub OAuth authentication for your GitHub README Stats application.

## 📋 Prerequisites

- GitHub account
- Node.js 18+ installed
- Basic understanding of OAuth 2.0

## 🚀 Step-by-Step Setup

### 1. Create GitHub OAuth Application

#### Step 1: Access Developer Settings

1. Go to [GitHub.com](https://github.com) and sign in
2. Click your profile picture → **Settings**
3. In the left sidebar, click **Developer settings**
4. Click **OAuth Apps**

#### Step 2: Create New OAuth App

1. Click **New OAuth App**
2. Fill in the application details:

   **Application name**: `GitHub README Stats` (or your preferred name)

   **Homepage URL**:
   - Development: `http://localhost:3000`
   - Production: `https://your-domain.com`

   **Application description**: `A beautiful GitHub stats generator with analytics dashboard`

   **Authorization callback URL**:
   - Development: `http://localhost:3000/api/auth/callback/github`
   - Production: `https://your-domain.com/api/auth/callback/github`

3. Click **Register application**

#### Step 3: Get Credentials

After registration, you'll see:

- **Client ID** (public)
- **Client Secret** (keep this private!)

**⚠️ Important**: Never commit your Client Secret to version control!

### 2. Configure Environment Variables

#### Step 1: Create Environment File

1. Copy the example environment file:

   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` in your editor

#### Step 2: Add GitHub OAuth Credentials

```env
# GitHub Configuration
NEXT_PUBLIC_GITHUB_CLIENT_ID=your_client_id_here
GITHUB_CLIENT_SECRET=your_client_secret_here

# NextAuth.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_generated_secret_here

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=GitHub README Stats
```

#### Step 3: Generate NextAuth Secret

Generate a secure random secret for NextAuth.js:

**Option A: Using OpenSSL (Recommended)**

```bash
openssl rand -base64 32
```

**Option B: Using Node.js**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**Option C: Online Generator**
Visit [https://generate-secret.vercel.app/32](https://generate-secret.vercel.app/32)

### 3. Update OAuth App Settings

#### For Production Deployment

1. Go back to your GitHub OAuth App settings
2. Update the **Homepage URL** to your production domain
3. Update the **Authorization callback URL** to your production callback URL
4. Click **Update application**

#### Example Production URLs

```
Homepage URL: https://github-stats.yourdomain.com
Authorization callback URL: https://github-stats.yourdomain.com/api/auth/callback/github
```

### 4. Test the Setup

#### Step 1: Start Development Server

```bash
npm run dev
# or
bun dev
```

#### Step 2: Test Authentication

1. Open [http://localhost:3000](http://localhost:3000)
2. Click "Sign in with GitHub"
3. You should be redirected to GitHub for authorization
4. After authorization, you should be redirected back to the analytics dashboard

#### Step 3: Verify Data Loading

1. Check that your GitHub profile information loads
2. Verify that repository data is displayed
3. Confirm that contribution data is shown

## 🔧 Troubleshooting

### Common Issues

#### 1. "Invalid OAuth App" Error

- **Cause**: Incorrect Client ID or Client Secret
- **Solution**: Double-check your environment variables

#### 2. "Callback URL Mismatch" Error

- **Cause**: Callback URL in GitHub doesn't match your app
- **Solution**: Update the callback URL in your GitHub OAuth App settings

#### 3. "NextAuth Secret Missing" Error

- **Cause**: NEXTAUTH_SECRET not set
- **Solution**: Generate and add a secure secret

#### 4. "GitHub API Rate Limit" Error

- **Cause**: Too many API requests
- **Solution**: Implement caching or wait for rate limit reset

#### 5. "Permission Denied" Error

- **Cause**: Insufficient GitHub permissions
- **Solution**: Ensure the OAuth app has the required scopes

### Debug Mode

Enable NextAuth.js debug mode by adding to `.env.local`:

```env
NEXTAUTH_DEBUG=true
```

### Check Network Tab

1. Open browser Developer Tools
2. Go to Network tab
3. Try to sign in
4. Look for failed requests to GitHub API

## 🔒 Security Best Practices

### 1. Environment Variables

- ✅ Use `.env.local` for local development
- ✅ Never commit `.env.local` to version control
- ✅ Use environment variables in production
- ❌ Never hardcode secrets in your code

### 2. OAuth App Security

- ✅ Keep Client Secret private
- ✅ Use HTTPS in production
- ✅ Limit OAuth App permissions to minimum required
- ✅ Regularly rotate secrets

### 3. Production Deployment

- ✅ Use strong, unique secrets
- ✅ Enable HTTPS
- ✅ Set proper CORS policies
- ✅ Implement rate limiting

## 📱 Mobile and PWA Considerations

### OAuth on Mobile

- GitHub OAuth works on mobile browsers
- Consider implementing deep linking for mobile apps
- Test authentication flow on various devices

### Progressive Web App

- OAuth works seamlessly with PWA
- Service workers can handle authentication state
- Offline authentication is not supported (requires internet)

## 🔄 Updating OAuth Settings

### When to Update

- Changing domains
- Adding new callback URLs
- Modifying app permissions
- Updating app information

### Update Process

1. Modify OAuth App settings in GitHub
2. Update environment variables
3. Restart your application
4. Test the changes

## 📚 Additional Resources

### Documentation

- [GitHub OAuth Apps](https://docs.github.com/en/developers/apps/building-oauth-apps)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [OAuth 2.0 Specification](https://oauth.net/2/)

### Tools

- [GitHub Developer Settings](https://github.com/settings/developers)
- [OAuth App Manager](https://github.com/settings/developers)
- [NextAuth.js Configuration](https://next-auth.js.org/configuration)

### Community

- [GitHub Community](https://github.com/orgs/community/discussions)
- [NextAuth.js Discussions](https://github.com/nextauthjs/next-auth/discussions)

## 🆘 Getting Help

If you encounter issues:

1. **Check this guide** for common solutions
2. **Search existing issues** in the repository
3. **Create a new issue** with detailed information:
   - Error messages
   - Steps to reproduce
   - Environment details
   - Screenshots if applicable

4. **Join discussions** in the repository

---

**Need more help?** Check our [main documentation](README.md) or [create an issue](https://github.com/qridwan/github-readme-stats/issues).

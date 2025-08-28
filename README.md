# GitHub README Stats 🚀

A beautiful and customizable GitHub stats generator for your README profile, featuring comprehensive analytics, user comparison, and personalized insights.

## ✨ Features

### 🎯 Core Stats Generation

- **GitHub Stats Cards** - Beautiful stats cards for your README
- **Programming Languages** - Top languages with custom themes
- **Contribution Streaks** - Activity graphs and streak tracking
- **Repository Analytics** - Stars, forks, and repository insights

### 🔐 Dynamic Analytics Dashboard

- **GitHub OAuth Authentication** - Secure login with your GitHub account
- **Real-time Data** - Live GitHub statistics and metrics
- **Personalized Insights** - AI-powered recommendations and insights
- **User Comparison** - Compare multiple GitHub users side by side
- **Activity Tracking** - Detailed contribution history and patterns

### 🎨 Customization

- **Multiple Themes** - 20+ beautiful color schemes
- **Customizable Layouts** - Flexible card designs and layouts
- **Dark/Light Mode** - Automatic theme switching
- **Responsive Design** - Works on all devices

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/qridwan/github-readme-stats.git
cd github-readme-stats
```

### 2. Install Dependencies

```bash
npm install
# or
bun install
```

### 3. Set Up GitHub OAuth Application

#### Step 1: Create GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - **Application name**: `GitHub README Stats`
   - **Homepage URL**: `http://localhost:3000` (for development)
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Click "Register application"
5. Copy the **Client ID** and **Client Secret**

#### Step 2: Configure Environment Variables

1. Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

2. Update `.env.local` with your values:

```env
# GitHub Configuration
GITHUB_TOKEN=your_github_personal_access_token_here
NEXT_PUBLIC_GITHUB_CLIENT_ID=your_github_oauth_app_client_id
GITHUB_CLIENT_SECRET=your_github_oauth_app_client_secret_here

# NextAuth.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=GitHub README Stats
```

3. Generate a secure secret for NextAuth:

```bash
openssl rand -base64 32
```

### 4. Run the Development Server

```bash
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Authentication Flow

### Sign In Process

1. Click "Sign in with GitHub" on the homepage
2. Authorize the application to access your GitHub data
3. Redirect to the analytics dashboard
4. View your personalized GitHub statistics

### Data Access

The application requests the following GitHub permissions:

- `read:user` - Access to your profile information
- `user:email` - Access to your email address
- `read:org` - Access to organization memberships
- `repo` - Access to your repository data

### Security Features

- **OAuth 2.0** - Industry-standard authentication
- **JWT Tokens** - Secure session management
- **HTTPS Only** - Secure data transmission
- **Token Refresh** - Automatic token renewal

## 📊 Analytics Dashboard

### Overview Section

- **Key Metrics** - Total repos, stars, forks, followers
- **Recent Activity** - Latest contributions and activity
- **Quick Actions** - Export, share, refresh, settings

### Analytics Section

- **Profile Information** - User details and statistics
- **Contribution Trends** - Monthly activity patterns
- **Language Distribution** - Programming language usage
- **Repository Insights** - Top repositories and metrics
- **Activity Heatmap** - Visual contribution history

### Comparison Section

- **Multi-User Analysis** - Compare multiple GitHub users
- **Metrics Comparison** - Side-by-side statistics
- **Performance Insights** - Relative performance analysis

### Insights Section

- **Personalized Recommendations** - Actionable improvement tips
- **Trend Analysis** - Growth patterns and insights
- **Goal Setting** - Achievement tracking and milestones

## 🎨 Available Themes

The application includes 20+ beautiful themes:

- Default, Dark, Radical, Merko
- Gruvbox, Tokyonight, Onedark, Cobalt
- Synthwave, Highcontrast, Dracula
- Prussian, Monokai, Nightowl, Outrun
- And many more...

## 🛠️ Development

### Prerequisites

- Node.js 18.0.0 or higher
- npm, yarn, or bun package manager
- GitHub account for OAuth setup

### Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth.js routes
│   │   ├── stats/         # GitHub stats API
│   │   ├── top-langs/     # Language stats API
│   │   └── streak/        # Contribution streak API
│   ├── analytics/         # Analytics dashboard page
│   ├── auth/              # Authentication pages
│   └── globals.css        # Global styles
├── components/             # React components
│   ├── AnalyticsDashboard.tsx
│   ├── ComparisonAnalytics.tsx
│   ├── InsightsRecommendations.tsx
│   ├── AuthButton.tsx
│   └── ProtectedRoute.tsx
├── hooks/                  # Custom React hooks
│   └── useGitHubData.ts   # GitHub data management
└── types/                  # TypeScript type definitions
    └── next-auth.d.ts     # NextAuth.js types
```

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run test         # Run tests
npm run type-check   # TypeScript type checking
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Netlify

1. Build your project: `npm run build`
2. Deploy the `out` directory to Netlify
3. Configure environment variables

### Environment Variables for Production

```env
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your_production_secret
GITHUB_CLIENT_SECRET=your_production_client_secret
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [NextAuth.js](https://next-auth.js.org/) - Authentication
- [Octokit](https://octokit.github.io/) - GitHub API client
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animations

## 🆘 Support

- 📖 [Documentation](https://github.com/qridwan/github-readme-stats/wiki)
- 🐛 [Report Issues](https://github.com/qridwan/github-readme-stats/issues)
- 💬 [Discussions](https://github.com/qridwan/github-readme-stats/discussions)
- 📧 [Email Support](mailto:404ridwan@gmail.com)

## 🔄 Changelog

### v1.0.0 (Latest)

- ✨ GitHub OAuth authentication
- 🚀 Dynamic analytics dashboard
- 📊 Real-time GitHub data
- 🔍 User comparison features
- 💡 Personalized insights
- 🎨 Enhanced UI/UX
- 📱 Responsive design
- 🔒 Secure authentication flow

---

**Made with ❤️ by [qridwan](https://github.com/qridwan)**

Star this repository if you find it helpful! ⭐

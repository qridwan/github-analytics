# Contributing to GitHub README Stats 🚀

Thank you for your interest in contributing to GitHub README Stats! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Types of Contributions

We welcome various types of contributions:

- **🐛 Bug Reports** - Help us identify and fix issues
- **💡 Feature Requests** - Suggest new features and improvements
- **📝 Documentation** - Improve our docs and examples
- **🎨 UI/UX Improvements** - Enhance the user interface
- **🔧 Code Contributions** - Fix bugs or implement features
- **🧪 Testing** - Help test and improve reliability
- **🌐 Localization** - Translate to other languages

### Before You Start

1. **Check existing issues** - Your idea might already be discussed
2. **Read the documentation** - Understand how the project works
3. **Join our community** - Connect with other contributors

## 🛠️ Development Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git
- GitHub account

### Local Development

1. **Fork the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/github-readme-stats.git
   cd github-readme-stats
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   # Add your GitHub Personal Access Token
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run type-check` - Check TypeScript types

## 📝 Code Style Guidelines

### General Principles

- **Readability** - Write code that's easy to understand
- **Consistency** - Follow existing patterns and conventions
- **Performance** - Consider performance implications
- **Security** - Follow security best practices
- **Accessibility** - Ensure UI is accessible to all users

### Code Standards

- **TypeScript** - Use TypeScript for all new code
- **ESLint** - Follow our ESLint configuration
- **Prettier** - Use Prettier for code formatting
- **Comments** - Add JSDoc comments for complex functions
- **Tests** - Write tests for new functionality

### File Naming

- **Components** - PascalCase (e.g., `StatCard.tsx`)
- **Utilities** - camelCase (e.g., `formatDate.ts`)
- **Constants** - UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS.ts`)
- **Types** - PascalCase (e.g., `UserStats.ts`)

### Component Structure

```tsx
// 1. Imports
import React from 'react'
import { motion } from 'framer-motion'

// 2. Types/Interfaces
interface ComponentProps {
  title: string
  children: React.ReactNode
}

// 3. Component
export default function Component({ title, children }: ComponentProps) {
  // 4. Hooks and state
  
  // 5. Event handlers
  
  // 6. Render
  return (
    <div>
      <h1>{title}</h1>
      {children}
    </div>
  )
}
```

## 🧪 Testing

### Writing Tests

- **Unit tests** - Test individual functions and components
- **Integration tests** - Test component interactions
- **E2E tests** - Test complete user workflows

### Test Structure

```tsx
import { render, screen } from '@testing-library/react'
import Component from './Component'

describe('Component', () => {
  it('renders correctly', () => {
    render(<Component title="Test" />)
    expect(screen.getByText('Test')).toBeInTheDocument()
  })
})
```

### Running Tests

```bash
npm run test           # Run all tests
npm run test:watch     # Run tests in watch mode
npm run test:coverage  # Run tests with coverage
```

## 📚 Documentation

### Documentation Standards

- **Clear and concise** - Explain concepts simply
- **Examples** - Provide practical examples
- **Up-to-date** - Keep docs current with code changes
- **Accessible** - Use clear language and structure

### Documentation Types

- **README.md** - Project overview and quick start
- **API Documentation** - API endpoints and usage
- **Component Docs** - Component props and examples
- **Tutorials** - Step-by-step guides
- **Contributing Guide** - This document

## 🚀 Submitting Changes

### Pull Request Process

1. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make your changes**
   - Write code following our guidelines
   - Add tests for new functionality
   - Update documentation as needed

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

4. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

5. **Create a Pull Request**
   - Use our PR template
   - Describe changes clearly
   - Link related issues
   - Request reviews from maintainers

### Commit Message Format

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes
- `refactor` - Code refactoring
- `test` - Test changes
- `chore` - Build/tooling changes

**Examples:**
```
feat(stats): add contribution graph visualization
fix(api): resolve rate limiting issue
docs(readme): update installation instructions
```

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Code refactoring

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

## 🐛 Reporting Issues

### Bug Report Template

```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: [e.g., Windows 10]
- Browser: [e.g., Chrome 90]
- Version: [e.g., 1.0.0]

## Additional Context
Any other relevant information
```

### Feature Request Template

```markdown
## Feature Description
Clear description of the feature

## Use Case
Why this feature is needed

## Proposed Solution
How you think it should work

## Alternatives Considered
Other approaches you considered

## Additional Context
Any other relevant information
```

## 🏷️ Issue Labels

We use labels to categorize issues:

- **bug** - Something isn't working
- **enhancement** - New feature or request
- **documentation** - Improvements or additions to docs
- **good first issue** - Good for newcomers
- **help wanted** - Extra attention is needed
- **priority: high** - Important and urgent
- **priority: low** - Nice to have
- **status: in progress** - Someone is working on it
- **status: blocked** - Blocked by other issues

## 📞 Getting Help

### Community Channels

- **GitHub Issues** - For bugs and feature requests
- **GitHub Discussions** - For questions and discussions
- **Discord** - Real-time chat (if available)

### Resources

- **Documentation** - Check our docs first
- **Examples** - Look at existing code
- **Issues** - Search for similar problems
- **Pull Requests** - See how others contribute

## 🎯 Contribution Ideas

### Good First Issues

- Fix typos in documentation
- Add missing tests
- Improve error messages
- Add loading states
- Enhance accessibility

### Areas for Improvement

- **Performance** - Optimize API calls and rendering
- **Accessibility** - Improve screen reader support
- **Mobile** - Enhance mobile experience
- **Testing** - Increase test coverage
- **Documentation** - Add more examples and guides

## 🏆 Recognition

### Contributors

We recognize all contributors in our README and release notes.

### Special Recognition

- **First-time contributors** - Welcome to the community!
- **Major contributions** - Significant features or improvements
- **Long-term contributors** - Sustained involvement

## 📋 Code of Conduct

### Our Standards

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn and grow

### Enforcement

- Report violations to maintainers
- We will address issues promptly
- Violations may result in temporary or permanent bans

## 🤝 Questions?

If you have questions about contributing:

1. **Check the documentation** - Many questions are answered there
2. **Search existing issues** - Your question might already be answered
3. **Open a new issue** - Use the "question" label
4. **Join discussions** - Participate in community conversations

Thank you for contributing to GitHub README Stats! 🎉

---

*This guide is a living document. Feel free to suggest improvements!*

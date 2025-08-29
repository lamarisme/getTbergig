# Contributing to Social Media App

Thank you for your interest in contributing to this project! This document provides guidelines and instructions for contributing.

## 🚀 Getting Started

### Prerequisites

- Node.js 16.8 or later
- npm or yarn
- Git
- A code editor (VS Code recommended)

### Development Setup

1. Fork the repository
2. Clone your fork:
   \`\`\`bash
   git clone https://github.com/YOUR_USERNAME/social-media-app.git
   cd social-media-app
   \`\`\`

3. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

4. Set up environment variables:
   \`\`\`bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   \`\`\`

5. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## 📝 Code Standards

### Code Style

We use ESLint and Prettier to maintain consistent code style:

\`\`\`bash
# Check for linting issues
npm run lint

# Fix auto-fixable issues
npm run lint:fix

# Format code
npm run format
\`\`\`

### Naming Conventions

- **Components**: PascalCase (\`PostModal.js\`)
- **Files**: PascalCase for components, camelCase for utilities
- **Variables**: camelCase
- **Constants**: SCREAMING_SNAKE_CASE
- **CSS Classes**: kebab-case

### Component Structure

\`\`\`javascript
import React, { memo } from 'react';
import { Box, Text } from '@chakra-ui/react';

const ComponentName = ({ prop1, prop2 }) => {
  // Hooks
  // Event handlers
  // Render logic
  
  return (
    <Box>
      <Text>{prop1}</Text>
    </Box>
  );
};

export default memo(ComponentName);
\`\`\`

## 🔄 Development Workflow

### Branch Naming

- \`feature/description\` - New features
- \`fix/description\` - Bug fixes
- \`refactor/description\` - Code refactoring
- \`docs/description\` - Documentation updates

### Commit Messages

Follow conventional commits format:

\`\`\`
type(scope): description

[optional body]

[optional footer]
\`\`\`

Types:
- \`feat\`: New feature
- \`fix\`: Bug fix
- \`docs\`: Documentation
- \`style\`: Formatting changes
- \`refactor\`: Code refactoring
- \`test\`: Adding tests
- \`chore\`: Maintenance

Examples:
\`\`\`
feat(posts): add infinite scroll functionality
fix(auth): resolve login redirect issue
docs(readme): update installation instructions
\`\`\`

### Pull Request Process

1. Create a feature branch from \`main\`
2. Make your changes
3. Add/update tests if necessary
4. Update documentation
5. Run tests and linting
6. Submit a pull request

#### PR Title Format
\`type(scope): description\`

#### PR Description Template
\`\`\`markdown
## 📝 Description
Brief description of changes

## 🧪 Testing
- [ ] Manual testing completed
- [ ] Automated tests added/updated
- [ ] All tests passing

## 📋 Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or clearly documented)
\`\`\`

## 🧪 Testing

### Running Tests

\`\`\`bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
\`\`\`

### Writing Tests

- Write tests for new features
- Update tests for modified code
- Follow existing test patterns
- Use descriptive test names

## 📚 Documentation

### Code Comments

- Use JSDoc for functions and components
- Comment complex logic
- Avoid obvious comments
- Keep comments up to date

### Documentation Updates

- Update README.md for new features
- Add inline code documentation
- Update API documentation if applicable

## 🐛 Bug Reports

### Before Submitting

1. Check existing issues
2. Verify the bug exists in the latest version
3. Test in different browsers/environments

### Bug Report Template

\`\`\`markdown
## 🐛 Bug Description
Clear description of the bug

## 🔄 Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## ✅ Expected Behavior
What should happen

## ❌ Actual Behavior
What actually happens

## 🌍 Environment
- OS: [e.g. macOS, Windows]
- Browser: [e.g. Chrome, Firefox]
- Version: [e.g. 22]

## 📸 Screenshots
If applicable, add screenshots
\`\`\`

## 💡 Feature Requests

### Before Submitting

1. Check if feature already exists
2. Search existing feature requests
3. Consider if it fits the project scope

### Feature Request Template

\`\`\`markdown
## 🚀 Feature Description
Clear description of the feature

## 💭 Motivation
Why is this feature needed?

## 💡 Proposed Solution
How should this feature work?

## 🔄 Alternatives Considered
Other approaches you've considered

## 📋 Additional Context
Any other context or screenshots
\`\`\`

## 🎨 Design Guidelines

### UI/UX Principles

- Consistent with Chakra UI design system
- Mobile-first responsive design
- Accessible to all users
- Fast and performant
- Intuitive user experience

### Color Scheme

Follow the existing theme in \`theme/index.js\`

### Accessibility

- Use semantic HTML
- Provide proper ARIA labels
- Ensure keyboard navigation
- Maintain color contrast ratios
- Test with screen readers

## 🔒 Security

### Reporting Security Issues

- **DO NOT** open public issues for security vulnerabilities
- Email security issues privately
- Provide detailed information
- Allow time for fix before disclosure

### Security Guidelines

- Never commit secrets or API keys
- Use environment variables for sensitive data
- Validate all user inputs
- Follow OWASP guidelines
- Keep dependencies updated

## 📞 Getting Help

### Communication Channels

- GitHub Issues - Bug reports and feature requests
- GitHub Discussions - General questions and ideas
- Email - Security issues and private matters

### Response Times

- Bug reports: 1-3 business days
- Feature requests: 1-7 business days
- Security issues: 24 hours

## 📜 Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone.

### Standards

- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Project documentation

Thank you for contributing! 🎉
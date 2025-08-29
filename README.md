# Social Media App - Tbergig

A modern social media application built with Next.js, React, Chakra UI, and GraphQL. This is the front page of Morocco where users can share posts, vote, comment, and interact with each other.

## 🚀 Features

- ✨ **Post Creation**: Share your thoughts with the community
- 👍 **Voting System**: Like and interact with posts
- 💬 **Comments**: Engage in conversations
- 🏷️ **Hashtags**: Organize and discover content
- 🌓 **Dark Mode**: Toggle between light and dark themes
- 📱 **Responsive Design**: Works on all device sizes
- ♾️ **Infinite Scroll**: Seamlessly load more content
- 🔄 **Real-time Updates**: Live data with GraphQL subscriptions
- 🎯 **Performance Optimized**: Code splitting and lazy loading

## 🛠️ Tech Stack

- **Frontend**: Next.js 13, React 18, Chakra UI
- **Backend**: Hasura GraphQL Engine
- **Database**: PostgreSQL (via Hasura)
- **Styling**: Chakra UI, Emotion
- **State Management**: Apollo Client
- **Development**: TypeScript, ESLint, Prettier
- **Analytics**: Vercel Analytics

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 16.8 or later
- npm or yarn package manager
- A Hasura GraphQL endpoint
- Environment variables configured

## 🚀 Quick Start

### 1. Clone the repository

\`\`\`bash
git clone <repository-url>
cd social-media-app
\`\`\`

### 2. Install dependencies

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### 3. Environment Configuration

Copy the example environment file and configure your variables:

\`\`\`bash
cp .env.example .env.local
\`\`\`

Update the following variables in \`.env.local\`:

\`\`\`env
NEXT_PUBLIC_HASURA_GRAPHQL_URL=https://your-hasura-instance.hasura.app/v1/graphql
NEXT_PUBLIC_HASURA_WS_URL=wss://your-hasura-instance.hasura.app/v1/graphql
HASURA_ADMIN_SECRET=your-admin-secret-here
\`\`\`

### 4. Start the development server

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

\`\`\`
├── components/          # Reusable React components
│   ├── Post.js         # Individual post component
│   ├── PostModal.js    # Post creation modal
│   ├── CommentsModal.js # Comments display modal
│   ├── Navbar.js       # Navigation component
│   ├── ErrorBoundary.js # Error handling component
│   └── ...
├── pages/              # Next.js pages
│   ├── _app.js         # App wrapper with providers
│   ├── _document.js    # Document configuration
│   ├── index.js        # Main page (Wall)
│   └── landing.js      # Landing page
├── hooks/              # Custom React hooks
│   └── useShare.js     # Share functionality hook
├── utils/              # Utility functions
│   └── apollo-client.js # GraphQL client configuration
├── theme/              # Chakra UI theme configuration
├── public/             # Static assets
└── ...
\`\`\`

## 🛠️ Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build production application
- \`npm run start\` - Start production server
- \`npm run lint\` - Run ESLint
- \`npm run lint:fix\` - Fix ESLint issues
- \`npm run format\` - Format code with Prettier
- \`npm run type-check\` - Run TypeScript type checking
- \`npm run analyze\` - Analyze bundle size

## 🔧 Configuration

### GraphQL Schema

The application expects the following GraphQL schema:

\`\`\`graphql
type posts {
  id: Int!
  content: String!
  likes: numeric!
  created_at: timestamptz!
  age: Int
  gender: String
  comments: [comments!]!
}

type comments {
  id: Int!
  content: String!
  likes: numeric!
  created_at: timestamptz!
  post_id: Int!
}
\`\`\`

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| \`NEXT_PUBLIC_HASURA_GRAPHQL_URL\` | Hasura GraphQL endpoint | Yes |
| \`NEXT_PUBLIC_HASURA_WS_URL\` | Hasura WebSocket endpoint | Yes |
| \`HASURA_ADMIN_SECRET\` | Hasura admin secret | Yes |
| \`NEXT_PUBLIC_VERCEL_ANALYTICS_ID\` | Vercel Analytics ID | No |

## 🎨 Customization

### Theme

Customize the appearance by modifying \`theme/index.js\`:

\`\`\`javascript
import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  // Your custom theme configuration
});

export default theme;
\`\`\`

### Components

All components are built with Chakra UI and follow a consistent design system. Modify components in the \`components/\` directory.

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables in the Vercel dashboard
3. Deploy automatically on every push

### Other Platforms

The application can be deployed on any platform that supports Next.js:

\`\`\`bash
npm run build
npm run start
\`\`\`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Run linting and formatting before committing

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Contact the maintainers

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Chakra UI](https://chakra-ui.com/) - Simple, modular, and accessible component library
- [Apollo Client](https://www.apollographql.com/docs/react/) - Comprehensive state management library for JavaScript
- [Hasura](https://hasura.io/) - Instant GraphQL APIs
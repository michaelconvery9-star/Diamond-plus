# Diamond-plus Setup Guide

## Prerequisites
- Node.js 18+
- npm/yarn
- PostgreSQL 14+
- Xcode (macOS, for iOS development)
- Android Studio (for Android development)
- Expo CLI or EAS CLI

## Installation

### 1. Clone & Install
```bash
git clone https://github.com/michaelconvery9-star/Diamond-plus.git
cd Diamond-plus
```

### 2. Mobile Setup
```bash
cd mobile
npm install
# or
yarn install
```

### 3. Backend Setup
```bash
cd ../backend
npm install
cp .env.example .env
# Update .env with your credentials
```

### 4. Database Setup
```bash
cd ../database
psql -U postgres -f init.sql
npm run migrate
```

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/diamond_plus
STRIPE_SECRET_KEY=your_stripe_key
ADMOB_APP_ID=your_admob_id
IRONSOURCE_APP_KEY=your_ironsource_key
JWT_SECRET=your_jwt_secret
BUILDER_EMAIL=michaelconvery9@gmail.com
TRANSACTION_FEE=0.07
```

### Mobile (.env)
```
REACT_APP_API_URL=http://localhost:3000
REACT_APP_ADMOB_APP_ID=your_admob_id
REACT_APP_IRONSOURCE_APP_KEY=your_ironsource_key
```

## Development

### Run Backend
```bash
cd backend
npm run dev
```

### Run Mobile (iOS)
```bash
cd mobile
npx expo start
# Press 'i' for iOS
```

### Run Mobile (Android)
```bash
cd mobile
npx expo start
# Press 'a' for Android
```

## Testing
```bash
# Backend tests
cd backend && npm test

# Mobile tests
cd mobile && npm test
```

## Deployment

See `DEPLOYMENT.md` for iOS App Store, Google Play, and alternative app store instructions.

## Real-Time Learning

The app includes self-learning algorithms for:
- Ad network performance optimization
- User behavior analytics
- Payment flow improvements
- Revenue maximization

See `ml-models/` for algorithm details.

# Deployment Guide

Multi-store deployment strategy for Diamond-plus.

## Pre-Deployment Checklist
- [ ] All tests passing
- [ ] App signed with appropriate certificates
- [ ] Privacy policy & terms of service updated
- [ ] Ad network accounts configured
- [ ] Payment processing credentials in place
- [ ] Analytics tracking verified

## Store Deployment Order (by priority & ease)

### 1. Google Play Store
**Timeline**: ~2-4 hours after submission

**Steps**:
1. Build APK/AAB with EAS Build
2. Upload to Google Play Console
3. Fill out app store listing
4. Submit for review

**Command**:
```bash
cd mobile
eas build -p android --release
```

### 2. Apple App Store
**Timeline**: ~24-48 hours review time

**Steps**:
1. Build for iOS with EAS
2. Upload via App Store Connect
3. Fill app metadata
4. Submit for review

**Command**:
```bash
cd mobile
eas build -p ios --release
eas submit -p ios
```

### 3. Alternative Stores (High CPM regions)
- **Samsung Galaxy Store** (Korea, high CPM)
- **Huawei AppGallery** (China, Asia)
- **Amazon Appstore**
- **Xiaomi GetApps**
- **OPPO Store** (Asia)

### 4. Web Deployment (PWA Home Screen)
```bash
cd mobile
npm run build:web
# Deploy to Netlify/Vercel
```

## Build Configuration

### Android Release Build
```json
{
  "android": {
    "versionCode": 1,
    "release": {
      "buildType": "release"
    }
  }
}
```

### iOS Release Build
```json
{
  "ios": {
    "bundleIdentifier": "com.michaelconvery.diamondplus"
  }
}
```

## Real-Time Monitoring

After deployment, monitor:
- App crashes via Sentry
- Ad network performance via analytics dashboard
- Revenue metrics in real-time
- User behavior patterns
- Payment processing status

## Version Management
- Increment `versionCode` (Android) with every release
- Increment `CFBundleVersion` (iOS) with every release
- Use semantic versioning in app.json

## Rollback Procedure
If critical issues occur:
1. Pause new store submissions
2. Issue hotfix build
3. Re-submit to stores
4. Notify users via in-app alert

## Post-Launch Optimization
The app will automatically:
- Switch to highest-CPM ad networks
- Optimize ad placement based on user engagement
- Adjust payment flow based on conversion data
- Learn from user behavior patterns in real-time

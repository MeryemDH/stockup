# OTP Delivery System Refactoring - Implementation Guide

## Overview

This document describes the centralized OTP delivery system using Twilio that has been integrated into your authentication flow. The system supports both SMS and WhatsApp channels and respects user notification preferences.

## Architecture

### New Services Created

#### 1. **TwilioService** (`src/mail/twilio.service.ts`)

- **Purpose**: Centralized messaging gateway for Twilio integration
- **Features**:
  - Supports SMS and WhatsApp channels
  - Production mode: Uses Twilio SDK
  - Non-production mode: Logs messages (simulated)
- **Key Methods**:
  - `sendSms(to, message)` - Send SMS via Twilio
  - `sendWhatsApp(to, message)` - Send WhatsApp via Twilio
  - `sendMessage(channel, to, message)` - Generic method for routing

#### 2. **OtpService** (`src/mail/otp.service.ts`)

- **Purpose**: OTP business logic and delivery
- **Features**:
  - Formats OTP messages with expiry information
  - Captures user notification channel preferences
  - Delegates sending to TwilioService
- **Key Methods**:
  - `sendOtp(phoneNumber, otp, channel)` - Send OTP via preferred channel

### Modified Files

#### 1. **AuthService** (`src/features/auth/auth.service.ts`)

- **Removed**: `simulateSendSms()` private method
- **Injected**: `OtpService` dependency
- **Updated Methods**:
  - `signUp()`:
    - Passes user to OTP service instead of direct SMS simulation
    - Sets default channel to "SMS" for new users
  - `resendPin()`:
    - Respects user's `profile.notificationChannel` preference
    - Sends OTP via user's preferred channel

#### 2. **MailModule** (`src/mail/mail.module.ts`)

- **Added Providers**: TwilioService, OtpService
- **Exported**: Both new services for dependency injection

#### 3. **AuthModule** (`src/features/auth/auth.module.ts`)

- **Cleaned up**: Removed duplicate JwtStrategy from providers
- **Dependency**: Already imports MailModule (which now exports OtpService)

#### 4. **AppModule** (`src/app/app.module.ts`)

- **Imported**: `twilioConfig`
- **Updated**: ConfigModule.forRoot load array to include Twilio configuration

#### 5. **Twilio Configuration** (`src/config/twilio.config.ts`) - NEW FILE

- Registers Twilio credentials as NestJS configuration
- Loads environment variables for production Twilio integration

## Environment Variables

Add these to your `.env.production` file:

```bash
# Twilio Credentials
TWILIO_ACCOUNT_SID=your_account_sid_here
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890          # SMS sender phone number
TWILIO_WHATSAPP_NUMBER=+1234567890       # WhatsApp sender phone number

# Node Environment
NODE_ENV=production
```

For development/testing (`.env.development`):

```bash
# Twilio config can be blank in development - messages will be logged
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
TWILIO_WHATSAPP_NUMBER=

NODE_ENV=development
```

## Database Changes

The Prisma schema already includes the `NotificationChannel` enum:

```prisma
enum NotificationChannel {
  SMS
  WHATSAPP
}

model Profile {
  ...
  notificationChannel  NotificationChannel @default(SMS)
  ...
}
```

The system defaults new users to SMS channel. Users can update their channel preference via an API endpoint (you may want to implement this).

## Flow Diagrams

### SignUp Flow

```
signUp()
  ↓
Generate OTP + Hash PIN
  ↓
Create User + Profile (notificationChannel: "SMS")
  ↓
OtpService.sendOtp(phoneNumber, otp, "SMS")
  ↓
TwilioService.sendSms() or log (non-prod)
  ↓
Return verification token
```

### ResendPin Flow

```
resendPin()
  ↓
Fetch Profile (includes notificationChannel)
  ↓
Generate new OTP + Hash PIN
  ↓
OtpService.sendOtp(phoneNumber, otp, profile.notificationChannel)
  ↓
TwilioService.sendMessage() routes to SMS or WhatsApp
  ↓
Return { pinCodeIsSent: true }
```

### VerifyPin Flow

```
verifyPin()
  ↓
Validate verification token
  ↓
Compare OTP hash  ← NO TWILIO CALL
  ↓
Set isVerified = true
  ↓
Return { pinCodeIsValid: true }
```

No changes to the `verifyPin` method - it remains pure validation logic.

## Code Examples

### Sending OTP (Internal Usage)

```typescript
// From AuthService
const pin = generatePin();
const hashedPin = await this.hashValue(pin);

// Send via user's preferred channel
await this.otpService.sendOtp(
  phoneNumber,
  pin,
  user.profile?.notificationChannel || 'SMS',
);
```

### Twilio Service in Production

```typescript
// TwilioService automatically:
// 1. Detects NODE_ENV === 'production'
// 2. Initializes Twilio SDK with credentials
// 3. Sends actual SMS/WhatsApp
```

### Twilio Service in Development

```typescript
// TwilioService automatically:
// 1. Detects NODE_ENV !== 'production'
// 2. Logs message instead of sending
// Output: [SIMULATION - SMS] → +1234567890\nMessage: Your OTP...
```

## Installation & Setup

### 1. Install Twilio SDK

```bash
npm install twilio
# or
pnpm add twilio
```

### 2. Update Prisma (Already Done)

The schema already has `NotificationChannel` enum and `notificationChannel` field. Run migrations if needed:

```bash
npx prisma migrate dev
```

### 3. Set Environment Variables

See "Environment Variables" section above.

### 4. Test the Integration

```bash
# Development (simulation mode)
NODE_ENV=development npm run start:dev

# Production (actual Twilio)
NODE_ENV=production npm run start
```

## Features

✅ **Centralized Messaging** - All SMS/WhatsApp logic in one service  
✅ **User Preferences** - Respects notification channel setting  
✅ **Clean Architecture** - Controller → Service → Service pattern  
✅ **Non-Production Safety** - Logs instead of sending in dev/test  
✅ **Formatted Messages** - OTP includes expiry information  
✅ **SOLID Principles** - Single Responsibility, Dependency Injection  
✅ **TypeScript Strict** - Full type safety  
✅ **Backward Compatible** - Existing DTOs unchanged

## Future Enhancements

1. **User Preference API** - Allow users to change notification channel
2. **Retry Logic** - Exponential backoff for failed deliveries
3. **Delivery Tracking** - Store delivery status in database
4. **Rate Limiting** - Prevent OTP spamming per user
5. **Template System** - Support custom OTP message templates
6. **Multi-Region** - Route messages based on user region

## Troubleshooting

### OTP not sending in production

- ✅ Check `NODE_ENV=production` is set
- ✅ Verify Twilio credentials in environment variables
- ✅ Check Twilio account balance and phone number verification
- ✅ Review application logs for Twilio errors

### OTP not logging in development

- ✅ Ensure `NODE_ENV !== production`
- ✅ Check application logger configuration
- ✅ Verify OtpService is injected in AuthService

### Twilio SDK not found

```bash
# Install missing dependency
npm install twilio
```

## Testing

### Unit Test Example

```typescript
describe('OtpService', () => {
  it('should send OTP via SMS', async () => {
    const spy = jest.spyOn(twilioService, 'sendSms');
    await otpService.sendOtp('+1234567890', '123456', 'SMS');
    expect(spy).toHaveBeenCalledWith('+1234567890', expect.any(String));
  });

  it('should send OTP via WhatsApp', async () => {
    const spy = jest.spyOn(twilioService, 'sendWhatsApp');
    await otpService.sendOtp('+1234567890', '123456', 'WHATSAPP');
    expect(spy).toHaveBeenCalledWith('+1234567890', expect.any(String));
  });
});
```

## Summary of Changes

| File                                | Change Type | Details                                        |
| ----------------------------------- | ----------- | ---------------------------------------------- |
| `src/mail/twilio.service.ts`        | NEW         | Centralized Twilio gateway                     |
| `src/mail/otp.service.ts`           | NEW         | OTP delivery business logic                    |
| `src/config/twilio.config.ts`       | NEW         | Twilio environment config                      |
| `src/features/auth/auth.service.ts` | MODIFIED    | Removed simulateSendSms, integrated OtpService |
| `src/mail/mail.module.ts`           | MODIFIED    | Exports TwilioService & OtpService             |
| `src/features/auth/auth.module.ts`  | MODIFIED    | Cleaned up duplicate providers                 |
| `src/app/app.module.ts`             | MODIFIED    | Added twilioConfig to ConfigModule             |

---

**Total Lines Added**: ~250  
**Total Lines Removed**: ~35  
**Breaking Changes**: None (DTOs unchanged)  
**Migration Required**: Database optional (Enum already exists)

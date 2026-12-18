// Prototype settings. Override any of these in .env.local.
export const config = {
  databaseFile: process.env.DATABASE_FILE ?? "./data/jenico.db",
  mockOtpCode: process.env.MOCK_OTP_CODE ?? "123456",
  adminEmail: (process.env.ADMIN_EMAIL ?? "admin@jenicomart.com").toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD ?? "jenico",
  demoMode: (process.env.DEMO_MODE ?? "true") !== "false",
  sessionDays: 30,
};

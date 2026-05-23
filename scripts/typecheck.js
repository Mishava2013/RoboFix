import { execSync } from 'node:child_process';

const files = [
  'src/config/billing.js',
  'src/lib/stripeClient.js',
  'src/lib/env.js',
  'src/lib/emailClient.js',
  'src/lib/emailTemplates.js',
  'src/lib/emailErrors.js',
  'src/lib/billingErrors.js',
  'src/lib/orderRules.js',
  'src/lib/partCompatibility.js',
  'src/lib/notificationRules.js',
  'src/lib/notificationCopy.js',
  'src/lib/diagnosticRules.js',
  'src/lib/healthScore.js',
  'src/lib/issueSeverity.js',
  'src/lib/repairCopy.js',
  'src/lib/approvalRules.js',
  'src/lib/guardianRules.js',
  'src/lib/adminGuards.js',
  'src/services/billingService.js',
  'src/services/subscriptionService.js',
  'src/services/partsCatalogService.js',
  'src/services/orderService.js',
  'src/services/autoOrderService.js',
  'src/services/notificationService.js',
  'src/services/reminderSchedulerService.js',
  'src/services/emailDeliveryService.js',
  'src/services/diagnosticsEngineService.js',
  'src/services/scanTrendService.js',
  'src/services/repairGuidanceService.js',
  'src/services/approvalService.js',
  'src/services/guardianService.js',
  'src/services/accountService.js',
  'src/services/supportService.js',
  'src/services/dataExportService.js',
  'src/services/adminService.js',
  'src/services/adminPartsService.js',
  'src/services/adminOrdersService.js',
  'api/billing/create-checkout-session.js',
  'api/billing/create-portal-session.js',
  'api/billing/webhook.js'
];

for (const file of files) {
  execSync(`node --check ${file}`, { stdio: 'inherit' });
}

console.log('Syntax checks passed.');

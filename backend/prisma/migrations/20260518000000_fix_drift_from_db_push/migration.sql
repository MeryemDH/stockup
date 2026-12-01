-- Add NOT_SUBMITTED variant to LegalVerificationStatus enum.
-- Must be in its own transaction (committed alone) before the value
-- can be referenced in a DEFAULT clause (PostgreSQL constraint).
ALTER TYPE "LegalVerificationStatus" ADD VALUE 'NOT_SUBMITTED';

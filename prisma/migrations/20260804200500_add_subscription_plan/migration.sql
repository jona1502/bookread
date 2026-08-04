CREATE TYPE "SubscriptionPlan" AS ENUM ('FREE', 'PLUS', 'FAMILY');

ALTER TABLE "User"
ADD COLUMN "subscriptionPlan" "SubscriptionPlan" NOT NULL DEFAULT 'FREE';

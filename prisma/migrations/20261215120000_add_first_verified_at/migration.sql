ALTER TABLE "User" ADD COLUMN "firstVerifiedAt" TIMESTAMP(3);

-- Existing verified accounts count as verified; never-verified ones stay NULL.
-- Accounts that own books or have a session must have been verified once
-- (sign-in requires verification), even if a later email change reset
-- "emailVerified"; mark them too so the cleanup job never deletes them.
UPDATE "User" u SET "firstVerifiedAt" = COALESCE(u."updatedAt", u."createdAt", now())
WHERE u."emailVerified" = true
   OR EXISTS (SELECT 1 FROM "Book" b WHERE b."userId" = u."id")
   OR EXISTS (SELECT 1 FROM "Session" s WHERE s."userId" = u."id");

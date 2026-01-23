/*
  Warnings:

  - You are about to drop the `Academy` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropIndex
DROP INDEX "Academy_domain_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Academy";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "academies" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "domain" TEXT,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "visibility" TEXT NOT NULL DEFAULT 'PUBLIC',
    "logo_url" TEXT,
    "banner_url" TEXT,
    "website_url" TEXT,
    "contact_email" TEXT,
    "contact_phone" TEXT,
    "address" TEXT,
    "description" TEXT,
    "specializations" TEXT,
    "established_year" INTEGER,
    "subscription_plan" TEXT NOT NULL DEFAULT 'FREE',
    "subscription_expires_at" DATETIME,
    "created_by" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "academy_applications" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "academy_name" TEXT NOT NULL,
    "description" TEXT,
    "contact_email" TEXT NOT NULL,
    "contact_phone" TEXT,
    "website_url" TEXT,
    "admin_name" TEXT NOT NULL,
    "admin_email" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "rejection_reason" TEXT,
    "submitted_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewed_at" DATETIME,
    "reviewed_by" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "academy_id" TEXT,
    CONSTRAINT "academy_applications_academy_id_fkey" FOREIGN KEY ("academy_id") REFERENCES "academies" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "academy_applications_reviewed_by_fkey" FOREIGN KEY ("reviewed_by") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "academy_settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "academy_id" TEXT NOT NULL,
    "enrollment_policy" TEXT NOT NULL DEFAULT 'OPEN',
    "max_students" INTEGER,
    "max_teachers" INTEGER,
    "allow_public_halaqas" BOOLEAN NOT NULL DEFAULT true,
    "require_approval_for_halaqas" BOOLEAN NOT NULL DEFAULT false,
    "custom_registration_fields" TEXT,
    "branding_config" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "academy_settings_academy_id_fkey" FOREIGN KEY ("academy_id") REFERENCES "academies" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "user_academy_roles" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "academy_id" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "joined_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "left_at" DATETIME,
    "invited_by" TEXT,
    "invitation_code" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "user_academy_roles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "user_academy_roles_academy_id_fkey" FOREIGN KEY ("academy_id") REFERENCES "academies" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "user_academy_roles_invited_by_fkey" FOREIGN KEY ("invited_by") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "academy_invitations" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "academy_id" TEXT NOT NULL,
    "invited_by" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "invitation_code" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "expires_at" DATETIME NOT NULL,
    "accepted_at" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "academy_invitations_academy_id_fkey" FOREIGN KEY ("academy_id") REFERENCES "academies" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "academy_invitations_invited_by_fkey" FOREIGN KEY ("invited_by") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'STUDENT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "academyId" TEXT,
    CONSTRAINT "User_academyId_fkey" FOREIGN KEY ("academyId") REFERENCES "academies" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_User" ("academyId", "createdAt", "email", "id", "name", "password", "role", "updatedAt") SELECT "academyId", "createdAt", "email", "id", "name", "password", "role", "updatedAt" FROM "User";
DROP TABLE "User";
ALTER TABLE "new_User" RENAME TO "User";
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE TABLE "new_Halaqa" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "type" TEXT NOT NULL DEFAULT 'GENERAL',
    "teacherId" TEXT NOT NULL,
    "academyId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Halaqa_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Halaqa_academyId_fkey" FOREIGN KEY ("academyId") REFERENCES "academies" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Halaqa" ("academyId", "createdAt", "description", "id", "teacherId", "title", "type", "updatedAt") SELECT "academyId", "createdAt", "description", "id", "teacherId", "title", "type", "updatedAt" FROM "Halaqa";
DROP TABLE "Halaqa";
ALTER TABLE "new_Halaqa" RENAME TO "Halaqa";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;

-- CreateIndex
CREATE UNIQUE INDEX "academies_domain_key" ON "academies"("domain");

-- CreateIndex
CREATE UNIQUE INDEX "academy_settings_academy_id_key" ON "academy_settings"("academy_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_academy_roles_user_id_academy_id_role_key" ON "user_academy_roles"("user_id", "academy_id", "role");

-- CreateIndex
CREATE UNIQUE INDEX "academy_invitations_invitation_code_key" ON "academy_invitations"("invitation_code");

/*
  Warnings:

  - You are about to drop the `Project` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Project" DROP CONSTRAINT "Project_admin_fkey";

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "pricingPlan" TEXT NOT NULL DEFAULT 'Basic';

-- DropTable
DROP TABLE "Project";

-- CreateTable
CREATE TABLE "project" (
    "id" TEXT NOT NULL,
    "awsProjectId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "projectCodeName" TEXT NOT NULL,
    "techStack" TEXT NOT NULL,
    "packageManager" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "admin" TEXT NOT NULL,
    "isArchived" BOOLEAN NOT NULL DEFAULT false,
    "isTrash" BOOLEAN NOT NULL DEFAULT false,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "project_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "project_admin_idx" ON "project"("admin");

-- AddForeignKey
ALTER TABLE "project" ADD CONSTRAINT "project_admin_fkey" FOREIGN KEY ("admin") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

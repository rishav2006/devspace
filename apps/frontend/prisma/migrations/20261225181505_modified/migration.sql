/*
  Warnings:

  - You are about to drop the column `awsProjectId` on the `project` table. All the data in the column will be lost.
  - Added the required column `projectCodeName` to the `project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userCodeName` to the `user` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "project" DROP COLUMN "awsProjectId",
ADD COLUMN     "projectCodeName" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "userCodeName" TEXT NOT NULL;

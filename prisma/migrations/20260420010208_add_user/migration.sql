/*
  Warnings:

  - Added the required column `activities` to the `Lesson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `assessment` to the `Lesson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `duration` to the `Lesson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `notes` to the `Lesson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `objectives` to the `Lesson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rationale` to the `Lesson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resources` to the `Lesson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `subject` to the `Lesson` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Lesson" ADD COLUMN     "activities" TEXT NOT NULL,
ADD COLUMN     "assessment" TEXT NOT NULL,
ADD COLUMN     "duration" TEXT NOT NULL,
ADD COLUMN     "notes" TEXT NOT NULL,
ADD COLUMN     "objectives" TEXT NOT NULL,
ADD COLUMN     "rationale" TEXT NOT NULL,
ADD COLUMN     "resources" TEXT NOT NULL,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'draft',
ADD COLUMN     "subject" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

/*
  Warnings:

  - The values [only_me] on the enum `Post_visibility` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `post` MODIFY `visibility` ENUM('public', 'private', 'me', 'friends') NOT NULL DEFAULT 'public';

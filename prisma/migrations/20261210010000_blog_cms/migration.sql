-- AlterTable
ALTER TABLE `BlogPost` ADD COLUMN `category` VARCHAR(191) NULL,
    ADD COLUMN `isFeatured` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `planSlugs` JSON NULL,
    ADD COLUMN `readingTime` VARCHAR(191) NULL;

-- CreateIndex
CREATE INDEX `BlogPost_isFeatured_status_idx` ON `BlogPost`(`isFeatured`, `status`);


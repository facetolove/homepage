CREATE TABLE `newsCategories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nameZh` varchar(120) NOT NULL,
	`nameEn` varchar(120),
	`isActive` int NOT NULL DEFAULT 1,
	`sortOrder` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `newsCategories_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `siteAnnouncements` ADD `newsCategoryId` int;--> statement-breakpoint
ALTER TABLE `siteAnnouncements` ADD `imageUrl` varchar(1024);--> statement-breakpoint
ALTER TABLE `siteEvents` ADD `newsCategoryId` int;
CREATE TABLE `sitePageConfigurations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(64) NOT NULL,
	`isEnabled` int NOT NULL DEFAULT 1,
	`showInNavigation` int NOT NULL DEFAULT 1,
	`navOrder` int NOT NULL DEFAULT 0,
	`updatedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sitePageConfigurations_id` PRIMARY KEY(`id`),
	CONSTRAINT `sitePageConfigurations_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `sitePageSections` (
	`id` int AUTO_INCREMENT NOT NULL,
	`pageSlug` varchar(64) NOT NULL,
	`sectionKey` varchar(80) NOT NULL,
	`titleZh` varchar(255) NOT NULL,
	`titleEn` varchar(255),
	`bodyZh` text,
	`bodyEn` text,
	`imageUrl` varchar(1024),
	`actionLabelZh` varchar(120),
	`actionLabelEn` varchar(120),
	`actionUrl` varchar(1024),
	`isEnabled` int NOT NULL DEFAULT 1,
	`sortOrder` int NOT NULL DEFAULT 0,
	`updatedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sitePageSections_id` PRIMARY KEY(`id`)
);

CREATE TABLE `mediaLinks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`label` varchar(255) NOT NULL,
	`labelEn` varchar(255),
	`labelJa` varchar(255),
	`category` enum('music','video') NOT NULL DEFAULT 'music',
	`url` varchar(1024) NOT NULL,
	`sortOrder` int NOT NULL DEFAULT 0,
	`isPublished` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `mediaLinks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `siteAnnouncements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`titleZh` varchar(255) NOT NULL,
	`titleEn` varchar(255),
	`titleJa` varchar(255),
	`bodyZh` text,
	`bodyEn` text,
	`bodyJa` text,
	`actionUrl` varchar(1024),
	`isActive` int NOT NULL DEFAULT 1,
	`startsAt` timestamp,
	`endsAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `siteAnnouncements_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `siteAssets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fileName` varchar(255) NOT NULL,
	`mimeType` varchar(100) NOT NULL,
	`storageKey` varchar(1024) NOT NULL,
	`url` varchar(1024) NOT NULL,
	`altText` varchar(255),
	`uploadedBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `siteAssets_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `siteEvents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`titleZh` varchar(255) NOT NULL,
	`titleEn` varchar(255),
	`titleJa` varchar(255),
	`descriptionZh` text,
	`descriptionEn` text,
	`descriptionJa` text,
	`externalUrl` varchar(1024),
	`imageUrl` varchar(1024),
	`eventAt` timestamp,
	`isPublished` int NOT NULL DEFAULT 1,
	`sortOrder` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `siteEvents_id` PRIMARY KEY(`id`)
);

ALTER TABLE `siteAssets` ADD `isPublished` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `siteAssets` ADD `galleryGroup` varchar(120);--> statement-breakpoint
ALTER TABLE `siteAssets` ADD `sortOrder` int DEFAULT 0 NOT NULL;
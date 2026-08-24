CREATE TABLE `contentSubmissionAttachments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`submissionId` int NOT NULL,
	`fileName` varchar(255) NOT NULL,
	`mimeType` varchar(100) NOT NULL,
	`storageKey` varchar(1024) NOT NULL,
	`url` varchar(1024) NOT NULL,
	`sizeBytes` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `contentSubmissionAttachments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `contentSubmissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`submittedBy` int NOT NULL,
	`submitterName` varchar(255),
	`contactEmail` varchar(320),
	`category` enum('event','music','video','story','photo','update','other') NOT NULL,
	`desiredAction` enum('add','replace','revise','idea') NOT NULL,
	`targetArea` enum('home','about','whatWeDo','resources','news','events','contact','unsure') NOT NULL,
	`sourceLanguage` enum('zh','en','ja') NOT NULL DEFAULT 'zh',
	`title` varchar(255) NOT NULL,
	`summary` varchar(500),
	`story` text,
	`referenceUrl` varchar(1024),
	`status` enum('submitted','reviewing','returned','approved','published') NOT NULL DEFAULT 'submitted',
	`adminNote` text,
	`reviewedBy` int,
	`reviewedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `contentSubmissions_id` PRIMARY KEY(`id`)
);

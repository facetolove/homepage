CREATE TABLE `contentSubmissionReviewHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`submissionId` int NOT NULL,
	`status` enum('submitted','reviewing','returned','approved','rejected','published') NOT NULL,
	`note` text,
	`reviewedBy` int NOT NULL,
	`reviewerName` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `contentSubmissionReviewHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `contentSubmissions` MODIFY COLUMN `status` enum('submitted','reviewing','returned','approved','rejected','published') NOT NULL DEFAULT 'submitted';
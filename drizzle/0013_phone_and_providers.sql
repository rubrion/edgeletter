-- Phone confirmed by a code (WhatsApp or SMS), asked once at the next visit after
-- sign-in; Microsoft and GitHub sign-in (oauth_accounts.provider is plain text, so
-- the new providers need no change there).
ALTER TABLE `users` ADD COLUMN `phone` text;
--> statement-breakpoint
ALTER TABLE `users` ADD COLUMN `phone_verified_at` integer;
--> statement-breakpoint
CREATE TABLE `otp_sends` (
	`who` text NOT NULL,
	`day` text NOT NULL,
	`count` integer DEFAULT 0 NOT NULL,
	`last_at` integer NOT NULL,
	PRIMARY KEY(`who`, `day`)
);

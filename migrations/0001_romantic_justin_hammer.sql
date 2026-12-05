CREATE TABLE `AssetUsefulLife` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`value` text NOT NULL,
	`slug` text NOT NULL,
	`isActive` integer DEFAULT true NOT NULL,
	`description` text NOT NULL,
	`examples` text NOT NULL,
	`years` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `AssetUsefulLife_value_unique` ON `AssetUsefulLife` (`value`);--> statement-breakpoint
CREATE UNIQUE INDEX `AssetUsefulLife_slug_unique` ON `AssetUsefulLife` (`slug`);--> statement-breakpoint
CREATE TABLE `FunctionalClass` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`value` text NOT NULL,
	`slug` text NOT NULL,
	`isActive` integer DEFAULT true NOT NULL,
	`description` text NOT NULL,
	`examples` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `FunctionalClass_value_unique` ON `FunctionalClass` (`value`);--> statement-breakpoint
CREATE UNIQUE INDEX `FunctionalClass_slug_unique` ON `FunctionalClass` (`slug`);--> statement-breakpoint
CREATE TABLE `LedgerAccount` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`value` text NOT NULL,
	`slug` text NOT NULL,
	`isActive` integer DEFAULT true NOT NULL,
	`description` text NOT NULL,
	`isAddReceiptItemCompatible` integer DEFAULT false
);
--> statement-breakpoint
CREATE UNIQUE INDEX `LedgerAccount_value_unique` ON `LedgerAccount` (`value`);--> statement-breakpoint
CREATE UNIQUE INDEX `LedgerAccount_slug_unique` ON `LedgerAccount` (`slug`);
CREATE TABLE `cricbuzz_cache` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cacheKey` varchar(100) NOT NULL,
	`data` json NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp NOT NULL,
	CONSTRAINT `cricbuzz_cache_id` PRIMARY KEY(`id`),
	CONSTRAINT `cricbuzz_cache_cacheKey_unique` UNIQUE(`cacheKey`)
);
--> statement-breakpoint
CREATE INDEX `cache_key_idx` ON `cricbuzz_cache` (`cacheKey`);--> statement-breakpoint
CREATE INDEX `expires_at_idx` ON `cricbuzz_cache` (`expiresAt`);
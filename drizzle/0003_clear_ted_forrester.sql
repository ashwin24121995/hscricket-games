CREATE TABLE `cricket_data_cache` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cacheKey` varchar(100) NOT NULL,
	`data` text NOT NULL,
	`updatedAt` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp NOT NULL,
	CONSTRAINT `cricket_data_cache_id` PRIMARY KEY(`id`),
	CONSTRAINT `cricket_data_cache_cacheKey_unique` UNIQUE(`cacheKey`)
);

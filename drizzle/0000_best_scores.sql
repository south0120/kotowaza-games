CREATE TABLE `best_scores` (
  `game` text NOT NULL,
  `period` text NOT NULL,
  `player` text NOT NULL,
  `name` text NOT NULL,
  `score` integer NOT NULL,
  PRIMARY KEY(`game`, `period`, `player`)
);
--> statement-breakpoint
CREATE INDEX `scores_by_game_period` ON `best_scores` (`game`, `period`, `score`);

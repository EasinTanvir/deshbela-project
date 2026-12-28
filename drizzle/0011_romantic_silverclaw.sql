ALTER TABLE "ad_scripts" ADD COLUMN "page" text DEFAULT 'home' NOT NULL;--> statement-breakpoint
ALTER TABLE "ad_scripts" ADD COLUMN "position" text DEFAULT 'side' NOT NULL;--> statement-breakpoint
ALTER TABLE "ad_scripts" ADD COLUMN "ad_count" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "ad_scripts" ADD COLUMN "every_paragraphs" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
UPDATE "ad_scripts" SET "position" = CASE WHEN "size" = 'rectangle' THEN 'side' ELSE 'middle' END;--> statement-breakpoint
UPDATE "ad_scripts" SET "page" = CASE WHEN "pages" ? 'all' OR "pages" ? 'home' THEN 'home' WHEN "pages" ? 'article' THEN 'article' ELSE COALESCE("pages"->>0, 'home') END;

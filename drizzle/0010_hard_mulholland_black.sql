CREATE TABLE "earning_marks" (
	"article_id" text NOT NULL,
	"user_id" text NOT NULL,
	"start_views" integer DEFAULT 0 NOT NULL,
	"paid_views" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "earning_marks_article_id_user_id_pk" PRIMARY KEY("article_id","user_id")
);
--> statement-breakpoint
CREATE TABLE "payout_items" (
	"id" text PRIMARY KEY NOT NULL,
	"payout_id" text NOT NULL,
	"article_id" text NOT NULL,
	"from_views" integer NOT NULL,
	"to_views" integer NOT NULL,
	"amount" double precision NOT NULL
);
--> statement-breakpoint
ALTER TABLE "earning_marks" ADD CONSTRAINT "earning_marks_article_id_articles_id_fk" FOREIGN KEY ("article_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "earning_marks" ADD CONSTRAINT "earning_marks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payout_items" ADD CONSTRAINT "payout_items_payout_id_reporter_payouts_id_fk" FOREIGN KEY ("payout_id") REFERENCES "public"."reporter_payouts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payout_items" ADD CONSTRAINT "payout_items_article_id_articles_id_fk" FOREIGN KEY ("article_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
CREATE TABLE "reporter_messages" (
	"id" text PRIMARY KEY NOT NULL,
	"reporter_id" text NOT NULL,
	"sender_id" text,
	"subject" text NOT NULL,
	"body" text NOT NULL,
	"emailed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "reporter_payouts" (
	"id" text PRIMARY KEY NOT NULL,
	"reporter_id" text NOT NULL,
	"amount" double precision NOT NULL,
	"note" text DEFAULT '' NOT NULL,
	"recorded_by" text,
	"paid_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
ALTER TABLE "podcast_episodes" ALTER COLUMN "audio_media_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "podcast_episodes" ADD COLUMN "audio_url" text;--> statement-breakpoint
ALTER TABLE "reporter_messages" ADD CONSTRAINT "reporter_messages_reporter_id_users_id_fk" FOREIGN KEY ("reporter_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reporter_messages" ADD CONSTRAINT "reporter_messages_sender_id_users_id_fk" FOREIGN KEY ("sender_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reporter_payouts" ADD CONSTRAINT "reporter_payouts_reporter_id_users_id_fk" FOREIGN KEY ("reporter_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reporter_payouts" ADD CONSTRAINT "reporter_payouts_recorded_by_users_id_fk" FOREIGN KEY ("recorded_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
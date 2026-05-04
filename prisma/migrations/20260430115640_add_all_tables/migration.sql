/*
  Warnings:

  - Added the required column `updated_at` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `username` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "offers" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "external_id" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "source_object_id" TEXT,
    "source_reference" TEXT,
    "source_type" TEXT,
    "source_created_at" DATETIME,
    "source_last_update_at" DATETIME,
    "creator_id" TEXT,
    "company_id" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "description_preview" TEXT,
    "raw_description" TEXT,
    "company_name" TEXT NOT NULL,
    "company_logo_url" TEXT,
    "company_website_url" TEXT,
    "small_company_handle" TEXT,
    "small_company_external_id" TEXT,
    "small_company_seo_alias" TEXT,
    "small_company_type" TEXT,
    "small_company_type_explicit" TEXT,
    "small_company_sectors" TEXT,
    "small_company_fallback_gallery_url" TEXT,
    "small_company_gallery_handle" TEXT,
    "location" TEXT NOT NULL,
    "formatted_places" TEXT,
    "geoloc_lat" REAL,
    "geoloc_lng" REAL,
    "contract_type" TEXT,
    "details_contract_permanent" BOOLEAN,
    "salary_min" INTEGER,
    "salary_max" INTEGER,
    "salary_currency" TEXT,
    "salary_recurrence" TEXT,
    "salary_max_per_year" INTEGER,
    "details_accept_remote" TEXT,
    "details_currencies" TEXT,
    "details_locales" TEXT,
    "details_places" TEXT,
    "details_profession_ids" TEXT,
    "details_required_experience" TEXT,
    "details_required_experience_pro" TEXT,
    "details_start" TEXT,
    "remote_policy_frequency" TEXT,
    "remote_policy_days_per_week" INTEGER,
    "profession_algolia_keyword" TEXT,
    "profession_lang_content" TEXT,
    "helmet_handle" TEXT,
    "seo_alias" TEXT,
    "premium_data" TEXT,
    "source_payload" TEXT,
    "application_30_days" INTEGER,
    "ranking" REAL,
    "original_url" TEXT,
    "published_at" DATETIME NOT NULL,
    "expires_at" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'active',
    "ingested_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "offer_contract_types" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "offer_id" TEXT NOT NULL,
    "contract_type" TEXT NOT NULL,
    CONSTRAINT "offer_contract_types_offer_id_fkey" FOREIGN KEY ("offer_id") REFERENCES "offers" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "offer_skills" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "offer_id" TEXT NOT NULL,
    "skill_name" TEXT NOT NULL,
    "skill_value" REAL,
    CONSTRAINT "offer_skills_offer_id_fkey" FOREIGN KEY ("offer_id") REFERENCES "offers" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "offer_application_stats" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "offer_id" TEXT NOT NULL,
    "all_time_acceptance_rate" REAL,
    "all_time_reply_time" REAL,
    "last_30_days_acceptance_rate" REAL,
    "last_30_days_reply_time" REAL,
    "updated_at_epoch" BIGINT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "offer_application_stats_offer_id_fkey" FOREIGN KEY ("offer_id") REFERENCES "offers" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "offer_analytics" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "offer_id" TEXT NOT NULL,
    "applications" BIGINT,
    "apply_btn_clicks" BIGINT,
    "ats_applications" BIGINT,
    "cta" REAL,
    "ctr" REAL,
    "remote_applications" BIGINT,
    "total_applications" BIGINT,
    "visits_count" BIGINT,
    "updated_at_epoch" BIGINT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "offer_analytics_offer_id_fkey" FOREIGN KEY ("offer_id") REFERENCES "offers" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "saved_offers" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" INTEGER NOT NULL,
    "offer_id" TEXT NOT NULL,
    "saved_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "saved_offers_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "saved_offers_offer_id_fkey" FOREIGN KEY ("offer_id") REFERENCES "offers" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "offer_tags" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "offer_id" TEXT NOT NULL,
    "tag" TEXT NOT NULL,
    CONSTRAINT "offer_tags_offer_id_fkey" FOREIGN KEY ("offer_id") REFERENCES "offers" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "offer_ai_data" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "offer_id" TEXT NOT NULL,
    "keywords" TEXT,
    "summary" TEXT,
    "tech_stack" TEXT,
    CONSTRAINT "offer_ai_data_offer_id_fkey" FOREIGN KEY ("offer_id") REFERENCES "offers" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_users" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'user',
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "login_attempts" INTEGER NOT NULL DEFAULT 0,
    "locked_until" DATETIME,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);
INSERT INTO "new_users" ("email", "id", "password_hash", "role") SELECT "email", "id", "password_hash", "role" FROM "users";
DROP TABLE "users";
ALTER TABLE "new_users" RENAME TO "users";
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "offers_source_status_idx" ON "offers"("source", "status");

-- CreateIndex
CREATE INDEX "offers_published_at_idx" ON "offers"("published_at");

-- CreateIndex
CREATE INDEX "offers_company_name_idx" ON "offers"("company_name");

-- CreateIndex
CREATE INDEX "offers_geoloc_lat_geoloc_lng_idx" ON "offers"("geoloc_lat", "geoloc_lng");

-- CreateIndex
CREATE UNIQUE INDEX "offers_external_id_source_key" ON "offers"("external_id", "source");

-- CreateIndex
CREATE INDEX "offer_contract_types_offer_id_idx" ON "offer_contract_types"("offer_id");

-- CreateIndex
CREATE UNIQUE INDEX "offer_contract_types_offer_id_contract_type_key" ON "offer_contract_types"("offer_id", "contract_type");

-- CreateIndex
CREATE INDEX "offer_skills_skill_name_idx" ON "offer_skills"("skill_name");

-- CreateIndex
CREATE UNIQUE INDEX "offer_skills_offer_id_skill_name_key" ON "offer_skills"("offer_id", "skill_name");

-- CreateIndex
CREATE UNIQUE INDEX "offer_application_stats_offer_id_key" ON "offer_application_stats"("offer_id");

-- CreateIndex
CREATE UNIQUE INDEX "offer_analytics_offer_id_key" ON "offer_analytics"("offer_id");

-- CreateIndex
CREATE UNIQUE INDEX "saved_offers_user_id_offer_id_key" ON "saved_offers"("user_id", "offer_id");

-- CreateIndex
CREATE UNIQUE INDEX "offer_tags_offer_id_tag_key" ON "offer_tags"("offer_id", "tag");

-- CreateIndex
CREATE UNIQUE INDEX "offer_ai_data_offer_id_key" ON "offer_ai_data"("offer_id");

CREATE TABLE IF NOT EXISTS users (
    id            CHAR(36)     NOT NULL DEFAULT (UUID()),
    email         VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    username      VARCHAR(100) NOT NULL,
    role          ENUM('user', 'admin') NOT NULL DEFAULT 'user',
    is_active     BOOLEAN      NOT NULL DEFAULT TRUE,

    login_attempts TINYINT UNSIGNED NOT NULL DEFAULT 0,
    locked_until   DATETIME     NULL DEFAULT NULL,

    created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email (email),
    UNIQUE KEY uq_users_username (username)
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS offers (
    id                              CHAR(36)      NOT NULL DEFAULT (UUID()),
    external_id                     VARCHAR(255)  NOT NULL,
    source                          VARCHAR(50)   NOT NULL,
    source_object_id                VARCHAR(255)  NULL,
    source_reference                VARCHAR(255)  NULL,
    source_type                     VARCHAR(100)  NULL,
    source_created_at               DATETIME      NULL,
    source_last_update_at           DATETIME      NULL,
    creator_id                      VARCHAR(255)  NULL,
    company_id                      VARCHAR(255)  NULL,

    title                           VARCHAR(255)  NOT NULL,
    description                     MEDIUMTEXT    NOT NULL,
    description_preview             TEXT          NULL,
    raw_description                 MEDIUMTEXT    NULL,

    company_name                    VARCHAR(255)  NOT NULL,
    company_logo_url                VARCHAR(512)  NULL,
    company_website_url             VARCHAR(512)  NULL,
    small_company_handle            VARCHAR(255)  NULL,
    small_company_external_id       VARCHAR(255)  NULL,
    small_company_seo_alias         VARCHAR(255)  NULL,
    small_company_type              VARCHAR(100)  NULL,
    small_company_type_explicit     VARCHAR(255)  NULL,
    small_company_sectors           JSON          NULL,
    small_company_fallback_gallery_url VARCHAR(512) NULL,
    small_company_gallery_handle    VARCHAR(255)  NULL,

    location                        VARCHAR(255)  NOT NULL,
    formatted_places                JSON          NULL,
    geoloc_lat                      DECIMAL(10,7) NULL,
    geoloc_lng                      DECIMAL(10,7) NULL,

    contract_type                   VARCHAR(50)   NULL,
    details_contract_permanent      BOOLEAN       NULL,

    salary_min                      INT UNSIGNED  NULL,
    salary_max                      INT UNSIGNED  NULL,
    salary_currency                 VARCHAR(16)   NULL,
    salary_recurrence               VARCHAR(50)   NULL,
    salary_max_per_year             INT UNSIGNED  NULL,

    details_accept_remote           JSON          NULL,
    details_currencies              JSON          NULL,
    details_locales                 JSON          NULL,
    details_places                  JSON          NULL,
    details_profession_ids          JSON          NULL,
    details_required_experience     JSON          NULL,
    details_required_experience_pro JSON          NULL,
    details_start                   JSON          NULL,
    remote_policy_frequency         VARCHAR(50)   NULL,
    remote_policy_days_per_week     TINYINT UNSIGNED NULL,

    profession_algolia_keyword      VARCHAR(255)  NULL,
    profession_lang_content         JSON          NULL,

    helmet_handle                   VARCHAR(255)  NULL,
    seo_alias                       VARCHAR(255)  NULL,
    premium_data                    JSON          NULL,
    source_payload                  JSON          NULL,

    application_30_days             INT UNSIGNED  NULL,
    ranking                         DOUBLE        NULL,

    original_url                    VARCHAR(512)  NULL,
    published_at                    DATETIME      NOT NULL,
    expires_at                      DATETIME      NULL,
    status                          ENUM('active', 'expired', 'removed') NOT NULL DEFAULT 'active',
    ingested_at                     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at                      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_offers_external_source (external_id, source),
    KEY idx_offers_source_status (source, status),
    KEY idx_offers_published_at (published_at),
    KEY idx_offers_company_name (company_name),
    KEY idx_offers_geoloc (geoloc_lat, geoloc_lng),
    CHECK (salary_min IS NULL OR salary_max IS NULL OR salary_min <= salary_max)
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS offer_contract_types (
    id            CHAR(36)    NOT NULL DEFAULT (UUID()),
    offer_id      CHAR(36)    NOT NULL,
    contract_type VARCHAR(50) NOT NULL,

    PRIMARY KEY (id),
    UNIQUE KEY uq_offer_contract_types_offer_contract (offer_id, contract_type),
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS offer_skills (
    id          CHAR(36)     NOT NULL DEFAULT (UUID()),
    offer_id    CHAR(36)     NOT NULL,
    skill_name  VARCHAR(255) NOT NULL,
    skill_value DOUBLE       NULL,

    PRIMARY KEY (id),
    UNIQUE KEY uq_offer_skills_offer_name (offer_id, skill_name),
    KEY idx_offer_skills_name (skill_name),
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS offer_application_stats (
    id                           CHAR(36)     NOT NULL DEFAULT (UUID()),
    offer_id                     CHAR(36)     NOT NULL,
    all_time_acceptance_rate     DOUBLE       NULL,
    all_time_reply_time          DOUBLE       NULL,
    last_30_days_acceptance_rate DOUBLE       NULL,
    last_30_days_reply_time      DOUBLE       NULL,
    updated_at_epoch             BIGINT UNSIGNED NULL,
    created_at                   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at                   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_offer_application_stats_offer (offer_id),
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS offer_analytics (
    id                  CHAR(36)        NOT NULL DEFAULT (UUID()),
    offer_id            CHAR(36)        NOT NULL,
    applications        BIGINT UNSIGNED NULL,
    apply_btn_clicks    BIGINT UNSIGNED NULL,
    ats_applications    BIGINT UNSIGNED NULL,
    cta                 DOUBLE          NULL,
    ctr                 DOUBLE          NULL,
    remote_applications BIGINT UNSIGNED NULL,
    total_applications  BIGINT UNSIGNED NULL,
    visits_count        BIGINT UNSIGNED NULL,
    updated_at_epoch    BIGINT UNSIGNED NULL,
    created_at          DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_offer_analytics_offer (offer_id),
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS saved_offers (
    id        CHAR(36)     NOT NULL DEFAULT (UUID()),
    user_id   CHAR(36)     NOT NULL,
    offer_id  CHAR(36)     NOT NULL,
    saved_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_saved_offers_user_offer (user_id, offer_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS offer_tags (
    id        CHAR(36)     NOT NULL DEFAULT (UUID()),
    offer_id  CHAR(36)     NOT NULL,
    tag       VARCHAR(50)  NOT NULL,

    PRIMARY KEY (id),
    UNIQUE KEY uq_offer_tags_offer_tag (offer_id, tag),
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS offer_ai_data (
    id              CHAR(36)     NOT NULL DEFAULT (UUID()),
    offer_id        CHAR(36)     NOT NULL,
    keywords        TEXT         NULL,
    category        VARCHAR(100) NULL,
    relevance_score FLOAT        NULL,
    summary         TEXT         NULL,
    processed_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_offer_ai_data_offer (offer_id),
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ingestion_logs (
    id               CHAR(36)      NOT NULL DEFAULT (UUID()),
    source           VARCHAR(50)   NOT NULL,
    status           ENUM('success', 'partial', 'failed') NOT NULL DEFAULT 'success',
    offers_fetched   INT UNSIGNED  NOT NULL DEFAULT 0,
    offers_inserted  INT UNSIGNED  NOT NULL DEFAULT 0,
    offers_updated   INT UNSIGNED  NOT NULL DEFAULT 0,
    duration_avg_ms  FLOAT         NULL,
    errors           TEXT          NULL,
    started_at       DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ended_at         DATETIME      NULL,

    PRIMARY KEY (id)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;
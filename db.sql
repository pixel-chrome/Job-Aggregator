CREATE DATABASE IF NOT EXISTS db_jobaggregator
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE db_jobaggregator;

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
    id                  CHAR(36)     NOT NULL DEFAULT (UUID()),
    external_id         VARCHAR(255) NOT NULL,
    source              VARCHAR(50)  NOT NULL,
    title               VARCHAR(255) NOT NULL,
    description         TEXT         NOT NULL,
    company_name        VARCHAR(255) NOT NULL,
    company_logo_url    VARCHAR(255),
    company_website_url VARCHAR(255),
    location            VARCHAR(255) NOT NULL,
    contract_type       ENUM('full-time', 'part-time', 'contract', 'internship') NOT NULL,
    salary_min          INT UNSIGNED NULL,
    salary_max          INT UNSIGNED NULL,
    original_url        VARCHAR(255),
    published_at        DATETIME     NOT NULL,
    expires_at          DATETIME,
    status              ENUM('active', 'expired', 'removed') NOT NULL DEFAULT 'active',
    ingested_at         DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_offers_external_source (external_id, source)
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
BEGIN;
CREATE TABLE IF NOT EXISTS properties (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    street VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(50) NOT NULL,
    zip_code VARCHAR(20) NOT NULL,
    price INT NOT NULL,
    bedrooms INT NOT NULL,
    bathrooms DECIMAL(3,1) NOT NULL,
    square_feet INT NOT NULL,
    image_url TEXT NOT NULL,
    image_alt TEXT NOT NULL,
    property_type VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS sponsors (
    id VARCHAR(64) PRIMARY KEY,
    business_name VARCHAR(255) NOT NULL,
    headline VARCHAR(255) NOT NULL,
    cta_text VARCHAR(100) NOT NULL,
    target_url TEXT NOT NULL,
    logo_url TEXT NOT NULL,
    logo_alt TEXT NOT NULL
);


ALTER TABLE properties ADD COLUMN IF NOT EXISTS approved boolean NOT NULL DEFAULT true;
ALTER TABLE sponsors ADD COLUMN IF NOT EXISTS starts_at timestamptz NOT NULL DEFAULT '2025-01-01';
ALTER TABLE sponsors ADD COLUMN IF NOT EXISTS ends_at timestamptz NOT NULL DEFAULT '2099-01-01';
ALTER TABLE sponsors ADD COLUMN IF NOT EXISTS priority integer NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS properties_search ON properties (property_type, price) WHERE approved;

INSERT INTO properties
  (id, title, street, city, state, zip_code, price, bedrooms, bathrooms, square_feet, image_url, image_alt, property_type)
VALUES
  ('prop-101','Mid-Century Modern Villa','1428 Elm Avenue','Pasadena','CA','91104',1250000,3,2,2100,'/house.svg','Illustration of a single-story home with a front garden','single-family'),
  ('prop-102','Old Town Courtyard Condo','645 Arbor Lane','Pasadena','CA','91105',625000,2,2,1150,'/condo.svg','Illustration of a two-story building with balconies','condo'),
  ('prop-103','Foothill Terrace Townhouse','816 Laurel Way','Altadena','CA','91001',740000,3,2.5,1580,'/townhouse.svg','Illustration of three homes joined along a walkway','townhouse')
ON CONFLICT (id) DO NOTHING;

INSERT INTO sponsors (id, business_name, headline, cta_text, target_url, logo_url, logo_alt, priority) VALUES
  ('spon-01','Pacific Coast Mortgage','Explore financing basics for your next home','Check Eligibility','https://example.com/','','',100)
ON CONFLICT (id) DO NOTHING;
COMMIT;

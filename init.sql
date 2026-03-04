-- Activer TimescaleDB
CREATE EXTENSION IF NOT EXISTS timescaledb;

-- Table posture
CREATE TABLE posture_data (

time TIMESTAMPTZ NOT NULL,
operator_id TEXT,
sensor TEXT,

ax FLOAT,
ay FLOAT,
az FLOAT,

gx FLOAT,
gy FLOAT,
gz FLOAT

);

-- Table température
CREATE TABLE temperature_data (

time TIMESTAMPTZ NOT NULL,
operator_id TEXT,
sensor TEXT,
temp FLOAT

);

-- Transformer en hypertables
SELECT create_hypertable('posture_data','time', if_not_exists => TRUE);
SELECT create_hypertable('temperature_data','time', if_not_exists => TRUE);

-- Index demandés dans le TP
CREATE INDEX idx_posture_time
ON posture_data(time DESC);

CREATE INDEX idx_operator
ON posture_data(operator_id);

-- Politique de rétention (10 minutes)
SELECT add_retention_policy(
'posture_data',
INTERVAL '10 minutes'
);

SELECT add_retention_policy(
'temperature_data',
INTERVAL '10 minutes'
);
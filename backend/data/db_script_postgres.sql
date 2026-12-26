BEGIN;

CREATE TABLE ride_types (
    ride_type_id smallint NOT NULL,
    ride_type varchar(50) NOT NULL,
    CONSTRAINT pk_ride_types PRIMARY KEY (ride_type_id)
);

CREATE TABLE riders (
    rider_id smallint NOT NULL,
    rider_firstname varchar(50) NOT NULL,
    rider_lastname varchar(50) NOT NULL,
    rider_initials varchar(50) NOT NULL,
    rider_nickname varchar(100) NULL,
    CONSTRAINT pk_riders PRIMARY KEY (rider_id)
);

CREATE TABLE routes (
    route_id smallint NOT NULL,
    world varchar(50) NOT NULL,
    route varchar(50) NOT NULL,
    CONSTRAINT pk_routes PRIMARY KEY (route_id)
);

CREATE TABLE stats (
    data_id smallint NOT NULL,
    ride_id smallint NOT NULL,
    route_id smallint NOT NULL,
    date date NOT NULL,
    rider_id smallint NOT NULL,
    rider_initials varchar(3) NOT NULL,
    cadence_avg smallint NOT NULL,
    cadence_max smallint NOT NULL,
    power_avg smallint NOT NULL,
    power_weighted smallint NOT NULL,
    watts_per_kg_avg smallint NULL,
    watts_per_kg_weighted smallint NULL,
    distance double precision NOT NULL,
    elevation smallint NOT NULL,
    moving_time time(6) NOT NULL,
    speed_avg double precision NOT NULL,
    ride_type_id smallint NOT NULL,
    ride_type varchar(50) NOT NULL,
    notes varchar(100) NULL,
    CONSTRAINT pk_stats PRIMARY KEY (data_id),
    CONSTRAINT uq_stats_ride_rider UNIQUE (ride_id, rider_id),
    CONSTRAINT fk_stats_ride_type FOREIGN KEY (ride_type_id) REFERENCES ride_types (ride_type_id),
    CONSTRAINT fk_stats_riders FOREIGN KEY (rider_id) REFERENCES riders (rider_id),
    CONSTRAINT fk_stats_routes FOREIGN KEY (route_id) REFERENCES routes (route_id)
);

COMMIT;

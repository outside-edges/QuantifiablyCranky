from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine
from sqlalchemy import text

app = FastAPI(title="Quantifiably Cranky API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"]
)


@app.get("/")
def root():
    return {"status": "Operational"}


# ------------------------------------------------------------
@app.get("/stats")
def get_stats():
    with engine.connect() as connection:
        result = connection.execute(text("""
            select
                stats.*,
                rides.date,
                rides.route_id,
                rides.ride_type_id,
                riders.rider_firstname,
                riders.rider_lastname,
                riders.rider_nickname,
                routes.world_id,
                worlds.world,
                routes.route,
                ride_types.ride_type
            from stats
            join riders on stats.rider_id = riders.rider_id
            join rides on stats.ride_id = rides.ride_id
            inner join routes on rides.route_id = routes.route_id
            inner join worlds on routes.world_id = worlds.world_id
            join ride_types on rides.ride_type_id = ride_types.ride_type_id
            order by rides.date desc, stats.rider_id, stats.ride_id
        """))
        return [dict(row) for row in result.mappings()]


# ------------------------------------------------------------
@app.get("/rides")
def get_rides():
    with engine.connect() as connection:
        result = connection.execute(text("""
            select
                rides.*,
                worlds.world,
                routes.route,
                ride_types.ride_type
            from rides
            join routes on rides.route_id = routes.route_id
            join worlds on routes.world_id = worlds.world_id
            join ride_types on rides.ride_type_id = ride_types.ride_type_id
            order by rides.date desc, rides.time desc
        """))
        return [dict(row) for row in result.mappings()]


# ------------------------------------------------------------
@app.get("/riders")
def get_riders():
    with engine.connect() as connection:
        result = connection.execute(text("select * from riders"))
        return [dict(row) for row in result.mappings()]


# ------------------------------------------------------------
@app.get("/attendance")
def get_attendance():
    with engine.connect() as connection:
        result = connection.execute(text("""
            select *
            from attendance
            order by ride_id, rider_id
        """))
        return [dict(row) for row in result.mappings()]


# ------------------------------------------------------------
@app.get("/routes")
def get_routes():
    with engine.connect() as connection:
        result = connection.execute(
            text("select * from routes order by world_id, route_id"))
        return [dict(row) for row in result.mappings()]


# ------------------------------------------------------------
@app.get("/worlds")
def get_worlds():
    with engine.connect() as connection:
        result = connection.execute(
            text("select * from worlds order by world_id"))
        return [dict(row) for row in result.mappings()]


# ------------------------------------------------------------
@app.get("/ride-types")
def get_ride_types():
    with engine.connect() as connection:
        result = connection.execute(
            text("select * from ride_types order by ride_type"))
        return [dict(row) for row in result.mappings()]

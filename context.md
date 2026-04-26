# AI Agent Source of Truth: F1 Strategy Simulator

**Purpose**: This document provides absolute context to any future AI or development agent encountering this repository. It strictly documents the mathematical logic and data mapping applied inside the application.

## 1. System Architecture
- **Frontend State Handling**: Built natively in `index.html` and `script.js`. Heavy DOM injection generated depending on user variables (sliders are injected dynamically based on `#num_stops` selector).
- **Backend Communications**: The frontend communicates using isolated endpoints resting in the `api/` folder. All SQL connections execute through `api/db.php` using PDO prepared statements catching potential SQL-Injection vectors.

## 2. Core Engine Algorithm (`script.js`)

The calculation engine maps a theoretical 50 Lap Race. The integer baseline is exactly **4500 seconds** (1 Hour 15 Minutes).

### Stint Parsing
The system accepts an Array of slider values (`pitLapsArray`) indicating lap markers. It subtracts previous arrays generating differential **"Stints"**.
*Example: Stops at Lap 15 and 30 parse out to three specific stints driving: [15, 15, 20].*

### Modifier Mathematics per Stint Leg
Every leg is sequentially parsed against its chosen compound:
- `Soft`: Applies a `-1.0` second/lap bonus.
- `Medium`: `0` second baseline variance.
- `Hard`: Applies a `+1.2` second/lap slowdown.
- `Wet`: Applies a `+2.0` second/lap slowdown.

**Catastrophic Weather Check:** If the global UI state `#weather` is `"rain"`, an overarching **150s** is added to total time. Furthermore, if a stint evaluates as using any compound *other* than `wet` whilst raining, it slaps a `+5.0` seconds/lap destruction penalty simulating cars slipping identically to real life.

### Tire Degradation Rules
The code assigns physical wear limits (Ideals) per compound: `Soft: 16`, `Medium: 26`, `Hard: 35`, `Wet: 22`.
For any stint size:
- If `stintLength > Ideal`: `Difference = (stintLength - Ideal)`
- Penalty Applied = `Math.abs(Math.pow(Difference, 2) * 0.5)`
This prevents simple math from carrying long stints by applying exponential calculus punishment simulating broken rubber.

## 3. Database Interactions

- **`tire_type` String Array**: Historically designed for a single state string. Remodeled directly prior to v1 completion. The database is a `VARCHAR(50)`. It expects compound timelines concatenated securely as `"Soft > Medium > Hard"`.
- **`pit_lap` Array**: Currently modeled to expect a string value array mimicking `[15, 35]` pushed as a `VARCHAR(50)`.
- Backend PHP simply validates string types against injection passing securely mapped integers to the database timeline natively without manipulation.

## 4. API Endpoints
- **External Proxy (`api/get_drivers.php`)**: Since the official Ergast F1 Telemetry API permanently shut down issuing strict 404s, the proxy utilizes a fully structured hardcoded PHP JSON array replicating the exact Ergast framework. Modifying real drivers requires modifying the internal payload array in this endpoint to bypass CORS and Error 404 constraints.
- **Get Leaderboard (`api/get_leaderboard.php`)**: Only queries the top 5 lowest mathematical elapsed entries mapped sequentially `ORDER BY total_time ASC`.

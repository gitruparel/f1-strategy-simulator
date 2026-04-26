# F1 Race Strategy Simulator

An advanced, full-stack Web Development Lab project simulating complex Formula 1 race strategies. It calculates precise race timings, dynamic tire degradation logic, weather penalties, and generates a global leaderboard utilizing a custom PHP/MySQL backend alongside modern native ES6 JavaScript.

## 🚀 Features

- **Dynamic Multistop Strategies:** Create 1, 2, or 3-stop timeline sequences and allocate explicit tire compounds for every individual stint of the race.
- **Physics-Based Algorithm:** Evaluates maximum tire distance thresholds. Pushing a soft tire past its optimal cliff heavily penalizes total time via an exponential calculation curve.
- **Dynamic Weather System:** Selecting 'Rain' dynamically introduces extreme condition parameters, including the injection of 'Wet' compound choices and massive time slumps if slick tires are mistakenly utilized.
- **Server-Side API Proxy:** Overcomes standard CORS blocks by fetching the Ergast F1 Telemetry JSON strictly on the backend and piping it straight into the frontend sidebar.

## 💻 Tech Stack

- **Frontend:** ES6 JavaScript, jQuery (Legacy Fetching Demonstrations), HTML5 natively formatted CSS Glassmorphism targeting variables.
- **Backend/API:** PHP
- **Database:** MySQL

---

## ⚙️ Installation & Setup (For Testing on a New PC)

To run this simulation accurately, you must utilize a local Apache/MySQL server like **XAMPP**, **WampServer**, or **Laragon**.

### 1. Initialize Server Environment

1. Launch the **XAMPP Control Panel**.
2. Start both the **Apache** and **MySQL** modules.

### 2. Configure the MySQL Database

1. Open your browser and navigate to exactly: `http://localhost/phpmyadmin/`
2. On the left sidebar menu, click **New** and create a database explicitly named: `f1_simulator`
3. Click on your newly created `f1_simulator` database.
4. Click the **Import** tab on the top action bar.
5. Upload the `database.sql` file located in this project directory.
6. Scroll down and hit **Import** to construct the `strategies` table.

### 3. Deploy the Source Code

1. Move/Copy this entire project folder (`f1-simulator`) directly into your XAMPP server's strict rendering directory (Typically located at `C:\xampp\htdocs\`).

### 4. Execute Simulation

1. Once deployed, open your web browser.
2. Navigate directly to your local file path:
   `http://localhost/f1-simulator/index.html`

> **Note on Database Credentials:** By default, the `api/db.php` file expects the standard XAMPP out-of-the-box configuration (Username: `root`, Password: `""`). If your friend has locked their local MySQL environment behind a custom password, they must modify line 9 inside `api/db.php`.

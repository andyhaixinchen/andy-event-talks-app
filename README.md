# BigQuery Release Notes App

A modern Flask web application that fetches the latest [Google BigQuery release notes](https://cloud.google.com/bigquery/docs/release-notes) from the official Atom XML feed and presents them in a sleek, dark-themed interface. Browse updates at a glance and share them directly to X (Twitter) with one click.

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.1-000000?logo=flask&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **Live Feed** — Pulls release notes from Google's official Atom XML feed on demand
- **Refresh with Spinner** — One-click refresh with animated loading indicator
- **Card-Based UI** — Glassmorphism cards with date, title, content preview, and action buttons
- **Tweet Compose** — Select any update, edit the pre-filled text, and post to X (Twitter)
- **Character Counter** — Real-time 280-character limit with color-coded warnings
- **Error Handling** — Friendly error states with retry capability
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Python, Flask |
| **Frontend** | Vanilla HTML, CSS, JavaScript |
| **Data Source** | [BigQuery Release Notes XML Feed](https://docs.cloud.google.com/feeds/bigquery-release-notes.xml) |
| **Sharing** | X (Twitter) Web Intent API |

## 📁 Project Structure

```
bq-releases-notes/
├── app.py                    # Flask backend — routes & XML parsing
├── requirements.txt          # Python dependencies
├── .gitignore
├── templates/
│   └── index.html            # Main HTML template
└── static/
    ├── css/
    │   └── style.css         # Dark-mode styling & animations
    └── js/
        └── app.js            # Client-side logic & tweet modal
```

## 🚀 Getting Started

### Prerequisites

- Python 3.11 or higher
- pip

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/andyhaixinchen/andy-event-talks-app.git
   cd andy-event-talks-app
   ```

2. **Create and activate a virtual environment**

   ```bash
   python3 -m venv venv
   source venv/bin/activate        # macOS / Linux
   # venv\Scripts\activate         # Windows
   ```

3. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

4. **Run the app**

   ```bash
   python app.py
   ```

5. **Open in your browser**

   Navigate to [http://127.0.0.1:5001](http://127.0.0.1:5001)

## 📖 How It Works

### Architecture

```
Browser  ──GET /──►  Flask  ──renders──►  index.html
Browser  ──GET /api/releases──►  Flask  ──fetches──►  Google XML Feed
                                  Flask  ◄──XML──
                                  Flask  ──JSON──►  Browser
                                                    Browser renders cards
```

1. The browser loads the page from Flask (`GET /`)
2. JavaScript immediately calls the API (`GET /api/releases`)
3. Flask fetches the Atom XML feed from Google, parses it, and returns JSON
4. The frontend renders each entry as an animated card

### Tweeting a Release

1. Click the **Post** button on any card
2. A modal appears with pre-filled text including the title, link, and hashtags
3. Edit the text if desired (character counter updates in real-time)
4. Click **Post on 𝕏** to open X/Twitter's compose page with the text ready to publish

> **Note:** No Twitter API keys are needed — the app uses [Twitter Web Intents](https://developer.twitter.com/en/docs/twitter-for-websites/tweet-button/guides/web-intent), which opens the compose page in a new window.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m 'Add my feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

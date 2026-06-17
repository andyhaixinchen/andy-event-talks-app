"""Flask application that fetches and serves BigQuery release notes."""

import xml.etree.ElementTree as ET
from datetime import datetime

import requests
from flask import Flask, jsonify, render_template

app = Flask(__name__)

BQ_RELEASE_NOTES_URL = (
    "https://docs.cloud.google.com/feeds/bigquery-release-notes.xml"
)


def fetch_release_notes():
    """Fetch and parse the BigQuery release notes XML feed."""
    response = requests.get(BQ_RELEASE_NOTES_URL, timeout=15)
    response.raise_for_status()

    root = ET.fromstring(response.content)

    # The feed uses Atom namespace
    ns = {"atom": "http://www.w3.org/2005/Atom"}

    entries = []
    for entry in root.findall("atom:entry", ns):
        title = entry.find("atom:title", ns)
        link = entry.find("atom:link", ns)
        updated = entry.find("atom:updated", ns)
        content = entry.find("atom:content", ns)

        # Parse the date for display
        date_str = updated.text if updated is not None else ""
        try:
            parsed_date = datetime.fromisoformat(
                date_str.replace("Z", "+00:00")
            )
            display_date = parsed_date.strftime("%B %d, %Y")
        except (ValueError, AttributeError):
            display_date = date_str

        entries.append(
            {
                "title": title.text if title is not None else "Untitled",
                "link": link.get("href", "#") if link is not None else "#",
                "updated": display_date,
                "updated_raw": date_str,
                "content": content.text if content is not None else "",
            }
        )

    return entries


@app.route("/")
def index():
    """Serve the main page."""
    return render_template("index.html")


@app.route("/api/releases")
def get_releases():
    """API endpoint to fetch release notes."""
    try:
        entries = fetch_release_notes()
        return jsonify({"success": True, "entries": entries})
    except requests.RequestException as e:
        return jsonify({"success": False, "error": str(e)}), 500
    except ET.ParseError as e:
        return jsonify({"success": False, "error": f"XML parse error: {e}"}), 500


if __name__ == "__main__":
    app.run(debug=True, port=5001)

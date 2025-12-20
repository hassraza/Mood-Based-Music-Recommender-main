# 🎵 Mood-Based Music Recommender

An AI-powered web application that understands your emotions and curates the perfect soundtrack for your day. By combining **Natural Language Processing (NLP)** with real-time music streaming, this app provides a personalized "Mood-to-Music" experience.

---

## 🚀 How It Works

The application operates through a seamless three-step pipeline:

1.  **Sentiment Analysis:** The user describes their mood in plain text (supporting 14+ languages).
2.  **AI Interpretation:** A **Node.js/Express** backend sends this input to **Google Gemini 1.5 Flash**, which analyzes the emotional nuance and suggests a matching track.
3.  **Music Delivery:** The app searches the **Spotify Web API**, fetches metadata, and embeds a player for instant listening.

---

## ✨ Key Features

* 🧠 **AI-Powered Discovery:** Uses LLMs to understand feelings, not just keywords.
* 🎨 **Dynamic Contextual UI:** The background color shifts in real-time to match the album art of the recommended song.
* 🌍 **Multilingual Support:** Describe your mood in English, Spanish, Hindi, French, and more.
* 🔐 **Secure Backend:** Implements an Express.js middleware to handle API handshakes and protect sensitive keys.
* ⚡ **Responsive Design:** Fully optimized for both desktop and mobile devices.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| **Backend** | Node.js, Express.js |
| **AI Model** | Google Gemini 1.5 Flash |
| **Music API** | Spotify Web API (OAuth 2.0) |
| **Utilities** | ColorThief (Color extraction), Dotenv (Security), Axios |

---

## 📂 Project Structure

* `server.js`: The Express backend that manages AI requests and API security.
* `index.html`: The semantic structure of the user interface.
* `index.js`: Frontend logic for Spotify integration and UI updates.
* `style.css`: Modern styling and animations.
* `.env`: (Hidden) Stores private API keys for Gemini and Spotify.

---

## ⚙️ Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/mood-music-recommender.git](https://github.com/your-username/mood-music-recommender.git)
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Set up Environment Variables:**
    Create a `.env` file in the root directory and add your credentials:
    ```env
    GEMINI_API_KEY=your_gemini_key_here
    CLIENTID=your_spotify_client_id_here
    CLIENTSECRET=your_spotify_client_secret_here
    ```
4.  **Run the application:**
    ```bash
    npm start
    ```
    Open `http://localhost:3000` in your browser.

---

## 🎓 Acknowledgments

A special thanks to my mentor **Sir Ahteshaam Noor** for providing the guidance and technical insights necessary to complete this project. 

---

## 📝 License
This project is open-source and available under the MIT License.

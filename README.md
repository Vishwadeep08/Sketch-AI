# Sketch AI

**Draw a rough sketch, describe it in a few words, and get a finished AI-generated image back.**

![Next.js](https://img.shields.io/badge/Next.js-13-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![ControlNet](https://img.shields.io/badge/ControlNet-Scribble-7B3FE4)
![Replicate](https://img.shields.io/badge/Replicate-API-000000)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%2B_Firestore-FFCA28?logo=firebase&logoColor=black)
![Hugging Face](https://img.shields.io/badge/Hugging_Face-ViT--GPT2-FFD21E?logo=huggingface&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

![Sketch AI landing page](docs/screenshots/landing.jpg)

---

## ⚡ At a glance

| | |
|---|---|
| **Input** | A freehand sketch on a canvas + a short text prompt |
| **Output** | An AI-generated image that follows the sketch's shapes and the prompt's style |
| **Model** | ControlNet (scribble mode) on Stable Diffusion, served through the Replicate API |
| **Accounts** | Google sign-in with Firebase; saved images go to Firestore |
| **Use cases** | Concept art, quick design mock-ups, creative inspiration |

---

## 🧩 Features

- 🎨 **Drawing canvas**: four colours plus undo, redo and clear
- ✍️ **Prompt box**: describe what the sketch should become; profanity is filtered out before sending
- 🤖 **Sketch-to-image generation** with ControlNet, which keeps the outline of your drawing
- 🔐 **Google login** with Firebase Authentication
- 💾 **Save to account**: stores the prompt and generated image URL in Firestore
- 🔗 **Shareable result pages** (`/scribbles/[id]`) with Open Graph previews

![Drawing canvas with a sketch and prompt](docs/screenshots/app.jpg)

---

## 🔍 How it works

```mermaid
flowchart LR
    A[User signs in<br/>Google · Firebase] --> B[Draws sketch<br/>+ writes prompt]
    B --> C[Sketch exported as PNG<br/>uploaded to Upload.io]
    C --> D[POST /api/predictions<br/>Next.js Edge function]
    D --> E[Replicate · ControlNet<br/>scribble model]
    E --> F[Front end polls<br/>/api/predictions/:id]
    F --> G[Generated image shown]
    G --> H[Save → Firestore]
```

1. The canvas (`react-sketch-canvas`) exports your drawing as a PNG.
2. The PNG is uploaded so the model can fetch it by URL.
3. A Next.js Edge API route starts a **ControlNet** prediction on Replicate with the sketch, your prompt and quality-boosting positive and negative prompts.
4. The page polls the prediction every 500 ms until it succeeds, then shows the image.
5. Hitting save writes the user's name, email, prompt and image URL to Firestore.

**Why ControlNet?** A normal text-to-image model ignores your drawing. ControlNet adds a control branch to Stable Diffusion that conditions generation on an input image (here, a scribble), so the output keeps your composition.

---

## 🧪 Research prototype: captioning and dataset search (Colab)

Alongside the web app, the project's report includes a Python prototype built in Google Colab (`Image_Generation_Model.ipynb`).

| Step | What happens |
|---|---|
| 1. Caption the dataset | A custom image dataset stored on Google Drive is captioned with **ViT-GPT2** (`nlpconnect/vit-gpt2-image-captioning`: ViT image encoder + GPT-2 text decoder, beam search with 4 beams, max 32 tokens) |
| 2. User input | The user types a prompt and selects a sketch image |
| 3. Search | The prototype returns the best-matching image from the captioned dataset |

Stack: Python, PyTorch, Hugging Face Transformers (`VisionEncoderDecoderModel`, `ViTImageProcessor`, `AutoTokenizer`), ipywidgets.

![Notebook results: prompt and sketch in, matching image out](docs/screenshots/notebook-results.jpg)

> The notebook lives in Colab and is not in this repository yet.

---

## 🛠️ Tech stack

| Layer | Tools |
|---|---|
| Front end | Next.js 13, React 18, Tailwind CSS, react-sketch-canvas, lucide-react, react-toastify |
| API | Next.js API routes on the Edge runtime |
| AI | ControlNet (scribble) via Replicate · ViT-GPT2 captioning (Colab prototype) |
| Auth and data | Firebase Authentication (Google OAuth), Cloud Firestore |
| File upload | Upload.io |

---

## 🚀 Run it locally

**Prerequisites:** Node.js 18+ and a [Replicate](https://replicate.com) API token.

```bash
git clone https://github.com/Vishwadeep08/sketch-ai.git
cd sketch-ai
npm install

cp .env.example .env.local      # then paste your Replicate token
npm run dev                     # http://localhost:3000
```

`.env.local`
```
REPLICATE_API_TOKEN=your_replicate_api_token_here
```

---

## 📁 Project structure

```
pages/
├── index.js                  # Landing page (signed out) / drawing app (signed in)
├── api/predictions/index.js  # Starts a ControlNet prediction on Replicate
├── api/predictions/[id].js   # Returns a prediction's status and output
├── api/replicate-webhook.js  # Receives Replicate webhooks
└── scribbles/[id].js         # Shareable page for one result
components/
├── canvas.js                 # Drawing canvas, colours, undo/redo
├── prompt-form.js            # Prompt input + Generate button
├── predictions.js            # Results list + save to Firestore
├── Firebase.js               # Firebase config
└── Landing Page/Land.js      # Marketing page + Google sign-in
```

---

## ⚠️ Known limitations

- Generation quality and speed depend on the hosted ControlNet model and Replicate's queue.
- The `/scribbles` gallery expects a Prisma database that isn't set up in this repo.
- The canvas is fixed-size and works best with simple outlines.

## 🗺️ Roadmap

- [ ] Add the Colab notebook to the repo
- [ ] Personal gallery of saved images
- [ ] Style presets (watercolour, photo, anime, sketch)
- [ ] Mobile-friendly canvas
- [ ] Live demo deployment

---

## 🙏 Credits

The web app is built on top of Replicate's open-source [Scribble Diffusion](https://github.com/replicate/scribble-diffusion) project, extended with Google sign-in, Firestore saving, a new landing page and a redesigned UI.

## 👤 Author

**Vishwadeep Almore** · [GitHub](https://github.com/Vishwadeep08)

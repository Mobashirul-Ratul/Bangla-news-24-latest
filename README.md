# 📰 নিউজ বাংলা ২৪ | News Bangla 24

**দেশ-বিদেশের সর্বশেষ খবর, এক জায়গায়।**

News Bangla 24 is a Bengali news web application that brings the latest national and international headlines, analysis and reports together in one clean, easy-to-read place.

🌐 **Live Demo:** [bangla-news-24-latest.vercel.app](https://bangla-news-24-latest.vercel.app/)

## ✨ Key Features

- 🗞️ **Latest News:** A "সর্বশেষ" (latest) list of the newest headlines, always visible near the top.
- ⭐ **Top Stories:** A featured main story with a short summary, plus a top stories section for the most important news.
- 📂 **Category Browsing:** Browse news by section: বাংলাদেশ, আন্তর্জাতিক, রাজনীতি, খেলা, প্রযুক্তি and বিনোদন.
- 📖 **News Detail Pages:** Open any story to read the full article on its own page.
- 🔥 **Most Read:** A ranked "সর্বাধিক পঠিত" list of the most popular stories.
- 📅 **Bangla Date:** Today's date is shown in Bangla in the header.
- 📬 **Newsletter:** A subscribe section for getting important news by email.
- 📄 **Information Pages:** About, Contact, Privacy Policy and Terms pages.
- ⚡ **Loading States:** Friendly Bangla loading messages while stories are being fetched.
- 📱 **Responsive Design:** A user-friendly interface on mobile, tablet, and desktop.
- ⬆️ **Back to Top:** A quick button to return to the top of long pages.

## 🛠️ Technologies Used

- **Next.js** — React framework for web applications (App Router)
- **React** — Component-based user interfaces
- **Tailwind CSS** — Responsive styling
- **Vercel** — Deployment and hosting

> Add any other libraries you used (TypeScript, an icons package, a data-fetching library, and so on) to this list.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone <your-repo-url>
```

### 2. Navigate to the project

```bash
cd <project-folder>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

If your project needs any environment variables (for example, an API base URL), create a `.env.local` file in the project root (next to `package.json`, not inside `src`):

```bash
NEXT_PUBLIC_API_URL=your-news-api-url
```

> **Note:** Never commit your secret keys or `.env.local` file to GitHub. Remove this step if your project needs no variables.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Build the project

```bash
npm run build
```

## 📁 Routes

| Route | Description |
| --- | --- |
| `/` | Home page with latest, top and featured stories |
| `/category/[slug]` | News in one category (`bangladesh`, `world`, `politics`, `sports`, `technology`, `entertainment`) |
| `/news/[id]` | Full story page |
| `/about` | About us |
| `/contact` | Contact |
| `/privacy` | Privacy policy |
| `/terms` | Terms and conditions |

## 🌐 Deployment

The application is deployed on Vercel.

**Live Demo:** https://bangla-news-24-latest.vercel.app/

To deploy your own copy:

1. Push the project to GitHub and import it in Vercel.
2. Add any environment variables under **Project → Settings → Environment Variables**.
3. Redeploy after changing environment variables.

## 🙏 Credits

News content is sourced from **BBC Bangla** and other outlets. All articles, images and trademarks belong to their respective owners. This project is built for learning and demonstration purposes.

## 🎯 Project Purpose

News Bangla 24 aims to make everyday news easier to read and explore through a simple, responsive, and Bengali-friendly web application.

---

Developed with ❤️ using Next.js
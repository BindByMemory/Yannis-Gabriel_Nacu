# Publishing Guide — Step by Step

## Option I recommend: GitHub + Vercel

This is free, simple, and future-proof.

---

## Part 1 — Create a GitHub account
If you do not already have one:
1. Go to https://github.com
2. Click **Sign up**
3. Create your account

---

## Part 2 — Create a new repository
1. Once logged in, click the **+** button in the top-right corner
2. Choose **New repository**
3. Repository name: `Yannis-Gabriel-Nacu`
4. Choose **Public**
5. Click **Create repository**

---

## Part 3 — Upload your website files
1. Open your new repository
2. Click **Add file**
3. Click **Upload files**
4. Drag in everything from the `Yannis-Gabriel-Nacu` folder:
   - `index.html`
   - `css/`
   - `js/`
   - `assets/`
   - `README.md`
   - `PUBLISHING_GUIDE.md`
5. Scroll down
6. In the message box write something like:
   - `first portfolio version`
7. Click **Commit changes**

Now your code is saved on GitHub.

---

## Part 4 — Publish with Vercel
1. Go to https://vercel.com
2. Click **Continue with GitHub**
3. Authorize Vercel
4. Click **Add New Project**
5. Choose your repository: `Yannis-Gabriel-Nacu`
6. Click **Deploy**

That is basically it.

Vercel will generate a live link, something like:
`https://Yannis-Gabriel-Nacu.vercel.app`

---

## Part 5 — Edit your site later

### Easiest edits (text, awards, links, projects)
1. Go to your GitHub repository
2. Open `js/content.js`
3. Click the pencil icon
4. Edit what you want
5. Scroll down
6. Click **Commit changes**

In about 20–60 seconds, Vercel republishes the site automatically.

---

## Part 6 — Replacing photos
To replace a photo:
1. In GitHub open the `assets` folder
2. Upload the new image
3. If the new file has the same name, it will replace the old one
4. If it has a new name, update the path in `js/content.js`

Example:
```js
heroImage: "assets/new-hero-photo.webp",
```

---

## Part 7 — Change your public email
Open `js/content.js` and replace:

```js
contactEmail: "hello@yannis.example"
```

and also change:

```js
{ label: "Email me", href: "mailto:hello@yannis.example", newTab: false }
```

Use the same real email in both places.

---

## Part 8 — Change site colors
Open `css/style.css` and look at the very top:

```css
:root {
  --seashell:#FFF4EB;
  --wheat:#F6E0B6;
  --powder:#A6BCC9;
  --blue:#3E4B8E;
  --violet:#3D1534;
}
```

Change those color codes and your site will update everywhere.

---

## Part 9 — Buy a custom domain later (optional)
If one day you want:
- `yannisnacu.com`
- `yannisgabriel.com`
- `yannis.page`
- `yannisnacu.me`

You can buy it from:
- Namecheap
- Porkbun
- GoDaddy
- Squarespace Domains

Then in Vercel:
1. Open your project
2. Go to **Settings**
3. Go to **Domains**
4. Add your domain
5. Follow the instructions

---

## Part 10 — If you want to edit like a pro later
Eventually install:
- **VS Code**
- **GitHub Desktop**

That makes editing much easier on a computer.

But honestly, for a lot of your updates, GitHub’s browser editor is enough.

---

## What to edit most often
Most future updates will happen in:

- `js/content.js` → for content
- `assets/` → for images
- `css/style.css` → for visual changes

---

## Good first edits after publishing
1. Replace the placeholder email
2. Add more projects/work
3. Add new awards
4. Add a CV PDF button
5. Add a writing page
6. Add a projects page

---

## If you want more help
You can come back to ChatGPT later and say:
- “Add a Writing page to this website”
- “Make the Work section more scrapbook-like”
- “Turn this into a multi-page site”
- “Add dark mode”
- “Add a downloadable CV button”

and upload this project folder or ZIP.

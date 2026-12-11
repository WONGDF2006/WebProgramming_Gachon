# Node.js lab: simple HTTP server

```
cd node-lab
npm install            # installs dotenv
copy .env.example .env # Windows (use cp on Mac/Linux); then edit PORT if you like
npm start              # node server.js
```

| Request     | Response                              |
|-------------|---------------------------------------|
| `GET /`     | 200 `Welcome`                         |
| `GET /time` | 200 `{ "time": "2026-..." }`          |
| `GET /data` | 200 contents of `data.json` (bonus)   |
| anything else | 404 `Not Found`                     |

`npm run dev` restarts the server on every save (`node --watch`).
`node list_files.js` prints the name and size of each file in the folder (study guide exercise 3).

## Making it public (GitHub Pages cannot run Node)

GitHub Pages only serves static files. To run this server online, deploy the `node-lab` folder to a Node host, e.g. Render (free web service):
1. Push the repo, create a **Web Service** on render.com, set *Root Directory* to `Week 14_2/node-lab`.
2. Build command `npm install`, start command `npm start`. Render sets `PORT` itself.
3. Paste the resulting `https://....onrender.com` URL into the Node.js panel on `Week 14_2/personal_page.html`.

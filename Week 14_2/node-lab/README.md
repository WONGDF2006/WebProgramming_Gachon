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

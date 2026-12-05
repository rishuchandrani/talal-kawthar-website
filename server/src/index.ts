import 'dotenv/config';
import { createApp } from './app.js';
import { connectDb } from './db.js';

const app = createApp();
const port = Number(process.env.PORT) || 5001;

void connectDb();

if (process.env.VERCEL !== '1') {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

export default app;

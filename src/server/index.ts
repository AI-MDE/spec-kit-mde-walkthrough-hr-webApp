import { buildApp } from './app';
import { config } from './config';

const app = buildApp();

app.listen(config.port, () => {
  console.log(`HRIS web app listening on http://127.0.0.1:${config.port}`);
});

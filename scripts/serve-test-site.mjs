import { createSiteServer } from "./test-server.mjs";

const port = Number(process.env.WEB_TEST_PORT || 4173);
const server = createSiteServer();
server.listen(port, "127.0.0.1", () => console.log(`Luméra QA server at http://127.0.0.1:${port}`));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => server.close(() => process.exit(0)));

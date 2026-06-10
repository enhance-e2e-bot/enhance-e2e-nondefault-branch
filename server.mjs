import { createServer } from "node:http";
const PORT = Number(process.env.PORT ?? 5173);
createServer((_req, res) => { res.writeHead(200, {"content-type":"text/html"}); res.end('<h1 data-testid="fixture-heading">Enhance E2E nondefault-branch fixture</h1><p data-fixture="nondefault-branch">trunk-ready</p>'); }).listen(PORT, "0.0.0.0", () => console.log("listening", PORT));

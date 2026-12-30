/**
 * Isolierter SMTP-Mock für Kontaktformular-Tests.
 * Speichert empfangene Nachrichten lokal, versendet nichts.
 */
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "..", "docs", "final-audit", "smtp-mock-inbox.json");
const PORT = Number(process.env.SMTP_MOCK_PORT || 2525);

const inbox = [];

function save() {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ receivedAt: new Date().toISOString(), inbox }, null, 2));
}

const server = net.createServer((socket) => {
  socket.setEncoding("utf8");
  let buffer = "";
  let dataMode = false;
  let data = "";
  let mailFrom = "";
  let rcptTo = [];
  let authStep = 0;

  const send = (line) => socket.write(`${line}\r\n`);
  send("220 localhost ESMTP mock");

  socket.on("data", (chunk) => {
    buffer += chunk;
    while (true) {
      if (dataMode) {
        const end = buffer.indexOf("\r\n.\r\n");
        if (end === -1) return;
        data += buffer.slice(0, end);
        buffer = buffer.slice(end + 5);
        dataMode = false;
        inbox.push({
          at: new Date().toISOString(),
          mailFrom,
          rcptTo: [...rcptTo],
          raw: data.replace(/^\./gm, ""),
        });
        save();
        data = "";
        mailFrom = "";
        rcptTo = [];
        send("250 OK queued");
        continue;
      }

      const idx = buffer.indexOf("\r\n");
      if (idx === -1) return;
      const line = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 2);
      const upper = line.toUpperCase();

      if (authStep === 1) {
        authStep = 2;
        send("334 UGFzc3dvcmQ6");
        continue;
      }
      if (authStep === 2) {
        authStep = 0;
        send("235 Authentication successful");
        continue;
      }

      if (upper.startsWith("EHLO") || upper.startsWith("HELO")) {
        send("250-localhost");
        send("250-AUTH LOGIN PLAIN");
        send("250 OK");
      } else if (upper === "AUTH LOGIN") {
        authStep = 1;
        send("334 VXNlcm5hbWU6");
      } else if (upper.startsWith("AUTH")) {
        send("235 Authentication successful");
      } else if (upper.startsWith("MAIL FROM:")) {
        mailFrom = line.slice(10).trim();
        send("250 OK");
      } else if (upper.startsWith("RCPT TO:")) {
        rcptTo.push(line.slice(8).trim());
        send("250 OK");
      } else if (upper === "DATA") {
        dataMode = true;
        data = "";
        send("354 End data with <CR><LF>.<CR><LF>");
      } else if (upper === "RSET") {
        mailFrom = "";
        rcptTo = [];
        send("250 OK");
      } else if (upper === "QUIT") {
        send("221 Bye");
        socket.end();
      } else if (upper === "NOOP") {
        send("250 OK");
      } else {
        send("250 OK");
      }
    }
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`SMTP mock listening on 127.0.0.1:${PORT}`);
});

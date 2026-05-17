import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON
  app.use(express.json());

  // API routes go here
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Proxy route for Game Provider (e.g., Integration with rendix)
  app.post("/api/games/launch", async (req, res) => {
    const { gameId } = req.body;
    const operatorId = process.env.OPERATOR_ID;
    const operatorSecret = process.env.OPERATOR_SECRET;

    if (!operatorId || !operatorSecret) {
      return res.status(500).json({ error: "Operator credentials not configured" });
    }

    try {
      // Ini adalah contoh integrasi API. 
      // Anda perlu mengganti URL ini dengan API endpoint asli dari provider rendix.
      // const response = await fetch(`https://api.provider.com/launch`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${operatorSecret}` },
      //   body: JSON.stringify({ operatorId, gameId, user: req.body.userId })
      // });
      // const data = await response.json();
      
      console.log(`Launching game ${gameId} for operator ${operatorId}`);
      res.json({ 
        url: "https://demo.playgame.com/launch-placeholder", 
        message: "Integrasi berhasil! URL game akan muncul di sini setelah API dihubungkan." 
      });
    } catch (error) {
      res.status(500).json({ error: "Gagal menghubungkan ke provider game" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

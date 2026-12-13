import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const LINK_HEADER_VALUE =
  '</llms.txt>; rel="alternate"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"';

function prefersMarkdown(req: Request): boolean {
  const accept = (req.headers.accept || '').toLowerCase();
  if (!accept.includes('text/markdown')) {
    return false;
  }
  const best = req.accepts(['text/markdown', 'text/html']);
  return best === 'text/markdown' || !accept.includes('text/html');
}

function calculateYieldServer(args: Record<string, unknown>) {
  const moduleWp = Number(args.moduleWp ?? 970);
  const orientation = String(args.orientation ?? 'sued');
  const tilt = Number(args.tilt ?? 20);
  const shading = String(args.shading ?? 'keine');
  const batteryKwh = args.batteryKwh === 5 || args.batteryKwh === 10 ? Number(args.batteryKwh) : 0;
  const annualConsumptionKwh = Number(args.annualConsumptionKwh ?? 3200);
  const electricityPrice = Number(args.electricityPrice ?? 0.34);

  const orientationMap: Record<string, number> = {
    sued: 1.0,
    so_sw: 0.94,
    ost_west: 0.83,
    fassade: 0.7,
  };
  const shadingMap: Record<string, number> = {
    keine: 1.0,
    leicht: 0.85,
    mittel: 0.65,
  };

  const tiltFactor =
    orientation === 'fassade'
      ? 1.0
      : tilt === 30
        ? 1.0
        : tilt === 20
          ? 0.96
          : tilt === 15
            ? 0.93
            : tilt === 45
              ? 0.97
              : 0.72;

  const ratio = moduleWp / 800;
  const baseClipping =
    ratio <= 1.25
      ? 0.98
      : orientation === 'ost_west'
        ? 0.93
        : Math.max(0.76, 1 - (ratio - 1.25) * 0.14);
  const clippingFactor =
    batteryKwh > 0 && ratio > 1.25 ? Math.min(0.97, baseClipping + 0.1) : baseClipping;

  const grossYieldKwh = Math.round(
    (moduleWp / 1000) *
      1020 *
      (orientationMap[orientation] ?? 1.0) *
      tiltFactor *
      (shadingMap[shading] ?? 1.0) *
      clippingFactor
  );

  const safeConsumption = Math.max(400, annualConsumptionKwh || 0);
  const orientationBonus = orientation === 'ost_west' ? 0.07 : 0;
  const directShare = Math.min(
    0.86,
    Math.max(
      0.32,
      0.35 + (safeConsumption / Math.max(grossYieldKwh * 4.5, 1)) * 0.45 + orientationBonus
    )
  );
  const effectiveShare =
    batteryKwh === 0
      ? directShare
      : batteryKwh === 5
        ? Math.min(0.9, Math.max(directShare, 0.83))
        : Math.min(0.95, Math.max(directShare, 0.9));

  const storedFraction = Math.max(0, effectiveShare - directShare);
  const usableBeforeCap = Math.round(grossYieldKwh * (directShare + storedFraction * 0.93));
  const usableKwh = Math.min(safeConsumption, usableBeforeCap);
  const coveragePct =
    safeConsumption > 0 ? Math.min(100, Math.round((usableKwh / safeConsumption) * 100)) : 0;
  const annualSavingsEur = Math.round(usableKwh * electricityPrice);
  const baseSetCost =
    moduleWp <= 485 ? 249 : moduleWp <= 970 ? 349 : moduleWp <= 1455 ? 479 : 599;
  const estSetCost = baseSetCost + (batteryKwh === 5 ? 1150 : batteryKwh === 10 ? 1990 : 0);

  return {
    moduleWp,
    inverterLimitW: 800,
    orientation,
    tilt,
    shading,
    batteryKwh,
    annualConsumptionKwh: safeConsumption,
    grossYieldKwh,
    usableKwh,
    coveragePct,
    annualSavingsEur,
    estimatedInvestmentEur: estSetCost,
    paybackYears: annualSavingsEur > 0 ? Number((estSetCost / annualSavingsEur).toFixed(1)) : 0,
  };
}

function recommendSetServer(args: Record<string, unknown>) {
  const location = String(args.location ?? 'balkon');
  const housing = String(args.housing ?? 'miete');
  const priority = String(args.priority ?? 'maximalertrag');

  if (priority === 'leichtgewicht' && (location === 'balkon' || location === 'fassade')) {
    return {
      name: 'Solarhandel24 Leichtbau-Komplettset 800W (Mietbalkon)',
      wpTotal: 800,
      inverterW: 800,
      url: 'https://www.solarhandel24.de/collections/balkonkraftwerk?utm_source=pv-ratgeber&utm_medium=affiliate&utm_campaign=leichtbau-set',
    };
  }
  if ((location === 'flachdach' || location === 'garten') && priority === 'maximalertrag') {
    return {
      name: 'Solarhandel24 Power-Set 1760–2000 Wp für Flachdach & Garten',
      wpTotal: 1800,
      inverterW: 800,
      url: 'https://www.solarhandel24.de/collections/balkonkraftwerk?utm_source=pv-ratgeber&utm_medium=affiliate&utm_campaign=flachdach-power',
    };
  }
  if ((location === 'flachdach' || location === 'garten') && priority === 'budget') {
    return {
      name: 'Solarhandel24 Preis-Leistungs-Set 880 Wp Flachdach / Garten',
      wpTotal: 880,
      inverterW: 800,
      url: 'https://www.solarhandel24.de/collections/balkonkraftwerk?utm_source=pv-ratgeber&utm_medium=affiliate&utm_campaign=preis-tipp-flachdach',
    };
  }
  return {
    name: 'Solarhandel24 Bifazial-Balkon-Set 880–1000 Wp (800W)',
    wpTotal: 900,
    inverterW: 800,
    housingContext: housing,
    url: 'https://www.solarhandel24.de/collections/balkonkraftwerk?utm_source=pv-ratgeber&utm_medium=affiliate&utm_campaign=balkon-bifazial',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json());

  const publicDir = path.resolve(__dirname, 'public');
  const distDir = path.resolve(__dirname, 'dist');

  // Advertise llms.txt, Markdown alternate, and MCP server card via RFC 8288 Link header
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.path === '/' || req.path === '/index.html') {
      res.setHeader('Link', LINK_HEADER_VALUE);
      res.setHeader('Vary', 'Accept');

      if ((req.method === 'GET' || req.method === 'HEAD') && prefersMarkdown(req)) {
        const mdPath = fs.existsSync(path.join(distDir, 'index.md'))
          ? path.join(distDir, 'index.md')
          : path.join(publicDir, 'index.md');
        if (fs.existsSync(mdPath)) {
          res.status(200).type('text/markdown; charset=utf-8');
          if (req.method === 'HEAD') {
            res.end();
          } else {
            res.send(fs.readFileSync(mdPath, 'utf-8'));
          }
          return;
        }
      }
    }
    next();
  });

  // Explicit agent-readiness endpoints (work identically in dev and prod)
  app.get('/.well-known/mcp/server-card.json', (_req: Request, res: Response) => {
    const cardPath = path.join(publicDir, '.well-known/mcp/server-card.json');
    res.status(200).type('application/json; charset=utf-8').sendFile(cardPath);
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.status(200).type('text/plain; charset=utf-8').sendFile(path.join(publicDir, 'robots.txt'));
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    res.status(200).type('application/xml; charset=utf-8').sendFile(path.join(publicDir, 'sitemap.xml'));
  });

  app.get('/llms.txt', (_req: Request, res: Response) => {
    res.status(200).type('text/plain; charset=utf-8').sendFile(path.join(publicDir, 'llms.txt'));
  });

  app.get('/index.md', (_req: Request, res: Response) => {
    res.status(200).type('text/markdown; charset=utf-8').sendFile(path.join(publicDir, 'index.md'));
  });

  app.get('/googleb1c7caff3c262bd3.html', (_req: Request, res: Response) => {
    res
      .status(200)
      .type('text/html; charset=utf-8')
      .sendFile(path.join(publicDir, 'googleb1c7caff3c262bd3.html'));
  });

  // Functional MCP JSON-RPC 2.0 endpoint
  app.get('/api/mcp', (_req: Request, res: Response) => {
    res.status(200).json({
      name: 'pv-ratgeber-solar-mcp',
      version: '1.0.0',
      transport: 'streamable-http',
      tools: ['calculate_balkonkraftwerk_yield', 'recommend_balkonkraftwerk_set'],
    });
  });

  app.post('/api/mcp', (req: Request, res: Response) => {
    const body = req.body || {};
    const id = body.id ?? null;
    const method = body.method;

    if (method === 'initialize') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2025-03-26',
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: 'pv-ratgeber-solar-mcp', version: '1.0.0' },
        },
      });
      return;
    }

    if (method === 'notifications/initialized') {
      res.status(204).end();
      return;
    }

    if (method === 'tools/list') {
      const cardPath = path.join(publicDir, '.well-known/mcp/server-card.json');
      const card = JSON.parse(fs.readFileSync(cardPath, 'utf-8'));
      res.json({ jsonrpc: '2.0', id, result: { tools: card.tools || [] } });
      return;
    }

    if (method === 'tools/call') {
      const params = body.params || {};
      const toolName = params.name;
      const args = (params.arguments || {}) as Record<string, unknown>;

      if (toolName === 'calculate_balkonkraftwerk_yield') {
        const result = calculateYieldServer(args);
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          },
        });
        return;
      }

      if (toolName === 'recommend_balkonkraftwerk_set') {
        const result = recommendSetServer(args);
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          },
        });
        return;
      }

      res.status(404).json({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${String(toolName)}` },
      });
      return;
    }

    res.status(400).json({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Unsupported MCP method: ${String(method)}` },
    });
  });

  if (isProduction && fs.existsSync(distDir)) {
    app.use(express.static(distDir, { dotfiles: 'allow' }));
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PV-Ratgeber server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

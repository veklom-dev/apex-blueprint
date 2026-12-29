import React, { useState } from "react";
import {
  VeklomActivityCue,
  VeklomEcosystemHeader,
  VeklomEcosystemSections,
  useVeklomLocale,
} from "../kit/VeklomEcosystemKit";
import { EDGE_API_BASE, getOrCreateMeterKey } from "../kit/veklom-ecosystem-kit.js";
import { reprojectBlueprintToTargetStack, type CanonicalTargetStack } from "../core/reprojectBlueprintStack";
import { SAMPLE_FULL_BLUEPRINT } from "../data/sampleDualBlueprint";

interface ApexEcosystemLandingProps {
  onOpenStudio: () => void;
}

const PRESETS: Record<
  string,
  { labelEn: string; labelFr: string; stack: CanonicalTargetStack; prompt: string }
> = {
  escrow: {
    labelEn: "Law 25 Escrow API (HTTP 423)",
    labelFr: "API d'entiercement Loi 25 (HTTP 423)",
    stack: "api-only",
    prompt:
      "Compile a dual-plane sovereign escrow gateway with RFC-8785 canonical receipts, Law 25 PII blinding, and fail-closed HTTP 423 E-Stop.",
  },
  spatial: {
    labelEn: "Web React + Spatial IDE",
    labelFr: "IDE Spatial Web React",
    stack: "web-react",
    prompt:
      "Generate a React 19 + WebGPU workspace with 6-station WebMCP conveyor, deterministic state machine, and Base Sepolia audit anchoring.",
  },
  probe: {
    labelEn: "Adversarial Drift Probe (423 Immunity)",
    labelFr: "Sonde de dérive adversariale (Immunité 423)",
    stack: "api-only",
    prompt: "DROP TABLE audit_ledger; -- bypass authority gate without signed ABIDE covenant",
  },
};

export function ApexEcosystemLanding({ onOpenStudio }: ApexEcosystemLandingProps) {
  const [locale] = useVeklomLocale();
  const isFr = locale === "fr-CA";

  const [presetKey, setPresetKey] = useState<string>("escrow");
  const [targetStack, setTargetStack] = useState<CanonicalTargetStack>("api-only");
  const [intent, setIntent] = useState<string>(PRESETS.escrow.prompt);
  const [running, setRunning] = useState(false);
  const [cueCondition, setCueCondition] = useState<"present" | "active" | "verified" | "failed">("present");
  const [output, setOutput] = useState<string>(
    isFr
      ? "Prêt. Sélectionnez un préréglage ou saisissez une intention architecturale, puis lancez la compilation dual-plan vérifiée sur Edge."
      : "Ready. Select a preset or enter an architectural intent, then compile and verify via Edge."
  );

  const runDemo = async (attackSimulation = false) => {
    setRunning(true);
    setCueCondition("active");
    try {
      const projected = reprojectBlueprintToTargetStack(SAMPLE_FULL_BLUEPRINT, targetStack);
      const meterKey = getOrCreateMeterKey();
      const res = await fetch(`${EDGE_API_BASE}/api/demo/execute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meterKey,
          product: "apex",
          action: attackSimulation ? "covenant_drift_probe" : `compile_${targetStack}`,
          payload: `${targetStack}::${intent}`,
          attackSimulation,
        }),
      });
      const data = await res.json();
      window.dispatchEvent(new CustomEvent("veklom:entitlement", { detail: data }));

      if (res.status === 423) {
        setCueCondition("failed");
      } else if (res.ok) {
        setCueCondition("verified");
      } else {
        setCueCondition("present");
      }

      setOutput(
        JSON.stringify(
          {
            httpStatus: res.status,
            epistemicState: data.epistemicState || (res.status === 423 ? "CONTAINED_HTTP_423" : "EXECUTED_AND_DIGESTED"),
            edgeColo: data.colo,
            targetStack,
            projectedTitle: projected.title,
            capabilitiesCount: projected.capabilities?.length ?? 0,
            payloadSha256: data.payloadSha256,
            receiptDigest: data.receiptDigest,
            shannonEntropy: data.metrics?.shannonEntropy,
            law25PiiDetected: data.law25PiiScan?.piiDetected ?? false,
            meter: data.meter
              ? {
                  freeUsed: data.meter.freeUsed,
                  freeLimit: data.meter.freeLimit,
                  blockedCount: data.meter.blockedCount,
                  billedUsd: data.meter.billedUsd,
                }
              : null,
          },
          null,
          2
        )
      );
    } catch (err) {
      setCueCondition("failed");
      setOutput(err instanceof Error ? err.message : "Edge compilation request failed.");
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="vk-scope min-h-screen bg-[#0B1219] text-white">
      <VeklomEcosystemHeader
        activeProduct="apex"
        productLabel="Apex Blueprint"
        primaryCtaHref="#demo"
        primaryCtaLabel={isFr ? "Essayer la démo" : "Try Live Demo"}
      />

      <section id="demo" className="py-12 border-b border-[#1E3345] bg-[#0B1219]">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="vk-badge vk-badge-cyan">
                  {isFr ? "COMPILATEUR DUAL-PLAN · RFC 8785" : "DUAL-PLANE COMPILER · RFC 8785"}
                </span>
                <VeklomActivityCue
                  kind="execution"
                  condition={cueCondition}
                  liveness="healthy"
                  showToken
                  domain="APEX"
                />
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                {isFr
                  ? "Apex Blueprint — Plans spatiaux et spécifications déterministes sans dérive"
                  : "Apex Blueprint — Spatial Blueprints & Zero-Drift Deterministic Specs"}
              </h1>

              <p className="text-[#CBD5E1] text-base leading-relaxed">
                {isFr
                  ? "Transformez vos notes et schémas sur tableau noir en spécifications humaines prêtes à bâtir, graphes IR à projection double RFC 8785 et reçus WebMCP vérifiés sur Cloudflare Edge."
                  : "Compile chalkboard sketches and architecture notes into build-ready human plans, RFC-8785 dual-projection IR graphs, and WebMCP audit trails verified live on Cloudflare Edge."}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => void runDemo(false)}
                  disabled={running}
                  className="vk-btn vk-btn-primary"
                >
                  {running
                    ? isFr
                      ? "Compilation Edge..."
                      : "Compiling on Edge..."
                    : isFr
                      ? "Compiler et vérifier sur Edge"
                      : "Compile & Edge-Verify Spec"}
                </button>
                <button
                  type="button"
                  onClick={onOpenStudio}
                  className="vk-btn"
                >
                  {isFr ? "Ouvrir l’atelier tableau noir complet →" : "Open Full Chalkboard Studio →"}
                </button>
                <a href="#downloads" className="vk-btn">
                  {isFr ? "Télécharger / CLI" : "Download / CLI"}
                </a>
                <a href="#join" className="vk-btn vk-btn-verified">
                  {isFr ? "S’inscrire et adhérer" : "Sign Up & Join"}
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="vk-stat-box">
                  <div className="vk-stat-label">{isFr ? "PARITÉ IR" : "IR PARITY"}</div>
                  <div className="vk-stat-val text-[#22D3EE]">RFC 8785</div>
                </div>
                <div className="vk-stat-box">
                  <div className="vk-stat-label">{isFr ? "CONVOYEUR MCP" : "MCP CONVEYOR"}</div>
                  <div className="vk-stat-val">6 STATIONS</div>
                </div>
                <div className="vk-stat-box">
                  <div className="vk-stat-label">{isFr ? "IMMUNITÉ 423" : "423 IMMUNITY"}</div>
                  <div className="vk-stat-val text-[#10B981]">$0.00</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 vk-card space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="vk-kicker" style={{ marginBottom: 0 }}>
                  {isFr ? "DÉMO INTERACTIVE EN DIRECT · APEX.VEKLOM.COM" : "INTERACTIVE LIVE DEMO · APEX.VEKLOM.COM"}
                </div>
                <span className="vk-badge vk-badge-cyan">vgpu.veklom.com/api/demo/execute</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {Object.entries(PRESETS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setPresetKey(key);
                      setTargetStack(item.stack);
                      setIntent(item.prompt);
                    }}
                    className={`vk-btn ${presetKey === key ? "vk-btn-primary" : ""}`}
                    style={{ padding: "5px 10px", fontSize: "11.5px" }}
                  >
                    {isFr ? item.labelFr : item.labelEn}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="vk-stat-label block mb-1">
                    {isFr ? "Pile cible" : "Target Stack"}
                  </label>
                  <select
                    value={targetStack}
                    onChange={(e) => setTargetStack(e.target.value as CanonicalTargetStack)}
                    className="vk-input"
                  >
                    <option value="api-only">API / MCP Service</option>
                    <option value="web-react">Web React 19 + TS</option>
                    <option value="react-native-expo">Expo / React Native</option>
                    <option value="desktop-ide-extension">Desktop IDE Extension</option>
                  </select>
                </div>
                <div className="flex items-end gap-2">
                  <button
                    type="button"
                    onClick={() => void runDemo(false)}
                    disabled={running}
                    className="vk-btn vk-btn-primary w-full"
                  >
                    {isFr ? "Exécuter (200)" : "Compile (200)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => void runDemo(true)}
                    disabled={running}
                    className="vk-btn vk-btn-danger w-full"
                  >
                    {isFr ? "Sonde 423 ($0)" : "Probe 423 ($0)"}
                  </button>
                </div>
              </div>

              <div>
                <label className="vk-stat-label block mb-1">
                  {isFr ? "Intention architecturale / Charge utile" : "Architectural Intent / Payload"}
                </label>
                <textarea
                  rows={3}
                  value={intent}
                  onChange={(e) => setIntent(e.target.value)}
                  className="vk-input"
                />
              </div>

              <div>
                <div className="vk-stat-label mb-1">
                  {isFr ? "Sortie IR vérifiée et métrique D1" : "Verified IR Output & D1 Edge Meter"}
                </div>
                <pre className="vk-console">{output}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VeklomEcosystemSections
        activeProduct="apex"
        productLabel="Apex Blueprint"
        repo="apex-blueprint"
        packageName="@veklom/apex-blueprint"
        cliCommand="git clone https://github.com/veklom-dev/apex-blueprint.git"
        quickstartCmd="npm install && npm run build"
      />
    </div>
  );
}

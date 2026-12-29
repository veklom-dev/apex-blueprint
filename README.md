<div align="center">
  <img src="./assets/veklom-logo.svg" alt="VEKLOM" width="120" />
  <h1>Apex Blueprint by Veklom</h1>
  <h3>Spatial Blueprint Command Studio — turn messy notes into build-ready human plans and deterministic machine specs.</h3>
  <p><strong>A VEKLOM Technology Product</strong></p>
  <p>
    <a href="https://apex.veklom.com/">Live Demo</a> |
    <a href="./INTEGRATION_MAP.md">Architecture</a> |
    <a href="./BUYER_PACKAGE.md">Package</a> |
    <a href="./veklom.yaml">Manifest</a> |
    <a href="https://veklom.com/">VEKLOM</a>
  </p>
</div>

---

# 01. Corporate & Product Identity

| Field | Value |
| --- | --- |
| Legal Entity | Veklom Inc. |
| Jurisdiction | Canada (Canada Business Corporations Act) |
| Product | Apex Blueprint by Veklom (ABIDE) |
| Product ID | `VKLM-APEX-001` |
| Division | Sovereign Planning & Dual-Plane Compilers |
| Repository Type | Source & Distribution |
| Canonical URL | `https://apex.veklom.com/` |
| Development Status | `IMPLEMENTED` |
| Verification Status | `PENDING_INDEPENDENT_REVIEW` |
| Ownership Status | `PENDING_VERIFICATION` |
| Maintainer | `anthony@veklom.com` |
| Last Reviewed | `2026-12-28` |

Corporate identity verification:
- **Legal name:** Veklom Inc.
- **Incorporation number:** CBCA `18464669` · CRA BN `731336178 RC0001`
- **Corporate record reference:** Corporations Canada Federal Search (`corpId=18464669`)

> Corporate identity does not establish ownership of every asset contained in this repository.

---

# 02. Executive Overview

## What is Apex Blueprint by Veklom?
**Apex Blueprint** (internal engine: `abide2`) is a spatial blueprint command studio that compiles unstructured notes, ideas, and audio transcripts into build-ready human plans, pure mathematical SEKED v4.02 directives, and strict Zod-validated Plan IR specifications. It pairs a React 19 / Vite 6 spatial canvas with an Express TypeScript control plane (`server.ts`), pluggable storage/payment connectors, and official VEKLOM brand identity marks.

## Who is it for?
- Founders and product architects turning messy specs into executable build plans.
- Engineering teams requiring deterministic, schema-validated Plan IR and dual-plane parity.
- Enterprise evaluators reviewing governed AI planning workflows.

## Who is it not for?
- Unsupervised real-money financial execution without isolated portfolios and human-approved limits.
- Regulated workloads claiming third-party certification not yet independently completed.

---

# 03. Capabilities & Maturity

| ID | Capability | Status | Evidence |
| --- | --- | --- | --- |
| `VKLM-CAP-001` | Spatial Blueprint Studio UI (React 19 + Vite 6) | `VERIFIED` | `https://apex.veklom.com/` (HTTP 200) |
| `VKLM-CAP-002` | Pure SEKED v4.02 Math Compiler (`src/compiler/seked.ts`) | `IMPLEMENTED` | `src/compiler/seked.ts` |
| `VKLM-CAP-003` | Strict Plan IR Zod Validation (`src/core/validation.ts`) | `IMPLEMENTED` | `src/core/validation.ts` |
| `VKLM-CAP-004` | Official VEKLOM Brand Vector Marks (`veklom-favicon.svg`, `veklom-mark.svg`) | `VERIFIED` | `./assets/veklom-logo.svg`, `./public/` |

---

# 04. Build, Run & Verification

```powershell
npm install
npm run lint    # tsc --noEmit
npm run build   # vite build && esbuild server.ts -> dist/server.cjs
npm start       # node dist/server.cjs
node validate.mjs
```

---

# 05. Machine Discovery & Manifest

- Canonical manifest: [`./veklom.yaml`](./veklom.yaml)
- Canonical URL: `https://apex.veklom.com/`
- Brand assets: [`./assets/veklom-logo.svg`](./assets/veklom-logo.svg), `./public/veklom-favicon.svg`, `./public/veklom-mark.svg`

---

# 06. Federal Incorporation Disclaimer & Legal Notices

Veklom Inc. is incorporated under the Canada Business Corporations Act. Federal incorporation does not constitute Government of Canada endorsement, regulatory certification, patent protection, trademark registration, automatic IP assignment, or a guarantee of commercial or technical performance.

<div align="center">
  <strong>VEKLOM</strong> · Where Cloud Meets Its Private Side.<br/>
  Canadian Technology · Governed Execution · Sovereign Infrastructure<br/>
  <a href="https://apex.veklom.com/">https://apex.veklom.com/</a> · Standard: <code>VGS-004</code> (<code>1.0.0-draft</code>)
</div>

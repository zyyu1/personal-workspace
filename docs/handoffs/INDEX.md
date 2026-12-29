# Personal Workspace Handoff Index

Current module gate summary (2026-12-29, `PWS-GOV-02`). This index is a pointer; each module's `STATUS.md`, frozen docs, QA evidence, and [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md) remain authoritative. Historical transitions are preserved inside those documents.

- Live project workflow & status: [`PM_WINDOW_HANDOFF.md`](./PM_WINDOW_HANDOFF.md)
- Live architecture & technical memory: [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)

| Module ID | Module Name | Design Status | Implementation Status | QA Status | Accepted Code / Merge Anchor | Current Handoff Path |
| --- | --- | --- | --- | --- | --- | --- |
| 007 | Study Workspace — Course Overview V1.0 | APPROVED / FROZEN | **MERGED / FINAL ACCEPTED**, PR #15; Issue #14 & #16 CLOSED | 24 PASS / 0 PARTIAL / 0 FAIL (including final Windows host acceptance) | Accepted code `1c35753804e6b99f2dc620756e4a8dce70f7292c`; merge `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | [`docs/handoffs/007/`](./007/) |
| 008 | Study Workspace — Course Learning Progress & Exercises V1.0 | APPROVED / FROZEN | **MERGED / FINAL CODE ACCEPTED**, PR #18; Issue #17 CLOSED | 30 PASS / 0 PARTIAL / 0 FAIL (Revision 01 independent QA; original rejection preserved) | Accepted code `d366710e51f5f4ab1cb6a10cb2919c46549afaed`; merge `48558a862b299b030fbd680aa9677115c92ca773` | [`docs/handoffs/008/`](./008/) |
| 009 | Study Workspace — Exams & Past Papers V1.0 | APPROVED / FROZEN | **MERGED / FINAL ACCEPTED** (with recorded limitations), PR #20; Issue #19 CLOSED | Rev02 independent QA 29 PASS / 1 PARTIAL / 0 FAIL; G4 ACCEPTED (Rev01 rejection preserved) | Accepted code `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`; merge `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | [`docs/handoffs/009/`](./009/) |
| I18N-01 | 中文默认界面与语言切换 | **APPROVED / FROZEN** (DEC-6=A, DEC-7) | **STAGE 3A REMEDIATION IN PROGRESS** (`I18N-01-3A-REWORK-01` dispatched to Cloud Execution per Addendum 03 / Option A), PR #22 (DRAFT) from `cd95f29`; Issue #21 OPEN | **PRIOR STAGE 3A (`cd95f29`): 10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED** (5 P2; report `3889bc46`; new SHA requires full re-anchored 3A & 3B; 3B/G4/G5 **HOLD**) | Rework base `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8` (UNMERGED) | [`docs/handoffs/I18N-01/`](./I18N-01/) |

**Boundary:** Modules 007–009 are merged. I18N-01 is in Stage 3A defect remediation (`I18N-01-3A-REWORK-01`, Cloud Execution) before new-SHA G2 re-review and re-anchored Stage 3A & 3B QA. Stage 3B, final G3, G4, and merge remain **HOLD**. B2B V1.1 (PR #13 `650ef85`, Issue #12) remains **PAUSED BY USER**; Module 010 / B3 / real Codex Queue remain **NOT AUTHORIZED**.

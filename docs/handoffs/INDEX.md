# Personal Workspace Handoff Index

Current module gate summary (2026-12-29, `PWS-GOV-02`). This index is a pointer; each module's `STATUS.md`, frozen docs, QA evidence, and [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md) remain authoritative. Historical transitions are preserved inside those documents.

- Live project workflow & status: [`PM_WINDOW_HANDOFF.md`](./PM_WINDOW_HANDOFF.md)
- Live architecture & technical memory: [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)

| Module ID | Module Name | Design Status | Implementation Status | QA Status | Accepted Code / Merge Anchor | Current Handoff Path |
| --- | --- | --- | --- | --- | --- | --- |
| 007 | Study Workspace — Course Overview V1.0 | APPROVED / FROZEN | **MERGED / FINAL ACCEPTED**, PR #15; Issue #14 & #16 CLOSED | 24 PASS / 0 PARTIAL / 0 FAIL (including final Windows host acceptance) | Accepted code `1c35753804e6b99f2dc620756e4a8dce70f7292c`; merge `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | [`docs/handoffs/007/`](./007/) |
| 008 | Study Workspace — Course Learning Progress & Exercises V1.0 | APPROVED / FROZEN | **MERGED / FINAL CODE ACCEPTED**, PR #18; Issue #17 CLOSED | 30 PASS / 0 PARTIAL / 0 FAIL (Revision 01 independent QA; original rejection preserved) | Accepted code `d366710e51f5f4ab1cb6a10cb2919c46549afaed`; merge `48558a862b299b030fbd680aa9677115c92ca773` | [`docs/handoffs/008/`](./008/) |
| 009 | Study Workspace — Exams & Past Papers V1.0 | APPROVED / FROZEN | **MERGED / FINAL ACCEPTED** (with recorded limitations), PR #20; Issue #19 CLOSED | Rev02 independent QA 29 PASS / 1 PARTIAL / 0 FAIL; G4 ACCEPTED (Rev01 rejection preserved) | Accepted code `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`; merge `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | [`docs/handoffs/009/`](./009/) |
| I18N-01 | 中文默认界面与语言切换 | **APPROVED / FROZEN** (DEC-6=A, DEC-7) | **G2 PASS** at `9204b671be80e4fd56c8e2bc817ce3f198add2b4`, PR #22 (DRAFT); Issue #21 OPEN | **PRIOR STAGE 3A (`db24d17`) NOT PASSED**: 13 PASS / 2 PARTIAL / 3 FAIL / 2 NOT VERIFIED (P1=1, P2=6; report `d4c5b3037b868e8dd5a1123e638074a44f02a38b`); remediation 02 delivered at `9204b671be80e4fd56c8e2bc817ce3f198add2b4` with first CI green, **G2 PASS** at that SHA; new full Stage 3A complete: 15 PASS / 3 PARTIAL / 0 FAIL / 2 NOT VERIFIED (P0=P1=0, P2=4; report `7b7d5fb820a4b0c8030f2a212a975739008c2063`); DEC-26~29 pending; 3B/final G3/G4/G5 **HOLD** | UNMERGED | [`docs/handoffs/I18N-01/`](./I18N-01/) |

**Boundary:** Modules 007–009 are merged. I18N-01 did not pass independent Stage 3A; remediation is approved per [DEC-20~22=A](../product/I18N-01_STAGE3A_db24d17_DECISIONS.md) and delivered; the new candidate passed G2 and completed a new full Stage 3A with 4 P2 open, pending [DEC-26~29](../product/I18N-01_STAGE3A_9204b67_DECISIONS.md). Stage 3B, final G3, G4, and merge remain **HOLD**. B2B V1.1 (PR #13 `650ef85`, Issue #12) remains **PAUSED BY USER**; Module 010 / B3 / real Codex Queue remain **NOT AUTHORIZED**.

# Trade Certification Hub (TCH) – Phase 1
## Project Kickoff Presentation

---

## Agenda

1. Proposal Understanding
2. Proposed Solution
3. Project Team
4. Communication Plan
5. Project Schedule
6. Upcoming Activities
7. A.O.B

---

## 1. Proposal Understanding

### Background

- HKGCC is an officially authorized Certification Body in Hong Kong, providing Certificate of Origin (CO), Certification of Documents (COD), ATA Carnet, PaySmart, and Trade Declaration (TDEC) services
- These services support Hong Kong's trading community — exporters, manufacturers, logistics operators, agents, and re-exporters

### Objective

- Consolidate **HKCO**, **TDEC**, and **administrative functions** into a unified **Trade Certification Hub (TCH)** platform
- Enable **AI-powered data processing**, improved user experience, and full integration with the Government's **Trade Single Window (TSW)**
- Deliver a stable **Base Platform** with modular architecture to support future expansion without major redevelopment

### Phase 1 Scope Summary

| Module | Status | Description |
|--------|--------|-------------|
| **Base Platform** | Mandatory | Unified registration, authentication, payment (incl. PaySmart), membership, courier, notifications, audit trail, multi-language (EN/TC/SC) |
| **TDEC Module** | Mandatory | Web-based import/export declarations (F1/F1A/F1B/F2/F2A/F2B), ETAS, TSW S-to-S submission, AI assistance |
| **AI Components** | Mandatory | AI OCR, pre-check, assistant (NLP auto-fill), company-specific learning, full auditability |
| **HKCO Module** | Optional | Hong Kong Made CO applications (CHKO, COP, CEPA, FORM AHK), ETAS, TSW S-to-S |

### Key Integration Points

- TCH Base Platform (SSO, POS, Notification, Templates)
- WebCO / CO System (transition period via API or other methods)
- PaySmart (balance checking & deduction only — no redevelopment)
- TSW S-to-S Gateway (Government submission)
- Courier Systems (SF Express API + generic courier template)

### What Is NOT in Phase 1

- ATA Carnet, Non-HK Made CO, or Certification of Documents
- Mobile app development (responsive web only)
- PaySmart redevelopment, restructuring, or migration
- Integration with external systems beyond TSW and HKGCC legacy

### Hard Deadline

- **TDEC S-to-S must be delivered by October 2026**, aligned with TSW Phase 3 requirement

---

## 2. Proposed Solution

### Architecture Principles

| Principle | Approach |
|-----------|----------|
| **Modular Architecture** | HKCO, TDEC, and future modules as independent, pluggable components |
| **SPOF Avoidance** | No single server, API, or individual can halt operations; minimize WebCO dependency |
| **Scalability & Performance** | Horizontally scalable frontend and backend; support peak CO/TDEC submission loads |
| **API-First Design** | All module interactions via defined APIs; future automation and third-party ready |
| **Configurability** | Business-configurable fees, holidays, branches, workflows without code changes |
| **AI-Enhanced UX** | Embedded AI across all modules for OCR, pre-check, NLP auto-fill, and behavior learning |
| **Security & Compliance** | Full audit trails, role-based access, data privacy, government compliance |

### Solution Components

#### Base Platform (Foundation Layer)
- Unified user registration, authentication & access control
- Payment handling — online + offline POS (PaySmart balance check & deduction via API/DB sync)
- Membership management with discount handling
- Courier handling (SF Express API integration)
- Notification Centre & Central Document List
- System configuration: fees, holidays, branches
- Full audit trail & reporting
- Multi-language interface (EN / TC / SC)

#### TDEC Module
- Web-based declaration forms: F1/F1A/F1B/F2/F2A/F2B
- ETAS-assisted submissions for walk-in/offline customers
- Complete workflow: Draft → Sign → Submit → Re-submit
- Real-time government response handling (Acknowledged / Query / Rejected)
- TSW S-to-S submission (JSON schema)
- HS Code table auto-update from HK Gov API
- Holiday table auto-update for fee calculation

#### HKCO Module (Optional)
- CO types supported: CHKO, COP, CEPA, FORM AHK
- Full/Partial applications with Exporter & Manufacturer declarations
- Template reuse and AI-assisted auto-fill
- Electronic CO printing & distribution
- Paper CO collection note generation
- Transitional operation with WebCO

#### AI Components (Shared)
- **AI OCR Engine** — Extract data from invoices, packing lists, waybills
- **AI Pre-check** — Detect missing fields, incorrect HS codes, anomalies with recommendations
- **AI Assistant** — Natural language auto-fill (Chinese/Cantonese/English), e.g. 「幫我 copy 上年三月去沙特的 CEPA CO。」
- **AI Behaviour Learning** — Company-specific history learning (no cross-company data usage)
- **Full AI Auditability** — All AI-assisted fields logged in audit trail

### Environment Strategy

| Environment | Purpose |
|-------------|---------|
| **DEV** | Development and unit testing |
| **UAT** | User acceptance testing with HKGCC SMEs |
| **PROD** | Live production environment |

- Full migration scripts and deployment procedures provided
- Complete source code and documentation delivered (no vendor lock-in)

---

## 3. Project Team

### Governance Structure

```
┌─────────────────────────────────────────────┐
│           Project Steering Committee        │
│        (HKGCC Leadership + Vendor PM)       │
└────────────────────┬────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
┌───────┴───────┐         ┌───────┴───────┐
│  HKGCC Team   │         │  Vendor Team  │
└───────┬───────┘         └───────┬───────┘
        │                         │
   ┌────┴────┐               ┌───┴────┐
   │         │               │        │
 Business   IT            Dev Team  QA/Testing
  SMEs    Support
```

### HKGCC Team (Client Side)

| Role | Responsibility |
|------|----------------|
| Project Sponsor | Strategic direction, budget approval, escalation authority |
| Project Manager | Day-to-day project oversight, schedule management |
| Business SMEs (Certification) | Workflow validation, UAT, CO/TDEC business rules |
| Business SMEs (Finance) | Payment logic, GL mapping, reporting requirements |
| IT Support | API documentation, legacy system access, infrastructure |

### Vendor Team

| Role | Responsibility |
|------|----------------|
| Project Manager | Overall delivery, risk management, client communication |
| Solution Architect | System design, architecture decisions, integration planning |
| Business Analyst | Requirements refinement, workflow documentation |
| Tech Lead / Dev Team | Development, unit testing, deployment |
| AI / ML Engineer | AI OCR, pre-check, NLP assistant, behaviour learning |
| QA Lead / Testers | Test planning, SIT, regression, UAT support |
| UI/UX Designer | Interface design, prototyping, user experience |

---

## 4. Communication Plan

### Regular Meetings

| Meeting | Frequency | Participants | Purpose |
|---------|-----------|-------------|---------|
| **Project Steering Committee** | Monthly | HKGCC Leadership, Vendor PM, Project Sponsor | Strategic review, escalation resolution, milestone sign-off |
| **Project Status Meeting** | Weekly / Bi-weekly | Both PMs, Tech Lead, BA, SMEs | Progress review, risk tracking, issue resolution |
| **Business Requirement Workshop** | As needed (intensive early phase) | BA, SMEs, Solution Architect | Finalize UI/UX, field-level logic, validation rules, workflows |
| **Technical Design Review** | As needed | Solution Architect, IT Support, Tech Lead | Integration design, API specs, migration planning |
| **Reporting Workshop** | As needed | Certification, Finance, BA | Report definitions, layouts, filters, export formats |
| **Sprint Demo / Review** | End of each sprint | Full project team | Demo deliverables, gather feedback, adjust backlog |

### Communication Channels

| Channel | Usage |
|---------|-------|
| Email | Formal communications, decisions, sign-offs |
| Project Management Tool | Task tracking, progress updates, issue logging |
| Instant Messaging | Day-to-day coordination, quick clarifications |
| Shared Document Repository | Requirements, designs, meeting minutes, deliverables |

### Escalation Path

```
Level 1: Project Manager (both sides) — resolve within 2 business days
    ↓ (if unresolved)
Level 2: Project Steering Committee — resolve within 5 business days
    ↓ (if unresolved)
Level 3: Executive Sponsors — final decision authority
```

### Key Reporting Artifacts

- Weekly Status Report (progress, risks, issues, next steps)
- Monthly Steering Committee Report (milestones, budget, key decisions)
- Meeting Minutes (all workshops and reviews — distributed within 2 business days)

---

## 5. Project Schedule

### High-Level Timeline (Kickoff: 16 Mar 2026 | Target: October 2026 Go-Live for TDEC)

```
        2026 Q1      2026 Q2         2026 Q3           2026 Q4
     Mar    Apr    May    Jun    Jul    Aug    Sep    Oct    Nov    Dec
      │      │      │      │      │      │      │      │      │      │
  16 Mar     │      │      │      │      │      │      │      │      │
      ├──────┤      │      │      │      │      │      │      │      │
      │ Kickoff     │      │      │      │      │      │      │      │
      │ & Setup     │      │      │      │      │      │      │      │
      ├──────┴──────┤      │      │      │      │      │      │      │
      │ Requirements       │      │      │      │      │      │      │
      │ & Design           │      │      │      │      │      │      │
      │             ├──────┴──────┴──────┤      │      │      │      │
      │             │ Development        │      │      │      │      │
      │             │ & Integration      │      │      │      │      │
      │             │                    ├──────┴──────┤      │      │
      │             │                    │ UAT &       │      │      │
      │             │                    │ Testing     │      │      │
      │             │                    │             ├────┤ │      │
      │             │                    │             │ GO │ │      │
      │             │                    │             │LIVE│ │      │
```

### Phase Breakdown

| Phase | Timeline | Key Deliverables |
|-------|----------|-----------------|
| **Phase 0: Project Kickoff & Setup** | 16 Mar – mid Apr 2026 | Project charter, environment setup (DEV/UAT/PROD), team onboarding, governance model |
| **Phase 1A: Requirements & Design** | Mid Mar – May 2026 | Business requirement workshops, UI/UX prototypes, technical architecture, integration design, AI dataset confirmation |
| **Phase 1B: Development — Base Platform** | May – Jun 2026 | User registration, SSO, payment (PaySmart integration), notifications, courier, audit trail |
| **Phase 1C: Development — TDEC Module** | May – Jul 2026 | Declaration forms, ETAS, TSW S-to-S, AI OCR/pre-check/assistant, workflow engine |
| **Phase 1D: Development — HKCO Module** (Optional) | Jun – Aug 2026 | CO application forms, WebCO transition bridge, AI integration, reporting |
| **Phase 1E: Integration & SIT** | Jul – Aug 2026 | End-to-end integration testing, TSW connectivity, PaySmart, WebCO bridging |
| **Phase 1F: UAT & Training** | Aug – Sep 2026 | User acceptance testing with HKGCC SMEs, training sessions, documentation |
| **Phase 1G: Go-Live & Stabilization** | Oct 2026 | Production deployment, parallel run with WebCO, hypercare support |

### Key Milestones

| Milestone | Target Date |
|-----------|------------|
| Project Kickoff | 16 Mar 2026 |
| Environment Setup Complete | Mid Apr 2026 |
| Requirements Sign-off | May 2026 |
| Base Platform Dev Complete | Jun 2026 |
| TDEC Module Dev Complete | Jul 2026 |
| HKCO Module Dev Complete (Optional) | Aug 2026 |
| SIT Complete | Aug 2026 |
| UAT Complete | Sep 2026 |
| **TDEC S-to-S Go-Live (Hard Deadline)** | **Oct 2026** |
| Post Go-Live Stabilization | Oct – Dec 2026 |

---

## 6. Upcoming Activities

### Immediate Next Steps (Post-Kickoff on 16 Mar 2026)

| # | Activity | Owner | Target |
|---|----------|-------|--------|
| 1 | Finalize and sign Project Charter & Governance Model | Both PMs | 16 – 27 Mar |
| 2 | Set up DEV, UAT, PROD environments | Vendor | 23 Mar – 3 Apr |
| 3 | Conduct Business Requirement Workshops (TDEC priority) | BA + SMEs | 23 Mar – 17 Apr |
| 4 | HKGCC to provide API documentation (WebCO, PaySmart, TSW) | HKGCC IT | 23 Mar – 3 Apr |
| 5 | HKGCC to provide sample documents for AI/OCR training | HKGCC Certification | 30 Mar – 10 Apr |
| 6 | Finalize UI/UX wireframes & prototypes (Base Platform + TDEC) | Vendor UX | 6 Apr – 1 May |
| 7 | Technical Design Review — integration architecture | Solution Architect + IT | 6 – 17 Apr |
| 8 | Begin Base Platform development sprint | Dev Team | Late Apr onwards |
| 9 | Confirm AI accuracy targets and training dataset scope | AI Engineer + SMEs | 6 – 17 Apr |
| 10 | Define detailed migration plan (user profiles, operational data) | BA + IT | 20 Apr – 1 May |

### Items to Be Finalized in Workshops

- Detailed UI/UX layouts and prototypes
- Field-level logic, validation rules, and exception workflows
- Business rules for cancellation, amendments, and re-submissions
- Transition arrangements from WebCO
- Data migration scope and mapping
- Permission model refinement (internal + external roles)
- AI accuracy tuning and dataset confirmation
- Branch-specific operational setup
- Report field definitions, layouts, grouping logic, filters, and export formats

---

## 7. A.O.B (Any Other Business)

### Key Assumptions to Confirm

- PaySmart continues as legacy; Phase 1 scope limited to balance check & deduction
- TCH unified login replaces existing WebCO and PaySmart login pages
- Parallel operation with WebCO supported during transition
- HKGCC provides necessary interfaces for WebCO ↔ TCH data communication
- Vendor delivers full source code and documentation with no vendor lock-in

### Risk Areas for Discussion

| Risk | Mitigation |
|------|-----------|
| TSW S-to-S schema changes or delays | Early engagement with Government; design for schema flexibility |
| WebCO transition complexity | Phased transition plan; parallel operation during cutover |
| AI accuracy for OCR/pre-check | Early dataset collection; iterative tuning with SME feedback |
| PaySmart integration constraints | Limit scope to balance check/deduction; use API or DB sync |
| Compressed timeline (16 Mar kickoff → Oct 2026 TDEC go-live, ~7 months) | Prioritize TDEC in development sprints; run requirements & early development in parallel; weekly progress tracking |

### Open Questions

1. TSW S-to-S — latest schema version and integration timeline from Government?
2. WebCO API documentation readiness and access timeline?
3. PaySmart integration method preference — API vs. database synchronization?
4. Branch-specific operational differences to consider?
5. Data retention and archival policies for audit trail?
6. Specific AI accuracy benchmarks or KPIs expected?
7. Preferred technology stack constraints (if any)?

### Reminders

- All workshop sessions are part of the contracted scope (not chargeable change requests)
- This Business Requirement document prevails over the original RFQ where differences exist
- AI components are **mandatory** in Phase 1 (not optional as stated in original RFQ)

---

*Document prepared for TCH Phase 1 Project Kickoff*
*Reference: Business Requirement v1.0 — 4 Dec 2025*

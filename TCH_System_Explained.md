# Trade Certification Hub (TCH) — System Explained

A comprehensive guide for anyone with no prior knowledge of the client, their business, or the system.

---

## Table of Contents

1. [Who Is the Client](#1-who-is-the-client)
2. [What Business Problem Does This Solve](#2-what-business-problem-does-this-solve)
3. [How International Trade Documentation Works in Hong Kong](#3-how-international-trade-documentation-works-in-hong-kong)
4. [The Two Core Services in Scope](#4-the-two-core-services-in-scope)
5. [System Architecture — The Three Layers](#5-system-architecture--the-three-layers)
6. [Module 1: Base Platform — Purpose, Logic & Workflow](#6-module-1-base-platform--purpose-logic--workflow)
7. [Module 2: TDEC — Purpose, Logic & Workflow](#7-module-2-tdec--purpose-logic--workflow)
8. [Module 3: HKCO — Purpose, Logic & Workflow](#8-module-3-hkco--purpose-logic--workflow)
9. [Module 4: AI Components — Purpose, Logic & Workflow](#9-module-4-ai-components--purpose-logic--workflow)
10. [User Roles — Who Uses the System and Why](#10-user-roles--who-uses-the-system-and-why)
11. [External Integrations — What the System Talks To](#11-external-integrations--what-the-system-talks-to)
12. [Configuration & Master Data — What Needs to Be Managed](#12-configuration--master-data--what-needs-to-be-managed)
13. [Complete Function-to-Requirement Traceability Matrix](#13-complete-function-to-requirement-traceability-matrix)
14. [Glossary](#14-glossary)

---

## 1. Who Is the Client

**HKGCC** stands for the **Hong Kong General Chamber of Commerce**. It is one of the oldest and most influential business associations in Hong Kong.

Among its many roles, HKGCC is an **officially authorized Certification Body** designated by the Hong Kong Government. This means it has the legal authority to:

- Issue **Certificates of Origin (CO)** — official documents proving where goods were manufactured
- Process **Trade Declarations (TDEC)** — mandatory government filings for every import and export through Hong Kong

These are not optional paperwork. **Every shipment** entering or leaving Hong Kong requires a trade declaration, and many shipments require a certificate of origin to qualify for preferential tariffs under trade agreements.

**HKGCC's customers** are Hong Kong's trading community: exporters, manufacturers, logistics companies, trading agents, and re-exporters. These businesses rely on HKGCC to process their documentation quickly and accurately so their goods can move.

---

## 2. What Business Problem Does This Solve

### The Current State (Before TCH)

HKGCC currently operates multiple disconnected legacy systems:

| System | Purpose | Problem |
|--------|---------|---------|
| **WebCO** | Online Certificate of Origin applications | Aging platform, limited features, no AI |
| **CO System** | Internal CO processing | Separate from the public-facing system |
| **PaySmart** | HKGCC's proprietary prepaid payment system | Standalone, not integrated with modern workflows |
| **Manual TDEC** | Trade declarations | No unified online system yet |

Each system has its own login, its own data, and its own processes. There is no single place for a customer to see all their submissions, no AI to help fill forms, and no automated connection to the Government's new Trade Single Window (TSW).

### The Government Mandate

The Hong Kong Government is building the **Trade Single Window (TSW)** — a single electronic portal where all trade-related documents must be submitted. TSW Phase 3 requires that **all trade declarations be submitted electronically via system-to-system (S-to-S) connections** by **October 2026**. This is a legal deadline, not a soft target.

HKGCC must build a system that can submit declarations electronically to TSW, or it will no longer be able to serve its customers.

### What TCH Does

The **Trade Certification Hub (TCH)** replaces the disconnected legacy systems with a **single unified platform** that:

1. Lets customers apply for certificates and submit declarations in one place
2. Connects directly to the Government's TSW via automated system-to-system submission
3. Uses AI to help customers fill forms faster and with fewer errors
4. Handles payments, notifications, and document management in one system
5. Gives HKGCC staff tools to process walk-in customers and oversee operations
6. Provides management with reports and configurable business rules

---

## 3. How International Trade Documentation Works in Hong Kong

To understand the system, you need to understand the real-world processes it automates.

### Trade Declarations (Why They Exist)

Hong Kong law requires that **every import and export** must be declared to the Government within 14 days. The declaration tells the Government:

- What goods are being moved (described using HS codes — a universal product classification system)
- How much, what value, and in what currency
- Where the goods came from and where they're going
- Who is the importer/exporter and who is the consignee
- What ship/flight carried them, what the bill of lading number is

Failure to declare or late declaration results in **financial penalties**. The penalty amount depends on how late the declaration is, calculated using working days (hence the system needs a holiday calendar).

There are 6 form types:

| Form | Purpose |
|------|---------|
| **F1** | Standard import declaration |
| **F1A** | Amendment to an existing import declaration |
| **F1B** | Supplementary import declaration (additional items) |
| **F2** | Standard export/re-export declaration |
| **F2A** | Amendment to an existing export declaration |
| **F2B** | Supplementary export declaration |

### Certificates of Origin (Why They Exist)

When goods are exported from Hong Kong, the receiving country may charge lower tariffs if the goods can be proven to originate from a country that has a trade agreement with them. A **Certificate of Origin (CO)** is the official document that proves where goods were manufactured.

HKGCC issues 4 types of certificates, each serving a different trade agreement:

| Certificate | Full Name | Purpose |
|-------------|-----------|---------|
| **CHKO** | Certificate of Hong Kong Origin | Proves goods were manufactured in Hong Kong |
| **COP** | Certificate of Origin — Processing | For goods that underwent substantial processing in Hong Kong |
| **CEPA** | Closer Economic Partnership Arrangement CO | For goods exported to mainland China under the CEPA preferential tariff agreement |
| **FORM AHK** | ASEAN-HK FTA Certificate of Origin | For goods exported to ASEAN countries under the free trade agreement |

Each type has different rules about what qualifies, what evidence is needed, and what forms must be filled.

A CO application requires declarations from two parties:
- **Exporter Declaration** — the company shipping the goods
- **Manufacturer Declaration** — the company that made the goods

An application can be:
- **Full** — both exporter and manufacturer(s) submit together
- **Partial** — only one party submits (the other submits separately)

### Walk-in Customers and ETAS

Not all customers can use online systems. Some businesses, especially smaller ones, bring their paper forms to HKGCC's physical branches. HKGCC counter staff then:

1. Collect the paper forms and payment at the counter
2. Enter the data into the system on behalf of the customer
3. Submit it electronically to the Government

This process is called **ETAS (Electronic Trade Application System)** — converting paper to electronic. It's a critical function because HKGCC cannot refuse walk-in customers, but the Government requires electronic submission.

---

## 4. The Two Core Services in Scope

### TDEC (Trade Declaration) — Mandatory in Phase 1

**Business purpose:** Allow HKGCC's customers to electronically file import and export declarations with the Hong Kong Government.

**Why it's mandatory:** The Government's TSW Phase 3 requires electronic S-to-S submission by October 2026. This is a legal compliance deadline.

**Who uses it:**
- External users (traders) file their own declarations online
- HKGCC counter staff file declarations for walk-in customers (ETAS)
- Supervisors monitor volumes, handle queries, and manage fee settings

### HKCO (Hong Kong Certificate of Origin) — Optional in Phase 1

**Business purpose:** Allow HKGCC's customers to apply for Certificates of Origin online, replacing the aging WebCO system.

**Why it's optional:** There is no immediate Government deadline, so it can be deprioritized if needed. However, HKGCC wants it in Phase 1.

**Who uses it:**
- External users apply for certificates online
- Certification Officers process walk-in paper applications (ETAS)
- Supervisors generate reports, manage fees, and oversee the certificate issuance process

---

## 5. System Architecture — The Three Layers

```
┌──────────────────────────────────────────────────────────────────┐
│                        APPLICATION MODULES                       │
│                                                                  │
│   ┌──────────────┐   ┌──────────────┐   ┌──────────────────┐   │
│   │  TDEC Module  │   │  HKCO Module  │   │  Future Modules  │   │
│   │  (Mandatory)  │   │  (Optional)   │   │  (Phase 2+)      │   │
│   └──────┬───────┘   └──────┬───────┘   └──────────────────┘   │
│          │                  │                                    │
│   ┌──────┴──────────────────┴──────────────────────────────┐    │
│   │              SHARED AI COMPONENTS                       │    │
│   │   OCR Engine │ Pre-check │ NLP Assistant │ Learning     │    │
│   └──────────────────────────┬─────────────────────────────┘    │
│                              │                                   │
├──────────────────────────────┼───────────────────────────────────┤
│                        BASE PLATFORM                             │
│                                                                  │
│  User Auth │ Payment/POS │ Membership │ Courier │ Notifications  │
│  Audit Trail │ Central Doc List │ Configuration │ Multi-language │
│                                                                  │
├──────────────────────────────┼───────────────────────────────────┤
│                     EXTERNAL INTEGRATIONS                        │
│                                                                  │
│  TSW (Government) │ WebCO (Legacy) │ PaySmart │ SF Express       │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Why this structure matters:**

The Base Platform is the shared foundation. Everything — login, payment, notifications, audit trail — works the same way whether you're filing a TDEC or applying for a CO. This means:

- A new module (e.g., ATA Carnet in Phase 2) can plug in without rebuilding the login, payment, or notification systems
- Customers have one login, one place to see all their documents, one payment wallet
- HKGCC staff have one dashboard to manage everything

> **BRD Reference:** Section 2.1(1) — "The Base Platform is the shared core for all TCH modules"; Section 3.1 — "Modules must be pluggable without affecting the Base Platform"

---

## 6. Module 1: Base Platform — Purpose, Logic & Workflow

The Base Platform is not a user-facing "module" customers choose to use. It is the invisible foundation that powers everything else. Think of it as the operating system that all applications run on.

### 6.1 User Registration & Authentication

**Purpose:** Control who can access the system and what they can do.

**Workflow — External Users:**
```
1. User visits TCH portal
2. Registers as Individual User or Company Admin
3. Provides personal/company details (name, email, company, Business Registration Number)
4. (Optional) Verifies identity via i-Smart (HK Government login)
5. Account enters "Pending Approval" state
6. HKGCC Supervisor reviews and approves the registration
7. User receives notification of approval
8. User can now log in with assigned roles and access rights
```

**Workflow — Company Admin Managing Sub-users:**
```
1. Company Admin logs in
2. Creates sub-user accounts (drafters, submitters, viewers)
3. Assigns roles to each sub-user
4. Maintains company profile (address, contact, BR info)
5. Can deactivate or modify sub-user access at any time
```

**Workflow — Internal Staff:**
```
1. Staff logs in via SSO (Single Sign-On — HKGCC's internal authentication)
2. System identifies their role (Counter Staff, Certification Officer, Supervisor, Admin)
3. Shows only the functions they're authorized to use
```

**Why this matters:** Proper access control ensures that only verified companies can submit declarations, that staff can only access what they need, and that every action is traceable to a specific person.

> **BRD Reference:** Section 2.1(1) — "Unified user registration, authentication and access control"; Appendix A1(i)(1) — Registration & Login; A1(i)(2) — Company Admin user management; A1(ii)(1) — Staff SSO

### 6.2 Payment Handling (POS)

**Purpose:** Collect fees for every declaration and certificate application.

Every TDEC filing and every CO application has a fee. The system must collect payment before submission. HKGCC supports multiple payment methods because different customers prefer different options.

**Supported Payment Methods:**
| Method | Online/Offline | Notes |
|--------|---------------|-------|
| PaySmart | Both | HKGCC's proprietary prepaid wallet — customer deposits money in advance and the system deducts per transaction |
| Cash | Offline only | Walk-in counter payments |
| Cheque | Offline only | Walk-in counter payments |
| FPS | Online | Hong Kong's Faster Payment System (instant bank transfer) |
| Bank Transfer | Both | Traditional bank transfer |

**PaySmart Special Logic:**

PaySmart is unique to HKGCC. It's a deposit-based prepaid system. Customers top up their PaySmart balance and each submission automatically deducts the fee. In Phase 1, the system only needs to:
1. **Check the balance** — query how much the customer has available
2. **Deduct the fee** — subtract the submission fee from their balance

No top-up, no migration, no redesign of PaySmart itself.

**Workflow — Online Payment:**
```
1. User completes their declaration/application
2. System calculates the fee (based on fee tables, applying membership discounts)
3. User selects payment method
4. If PaySmart: system checks balance → deducts amount → confirms
5. If FPS/Bank Transfer: system records payment reference
6. Receipt is generated with unique number
7. Submission proceeds
```

**Workflow — Offline (Counter) Payment:**
```
1. Customer walks in with paper forms
2. Counter staff selects payment method (Cash/Cheque/FPS/PaySmart)
3. Staff collects payment FIRST, before entering the application
4. Receipt is generated and linked to the application
5. Staff then enters and submits the application
```

**Workflow — Void/Refund:**
```
1. Staff initiates void or refund
2. System requires Supervisor approval
3. Supervisor reviews and approves/rejects
4. System records: approval timestamp, reason, officer ID, supervisor ID
```

> **BRD Reference:** Section 2.1(1) — "Payment Handling for both online and offline"; Appendix A1(ii)(2) — Counter Services; A1(iii)(2) — Approve Refunds/Voids

### 6.3 Membership & Discounts

**Purpose:** HKGCC members get discounted rates on all services.

HKGCC operates a membership program. Companies that pay annual membership fees receive discounts on CO and TDEC fees. The system needs to:

1. Know which company belongs to which membership tier
2. Automatically apply the correct discount when calculating fees
3. Allow supervisors to manage tier assignments

| Tier | Discount | Used For |
|------|----------|----------|
| Standard | 0% | Non-members (base rates apply) |
| Silver | 5% | Basic membership |
| Gold | 15% | Premium membership |
| Platinum | 20% | Top-tier membership |

> **BRD Reference:** Section 2.1(1) — "Membership Handling for discounts"

### 6.4 Courier Handling

**Purpose:** Ship physical certificates to customers who don't collect in person.

Some certificates (particularly paper COs) need to be physically delivered to customers. HKGCC uses SF Express as their primary courier. The system integrates with SF Express's API to:

1. Create shipment orders automatically when a certificate is ready
2. Track delivery status
3. Provide tracking information to the customer
4. Support a generic courier template for other providers

> **BRD Reference:** Section 2.2 — "Courier integration (SF Express API + generic courier template) is included in Phase 1"

### 6.5 Notification Centre

**Purpose:** Keep users informed about everything happening with their submissions.

Users receive notifications for:
- Registration approval/rejection
- Government responses to their submissions (acknowledged, query, rejected)
- Payment confirmations
- Certificate readiness (approved, ready for download/collection)
- System announcements and maintenance

Notifications appear both **in-app** and are sent **via email**.

> **BRD Reference:** Section 2.1(1) — "Notification Centre"; Appendix A1(i)(4) — Notifications & Messages

### 6.6 Central Document List

**Purpose:** A single place to see everything across all modules.

Instead of checking TDEC status in one screen and CO status in another, the Central Document List combines everything into one unified view. A customer can see:
- All their TDEC declarations and their current statuses
- All their CO applications and their current statuses
- All payment records
- All certificates issued

This is the "one-stop shop" view that makes the platform feel unified rather than like separate systems stitched together.

> **BRD Reference:** Section 2.1(1) — "Central Document List"; Appendix A1(i)(5) — View Transaction History

### 6.7 Audit Trail

**Purpose:** Record every action by every user and every system process for compliance and accountability.

Hong Kong trade documentation is legally significant. The Government can audit HKGCC's records. Therefore, **every action must be logged**:

| What's Logged | Example |
|--------------|---------|
| User actions | Created declaration, edited field, signed, submitted |
| AI actions | AI auto-filled fields, AI pre-check results |
| System actions | TSW submission, TSW response received, auto-retry |
| Payment actions | Payment processed, void requested, refund approved |
| Config changes | Fee table updated, holiday added, user role changed |

Each log entry includes: **timestamp, user ID, IP address, action description, and reference number**.

> **BRD Reference:** Section 2.1(1) — "Full audit trail"; Section 3.7 — "audit trail must comply with HKGCC IT and Government requirements"; Appendix A2(iii) — "Audit log must record every declaration creation, edit, signature, and submission"

### 6.8 Multi-Language Interface

**Purpose:** Serve Hong Kong's multilingual population.

The system must support three languages throughout:
- **EN** — English
- **TC** — Traditional Chinese (繁體中文)
- **SC** — Simplified Chinese (简体中文)

> **BRD Reference:** Section 2.1(1) — "EN/TC/SC interface"

---

## 7. Module 2: TDEC — Purpose, Logic & Workflow

### What TDEC Is

TDEC stands for **Trade Declaration**. Under Hong Kong law, every import into and every export out of Hong Kong must be declared to the Customs and Excise Department (C&ED) through the Government's **Trade Single Window (TSW)**. 

HKGCC, as an authorized service provider, helps businesses file these declarations. Currently, some businesses submit through other channels, but TSW Phase 3 is standardizing everything to electronic S-to-S (system-to-system) submission.

### Why TDEC Is Mandatory and Time-Critical

The Hong Kong Government's TSW Phase 3 mandates that all trade declarations must be submitted electronically. HKGCC must have its TDEC system connected to TSW's S-to-S API by **October 2026** or it will be unable to provide declaration services. This is the **hard deadline** driving the entire project.

### Complete TDEC Workflow — External User (Online)

```
Step 1: LOGIN
├── User logs into TCH with company account
├── System loads user's roles, permissions, and company profile
└── User sees TDEC dashboard with past declarations and drafts

Step 2: CREATE NEW DECLARATION
├── Select declaration type:
│   ├── Import: F1 (standard), F1A (amendment), F1B (supplementary)
│   └── Export: F2 (standard), F2A (amendment), F2B (supplementary)
├── System applies correct TSW form schema for the selected type
├── User fills in required fields:
│   ├── Consignor (sender) — name and address
│   ├── Consignee (receiver) — name and address
│   ├── Goods description — what is being shipped
│   ├── HS Code — international product classification code
│   ├── Quantity and unit of measurement
│   ├── Declared value and currency
│   ├── Country of origin
│   ├── Port of loading and port of discharge
│   ├── Vessel name, voyage number, bill of lading number
│   └── Supporting documents (invoice, packing list — optional upload)
└── User can save as draft at any time

Step 3: USE AI ASSISTANCE (Optional but encouraged)
├── AI OCR: Upload an invoice → AI extracts product description,
│   quantity, unit, unit price, total value, consignor, consignee
├── AI Auto-Fill: Type a natural language command like
│   "幫我 copy 上年三月嗰個 record" (copy last March's record)
│   → AI finds and pre-fills from past submissions
├── AI Pre-check: Click "Run Pre-check" → AI checks for:
│   ├── Missing required fields
│   ├── HS code that doesn't match the goods description
│   ├── Abnormal values (e.g., unusually high declared value)
│   └── Provides recommendations, not auto-corrections
└── AI Behaviour Learning: System learns the company's patterns
    over time to suggest better defaults (no cross-company learning)

Step 4: SIGN DECLARATION
├── All declarations require digital signing before submission
├── Uses cloud-based digital signature under HKGCC
├── Once signed, the declaration is LOCKED — no further edits
├── Any change requires re-signing
└── System logs: timestamp, user ID, IP address, reference number

Step 5: PAY & SUBMIT
├── System calculates fee (based on fee table + membership discount)
├── User selects payment method (PaySmart / FPS / Bank Transfer)
├── Payment is processed
├── System performs final validation checks
├── Declaration data is saved to TCH database
├── System submits to Government TSW via S-to-S API (JSON schema)
├── System displays: submission timestamp, internal reference number
└── Status changes to "Submitted" — awaiting TSW response

Step 6: RECEIVE GOVERNMENT RESPONSE (Real-time)
├── TSW responds with one of three outcomes:
│   ├── ACKNOWLEDGED — Government received and accepted the declaration ✓
│   ├── QUERY — Government requires corrections or clarification ⚠
│   │   └── User must revise and re-submit
│   └── REJECTED — Submission failed (e.g., invalid HS code) ✗
│       └── User must create a new corrected declaration
├── Response is received in real-time
├── User is notified via in-app notification and email
└── All responses and history are stored for audit

Step 7: VIEW HISTORY
├── All submissions and re-submissions
├── Government replies (acknowledgements, queries, rejections)
├── Amendments (F1A/F2A submissions linked to originals)
├── Error logs and previous drafts
├── Payment records
└── All records include timestamps and user details
```

### TDEC Workflow — Internal Staff (ETAS / Walk-in)

When a customer walks into an HKGCC branch with paper forms:

```
Step 1: Staff receives hard copy application form at counter
Step 2: Staff collects payment via OFFLINE POS (Cash/Cheque/FPS/PaySmart)
        ↳ Payment happens BEFORE data entry (unlike online flow)
Step 3: Staff enters all declaration fields from the paper form
Step 4: Staff can upload scanned copies of supporting documents
Step 5: Staff submits using HKGCC's digital signature (not the customer's)
Step 6: Staff ID is recorded alongside the submission
Step 7: TSW response is handled the same way as online submissions
```

**Key difference from online:** Payment comes first (offline POS), then data entry. The staff member acts on behalf of the customer using HKGCC's own digital signature.

### TDEC Workflow — Supervisor / Manager

Supervisors don't file declarations. They oversee operations:

```
├── View daily/monthly declaration volumes
├── View daily discrepancy reports (submissions with issues)
├── View summary of accepted / rejected / queried submissions
├── View detailed TSW error code logs
├── View financial reconciliation (fees collected vs submissions)
├── Configure fee tables (with Draft → Review → Publish workflow)
├── Manage HS Code table (auto-sync from HK Government)
├── Manage Holiday/Non-working day table (for late penalty calculation)
├── Export all reports: CSV / Excel / PDF
└── View full audit trail: every creation, edit, signature, submission
    with IP address and timestamp
```

> **BRD Reference:** Section 2.1(2) — full TDEC module requirements; Appendix A2 — complete TDEC user journeys

---

## 8. Module 3: HKCO — Purpose, Logic & Workflow

### What HKCO Is

HKCO stands for **Hong Kong Made Certificate of Origin**. It is an official document issued by HKGCC (as an authorized certification body) that certifies goods were manufactured or substantially processed in Hong Kong.

Foreign customs authorities accept this certificate as proof of origin, which determines the tariff rate applied to the goods. Without the correct CO, goods may be charged the highest tariff rate or even refused entry.

### Complete HKCO Workflow — External User (Online)

```
Step 1: LOGIN
├── User logs into TCH with company account
└── User sees HKCO dashboard with past applications

Step 2: CREATE NEW APPLICATION
├── Select CO Type:
│   ├── CHKO — Certificate of Hong Kong Origin
│   ├── COP — Certificate of Origin (Processing)
│   ├── CEPA — Closer Economic Partnership Arrangement CO
│   └── FORM AHK — ASEAN-HK FTA Certificate
├── Select Application Type:
│   ├── Full Application — Exporter + Manufacturer submit together
│   └── Partial Application — Only one party submits now
└── Fill in the declaration forms:

    EXPORTER DECLARATION:
    ├── Exporter name and address
    ├── Consignee name and address
    ├── Country of destination
    ├── Port of discharge
    ├── Invoice number and date
    └── Upload supporting documents

    MANUFACTURER DECLARATION:
    ├── Manufacturer name and address
    ├── Factory/subcontractor details
    ├── Manufacturing process description
    └── Upload supporting documents (factory records, etc.)

    GOODS DETAILS:
    ├── Goods description
    ├── HS Code
    ├── Quantity and unit
    ├── FOB (Free on Board) value and currency
    └── Supporting evidence of origin

Step 3: USE AI ASSISTANCE (Same as TDEC)
├── AI OCR: Upload invoice/packing list/waybill → extract data
├── AI Auto-Fill: "幫我 copy 上年三月去沙特的 CEPA CO"
│   → AI finds and pre-fills from past applications
├── AI Pre-check: Check for missing fields, incorrect HS codes,
│   insufficient origin evidence
└── AI Behaviour Learning: Company-specific, privacy-protected

Step 4: CHOOSE DELIVERY METHOD
├── Electronic CO — PDF certificate, can be emailed/downloaded
└── Paper CO — Physical certificate, collected at HKGCC branch

Step 5: SIGN & SUBMIT
├── Digital signature
├── Payment (based on CO type and membership tier)
├── System submits to TSW via S-to-S
└── Status: "Submitted"

Step 6: RECEIVE GOVERNMENT RESPONSE
├── Acknowledged — Government received the application
├── Query — Government needs additional information
│   └── User must respond and re-submit
├── Rejected — Application failed
│   └── System shows rejection reason
└── APPROVED — Certificate is issued! ✓
    ├── Certificate Number assigned
    ├── Electronic CO: Download PDF, email to third parties
    └── Paper CO: Print Collection Note, collect at HKGCC branch

Step 7: PRINT / COLLECT CERTIFICATE
├── Electronic CO:
│   ├── Print the PDF
│   ├── Email certified copy to buyers/customs
│   └── Download from Central Document List anytime
└── Paper CO:
    ├── Print the Collection Note
    ├── Take it to the specified HKGCC branch
    └── Collect the original stamped certificate
```

### HKCO Workflow — Certification Officer (ETAS)

```
Step 1: Walk-in customer brings paper application forms
Step 2: Officer collects payment via OFFLINE POS
Step 3: Officer enters application data into TCH on behalf of customer
Step 4: Officer scans and uploads supporting documents
Step 5: Officer submits using HKGCC's digital signature
Step 6: ETAS flag is recorded — links submission to the officer
Step 7: Government response handled as normal
Step 8: If approved and paper delivery: officer arranges collection
```

### HKCO Workflow — Supervisor / Manager

```
├── Daily / monthly transaction reports
├── Daily audit trail
├── Daily / monthly payment summary
├── Raw data export (CSV / Excel)
├── Fee tables (view or update depending on permission)
├── Filter reports by: date, branch, officer, CO type
└── All CO logic must follow TSW requirements and C&ED regulations
```

> **BRD Reference:** Section 2.1(4) — HKCO module requirements; Appendix A3 — complete HKCO user journeys

---

## 9. Module 4: AI Components — Purpose, Logic & Workflow

AI is **mandatory in Phase 1** (despite being listed as optional in the original RFQ). It is a shared service used by both TDEC and HKCO modules.

### 9.1 AI OCR Engine

**Purpose:** Extract structured data from unstructured documents (invoices, packing lists, bills of lading, waybills).

**How it works:**
```
1. User uploads a document (e.g., commercial invoice PDF)
2. AI OCR processes the document
3. System extracts structured fields:
   ├── Invoice number and date
   ├── Consignor / Consignee names and addresses
   ├── Goods description
   ├── HS Code (if present on the document)
   ├── Quantity and unit
   ├── Unit price and total value
   └── Confidence score for each extracted field
4. User reviews the extracted data
5. User clicks "Apply to Form" to auto-fill the declaration/application
6. AI extraction is logged in the audit trail
```

**Why it matters:** Manually typing invoice data into forms is slow and error-prone. OCR reduces data entry time from ~15 minutes to ~2 minutes per submission.

> **BRD Reference:** Section 2.1(3) — "AI OCR engine"; Appendix A2(i)(4) — "AI OCR: extract product description, quantity, unit, unit price, total value"

### 9.2 AI Pre-check

**Purpose:** Catch errors before submission, reducing Government queries and rejections.

**How it works:**
```
1. User clicks "Run Pre-check" before signing
2. AI analyzes the form data against:
   ├── Completeness — are all required fields filled?
   ├── HS Code validation — does the code match the goods description?
   ├── Value reasonableness — is the declared value plausible?
   ├── Historical comparison — does this deviate from past submissions?
   └── TSW schema requirements — will TSW accept this data?
3. Results shown as:
   ├── ERRORS (red) — must be fixed before submission
   ├── WARNINGS (orange) — should be reviewed but not blocking
   └── PASSED (green) — checks that were satisfied
4. User reviews and addresses issues
5. Pre-check results are logged in audit trail
```

**Why it matters:** Government queries and rejections are costly — they delay shipments and require rework. Pre-check catches the most common errors before they reach the Government.

> **BRD Reference:** Section 2.1(3) — "AI pre-check (missing fields, mismatches, anomalies)"; Appendix A2(i)(4) — "AI Pre-check: detect missing fields, HS code mismatches, abnormal values"

### 9.3 AI Assistant (Natural Language Auto-Fill)

**Purpose:** Let users interact with the system using natural language (Chinese/Cantonese and English) to speed up form completion.

**Example commands:**
- 「幫我 copy 上年三月去沙特的 CEPA CO。」 → System finds and pre-fills from last March's CEPA application to Saudi Arabia
- "Copy my last F2 declaration to Tokyo" → System finds and pre-fills
- "What HS code should I use for Bluetooth speakers?" → System suggests 8518.22

**Critical rule:** AI assists but **never auto-submits**. The user must always review and confirm.

> **BRD Reference:** Section 2.1(3) — "AI assistant (natural language auto-fill)"; Appendix A2(i)(4), A3(i)(5)

### 9.4 AI Behaviour Learning

**Purpose:** Get smarter over time based on each company's specific filing patterns.

**How it works:**
- System learns from a company's historical submissions
- Suggests defaults based on the company's most common values
- Learns common product descriptions, HS codes, consignees, and trade routes
- **Privacy rule:** No cross-company learning — Company A's data is never used to train Company B's suggestions

**Why the privacy rule:** Trade data is commercially sensitive. A company's suppliers, buyers, products, and pricing must remain confidential.

> **BRD Reference:** Section 2.1(3) — "Company-specific learning (no cross-company data usage)"

### 9.5 AI Auditability

**Purpose:** Every AI action must be traceable and transparent.

When AI fills a field, the audit trail records:
- Which fields were AI-filled vs. manually entered
- The AI confidence level for each field
- The source document (for OCR)
- Whether the user modified the AI suggestion

> **BRD Reference:** Section 2.1(3) — "Full AI auditability"; Section 3.6 — "All AI actions must be transparent and auditable"

---

## 10. User Roles — Who Uses the System and Why

### External Roles (Customers)

| Role | Real-World Person | What They Do in the System |
|------|-------------------|---------------------------|
| **External User** | A staff member at a trading company (clerk, shipping coordinator) | Creates and submits TDEC declarations and HKCO applications for their company. Can save drafts, use templates, use AI. Cannot manage other users. |
| **Company Admin** | The office manager or compliance lead at a trading company | Everything an External User can do, PLUS: create and manage sub-user accounts, assign roles, maintain company profile, view all company activity logs, configure partner lists and templates. |

### Internal Roles (HKGCC Staff)

| Role | Real-World Person | What They Do in the System |
|------|-------------------|---------------------------|
| **Counter Staff** | Front desk staff at HKGCC branches | Handles walk-in customers: collects payment via offline POS, enters TDEC declarations on behalf of customers (ETAS), prints receipts, performs shift close and day close. |
| **Certification Officer** | CO processing specialist at HKGCC | Handles walk-in CO applications: enters HKCO applications on behalf of customers (ETAS), uploads scanned documents, processes certificate issuance. |
| **Supervisor / Manager** | Team lead or branch manager at HKGCC | Oversees operations: approves registrations, approves refunds/voids, views reports (daily/monthly volumes, financial reconciliation, TSW error logs), configures fee tables and holiday calendars, manages HS codes. |
| **System Administrator** | IT administrator at HKGCC | Full system access: manages all user accounts, configures branches, manages roles and permissions, system-level settings, all configuration pages. |

### Permission Logic

Permissions are layered:
- **Module access** — can the user see the TDEC/HKCO menu at all?
- **Function access** — within TDEC, can they create? sign? submit? view reports?
- **Data scope** — can they see all companies' data or only their own?
- **ETAS access** — can they submit on behalf of others?

> **BRD Reference:** Appendix A1(i)(1-2) — External user registration and Company Admin; A1(ii) — Internal staff roles; A1(iii) — Manager/Supervisor oversight; A1(iv) — "Role-based access control for every function"

---

## 11. External Integrations — What the System Talks To

### 11.1 TSW (Trade Single Window) — Government S-to-S

**What:** The Hong Kong Government's electronic portal for all trade-related submissions.

**How:** TCH submits declaration/application data to TSW using a **system-to-system (S-to-S) API** in **JSON format** according to the Government's schema. TSW responds in real-time with acknowledgements, queries, or rejections.

**Why:** Legal requirement. All trade declarations and CO applications must be submitted electronically to TSW.

> **BRD Reference:** Section 2.1(2) — "Full S-to-S submission to TSW"; Section 2.2 — "TSW S-to-S gateway"

### 11.2 WebCO — Legacy System Bridge

**What:** HKGCC's current Certificate of Origin platform used by the public.

**How:** During the transition period, TCH must operate in parallel with WebCO. Data must flow between the two systems (e.g., users should be able to copy data from WebCO submissions into new TCH applications). HKGCC will provide API or other interface methods.

**Why:** You can't switch off the old system overnight. Customers need time to migrate, and WebCO handles services not in Phase 1 (COD, Non-HK CO).

> **BRD Reference:** Section 2.2 — "WebCO/CO System (via provided API / or other methods during transition period)"; Section 2.4 — "The system must support parallel operation with WebCO"

### 11.3 PaySmart — Legacy Payment System

**What:** HKGCC's proprietary prepaid deposit system. Customers top up a balance and each submission deducts from it.

**How:** Phase 1 integration is limited to two operations:
1. **Balance inquiry** — check how much the customer has
2. **Deduction** — subtract the fee amount

No top-up, no migration, no new UI. PaySmart continues to operate independently.

> **BRD Reference:** Section 2.1(1) — PaySmart requirements; Section 2.2 — "PaySmart integration is limited to balance checking and deducting payment amounts"

### 11.4 SF Express — Courier Service

**What:** Hong Kong's leading courier service, used to deliver physical certificates.

**How:** TCH integrates with SF Express's API to create shipment orders and track deliveries. A generic courier template is also available for other providers.

> **BRD Reference:** Section 2.2 — "External systems for courier handling (e.g., SF Express API)"

### 11.5 HK Government Data Sources

**What:** Government-published reference data that the system needs to stay current:
- **HS Code table** — the classification system for goods, updated periodically
- **Public Holiday calendar** — needed for late penalty fee calculations

**How:** Auto-sync or easy manual import from Government APIs/websites.

> **BRD Reference:** Appendix A2(iii) — "Hong Kong HS code table can be updated automatically from HK Gov API"; A2(iv) — "Holiday table can be updated automatically from HK Gov released public holiday data"

---

## 12. Configuration & Master Data — What Needs to Be Managed

The system must be configurable **without code changes**. Business rules change over time (fees go up, holidays change, new HS codes are added), and HKGCC staff need to make these changes themselves.

### 12.1 Fee Tables

**What:** The price of every service (TDEC filing fees, CO application fees, late penalties).

**Configuration elements:** Fee code, module (TDEC/HKCO), fee type, member rate, non-member rate, effective-from date, effective-to date.

**Change workflow:** Draft → Review → Publish (dual approval required). Each change is version-controlled and logged.

> **BRD Reference:** Section 3.5 — "Fees... must be configurable without code change"; Appendix A1(iii)(4) — "Fee Tables... Draft → Review → Publish workflow with dual approval"

### 12.2 Holiday / Non-Working Day Calendar

**What:** Public holidays and non-working days (e.g., Typhoon Signal No. 8).

**Why it matters:** TDEC late penalties are calculated based on **working days** after the shipment. If a typhoon closes offices, that day doesn't count. Getting this wrong means overcharging or undercharging penalties.

> **BRD Reference:** Appendix A2(iii) — "Add Non-working date table (e.g. Typhoon No. 8), for the use of calculation TDEC fees"

### 12.3 HS Code Table

**What:** The Harmonized System code table — the international standard for classifying traded goods. Each code maps to a specific product category and has associated quantity units and rules.

**Why it matters:** Every declaration and CO application requires an HS code. Using the wrong code leads to Government queries or rejections.

> **BRD Reference:** Appendix A2(iii) — "Hong Kong HS code table can be updated automatically from HK Gov API, with effective date and the corresponding HS Code quantity units and rules"

### 12.4 Branch Configuration

**What:** HKGCC's physical office locations (Central, Tsim Sha Tsui, Mong Kok, etc.).

**Configuration elements:** Branch name, address, phone, operating hours, manager, active/inactive status.

> **BRD Reference:** Section 2.1(1) — "System configuration: fees, holidays, branches"

### 12.5 Roles & Permissions

**What:** The permission matrix defining which role can access which function.

**Why it's configurable:** As HKGCC's operations evolve, they may need to adjust permissions without developer involvement.

> **BRD Reference:** Appendix A1(iv) — "Role-based access control for every function"

### 12.6 Payment Settings

**What:** Accepted payment methods, receipt templates, GL mapping codes.

> **BRD Reference:** Appendix A1(iii)(4) — "Payment Settings: Accepted methods, receipt templates"

---

## 13. Complete Function-to-Requirement Traceability Matrix

This table maps every system function to the specific section of the Business Requirement Document (BRD v1.0) that mandates it.

### Base Platform Functions

| System Function | BRD Section | BRD Requirement |
|----------------|-------------|-----------------|
| Unified Login Page | 2.1(1), 2.4, A1(i)(1) | "Unified user registration, authentication and access control"; "The TCH unified login page will replace existing WebCO and PaySmart login pages" |
| User Registration (External) | A1(i)(1) | "Register as an Individual User or Company Admin... Await supervisor approval for account activation" |
| Company Admin — Sub-user Management | A1(i)(2) | "Create, invite, and deactivate sub-users; Assign roles; Maintain company details" |
| Staff SSO Login | A1(ii)(1) | "Internal staff authenticate via internal SSO" |
| Registration Approval (Supervisor) | A1(iii)(1) | "Supervisors verify and approve Company Admin registrations" |
| Role-Based Access Control | A1(iv) | "Role-based access control for every function" |
| Online Payment (POS) | 2.1(1), A1(ii)(2) | "Payment Handling for both online and offline" |
| PaySmart Balance Check & Deduction | 2.1(1), 2.2, 2.4 | "Real-time PaySmart balance checking; Deducting the payment amount" |
| Offline POS (Counter) | A1(ii)(2) | "Collecting offline payments via Cash, Cheque, FPS, PaySmart, Bank Transfer" |
| Receipt Generation | A1(ii)(2) | "Each receipt must be uniquely numbered and linked to the related application(s)" |
| Void / Refund (Supervisor Approval) | A1(iii)(2) | "Supervisors must approve any refund or void" |
| Shift Close / Day Close | A1(ii)(2) | "Perform shift close and day close" |
| Membership Discount Handling | 2.1(1) | "Membership Handling for discounts" |
| Courier Integration (SF Express) | 2.2 | "Courier integration (SF Express API + generic courier template)" |
| Notification Centre | 2.1(1), A1(i)(4) | "Notification Centre"; "Users receive real-time notifications" |
| Central Document List | 2.1(1), A1(i)(5) | "Central Document List"; "central document repository across all TCH services" |
| Audit Trail | 2.1(1), 3.7 | "Full audit trail, reporting support"; "audit trail must comply with HKGCC IT and Government requirements" |
| Multi-Language (EN/TC/SC) | 2.1(1) | "EN/TC/SC interface" |
| Modular Architecture | 2.1(1), 3.1, A1(iv) | "Modular, scalable architecture"; "Modules must be pluggable without affecting the Base Platform" |

### TDEC Module Functions

| System Function | BRD Section | BRD Requirement |
|----------------|-------------|-----------------|
| Declaration List (filtered by role) | A2(i)(8) | "User can view all submissions and re-submissions" |
| Create Declaration (F1/F1A/F1B/F2/F2A/F2B) | 2.1(2), A2(i)(2) | "Web-based declarations (F1/F1A/F1B/F2/F2A/F2B)" |
| Save Draft / Templates / Auto-fill | A2(i)(3) | "User may save drafts, auto-fill common fields, use partner lists" |
| AI OCR on Documents | 2.1(3), A2(i)(4) | "AI OCR: extract product description, quantity, unit, unit price, total value" |
| AI Pre-check | 2.1(3), A2(i)(4) | "AI Pre-check: detect missing fields, HS code mismatches, abnormal values" |
| AI Auto-Fill (NLP) | 2.1(3), A2(i)(4) | "AI Auto-Fill (Natural Language, support both Chinese/Cantonese and English)" |
| AI Behaviour Learning | 2.1(3), A2(i)(4) | "AI Behaviour Learning: company-specific improvement over time" |
| Digital Signature | A2(i)(5) | "All declarations require digital signing... Once signed, declaration becomes locked" |
| Payment Before Submission | A2(i)(6) | "Payment via POS (online)" |
| S-to-S Submission to TSW | 2.1(2), A2(iv) | "Full S-to-S submission to TSW"; "Submits the application data to Government TSW via S-to-S interface (JSON schema)" |
| Real-time TSW Response Handling | 2.1(2), A2(i)(7) | "Real-time government response handling"; "Acknowledged / Query / Rejected" |
| Re-submit After Query | A2(i)(7) | "User may revise and re-submit only for Query cases" |
| Declaration History | A2(i)(8) | "All submissions and re-submissions, Replies from the government, Amendments, Error logs, Previous drafts, Payment history" |
| ETAS Submission (Counter Staff) | 2.1(2), A2(ii) | "ETAS (paper-to-electronic) submissions... handling walk-in/offline customers" |
| ETAS — Offline POS First | A2(ii) | "Payment is collected via offline POS at counter, before creating application" |
| ETAS — Staff Digital Signature | A2(ii) | "Staff submit the TDEC via HKGCC provided digital signature" |
| ETAS — Staff ID Recording | A2(ii) | "Staff ID should be recorded refer to TDEC submission" |
| Daily/Monthly Volume Reports | A2(iii) | "Daily and monthly declaration volume" |
| Discrepancy Reports | A2(iii) | "Daily discrepancy reports" |
| Accept/Reject Summary | A2(iii) | "Summary of accepted / rejected submissions" |
| TSW Error Code Logs | A2(iii) | "Detailed TSW error code logs" |
| Financial Reconciliation | A2(iii) | "Financial reconciliation for submission fees" |
| Report Export (CSV/Excel/PDF) | A2(iii) | "Reports must be exportable in: CSV / Excel / PDF" |
| HS Code Table Management | A2(iii), A2(iv) | "Hong Kong HS code table can be updated automatically from HK Gov API" |
| Holiday/Non-Working Day Table | A2(iii), A2(iv) | "Holiday table can be updated automatically from HK Gov released public holiday data" |
| Fee Table Management | A2(iii) | "Fees setting" |
| Auto-Retry for Network Issues | A2(iv) | "Auto retry mechanism for temporary network issues" |
| Built-in Validation Rules | A2(iv) | "Built-in validation rules to prevent invalid submissions" |

### HKCO Module Functions

| System Function | BRD Section | BRD Requirement |
|----------------|-------------|-----------------|
| Application List | A3(i)(1) | "User logs in under the company account" |
| Create CO Application (CHKO/COP/CEPA/FORM AHK) | 2.1(4), A3(i)(2) | "Web-based applications (CHKO, COP, CEPA, FORM AHK)" |
| Full/Partial Application Selection | A3(i)(3) | "Full = Exporter + Manufacturer(s); Partial = only one party submits" |
| Exporter Declaration Form | A3(i)(3a) | "Exporter Declaration — fill in required fields; upload documents" |
| Manufacturer Declaration Form | A3(i)(3b) | "Manufacturer Declaration — fill in required fields; upload documents" |
| Template Save / Reuse | A3(i)(4) | "Users may reuse product lists, consignee lists, past declarations and templates" |
| AI Assistance (OCR/Pre-check/NLP/Learning) | 2.1(3), A3(i)(5) | "AI assists but never auto-submits"; AI OCR, Pre-check, Auto-Fill, Behaviour Learning |
| Payment & Submission | A3(i)(6) | "Payment via POS (online); Submits to TSW via S-to-S" |
| Government Response Handling | A3(i)(7) | "Application status updates to Acknowledged or Query" |
| Certificate Printing (Electronic) | A3(i)(8) | "Print the PDF; Email to third parties; Download certified copy" |
| Collection Note (Paper CO) | A3(i)(8) | "Print the collection note; Collect original copy at HKGCC branches" |
| ETAS — Certification Officer | 2.1(4), A3(ii) | "Officer creates and submits application on behalf of user" |
| Transition with WebCO | 2.1(4), 2.4 | "Transitional operation with WebCO"; "parallel operation with WebCO" |
| HKCO Reports | A3(iii) | "Daily / monthly transaction reports; Daily audit trail; Payment summary; Raw data export" |
| Report Filtering | A3(iii) | "Reports must be filterable by date, branch, officer, and CO type" |

### AI Functions

| System Function | BRD Section | BRD Requirement |
|----------------|-------------|-----------------|
| AI OCR Engine | 2.1(3) | "AI OCR engine" |
| AI Pre-check (Validation) | 2.1(3) | "AI pre-check (missing fields, mismatches, anomalies)" |
| AI Assistant (NLP Auto-fill) | 2.1(3) | "AI assistant (natural language auto-fill)" |
| Company-Specific Learning | 2.1(3) | "Company-specific learning (no cross-company data usage)" |
| AI Auditability | 2.1(3), 3.6 | "Full AI auditability"; "All AI actions must be transparent and auditable" |
| AI Never Auto-Submits | 3.6 | "AI assists but never auto-submits" |

### Configuration Functions

| System Function | BRD Section | BRD Requirement |
|----------------|-------------|-----------------|
| Fee Table Configuration | 2.1(1), A1(iii)(4) | "System configuration: fees"; "Fee Tables... Draft → Review → Publish workflow" |
| Holiday Calendar Configuration | 2.1(1), A2(iii) | "System configuration: holidays"; "Non-working date table" |
| Branch Configuration | 2.1(1) | "System configuration: branches" |
| HS Code Table Management | A2(iii), A2(iv) | "HS code table can be updated automatically" |
| Payment Settings | A1(iii)(4) | "Payment Settings: Accepted methods, receipt templates" |
| Role/Permission Management | A1(iv) | "Role-based access control for every function" |
| Config Change Audit | A1(iii)(4) | "Each configuration change is version-controlled and logged" |

---

## 14. Glossary

| Term | Definition |
|------|-----------|
| **TCH** | Trade Certification Hub — the new unified platform being built |
| **HKGCC** | Hong Kong General Chamber of Commerce — the client |
| **TSW** | Trade Single Window — the Government's electronic portal for trade submissions |
| **S-to-S** | System-to-System — automated API connection between TCH and TSW |
| **TDEC** | Trade Declaration — mandatory government filing for every import/export |
| **HKCO** | Hong Kong Made Certificate of Origin — official proof of where goods were made |
| **CHKO** | Certificate of Hong Kong Origin |
| **COP** | Certificate of Origin — Processing |
| **CEPA** | Closer Economic Partnership Arrangement Certificate of Origin (HK-China trade) |
| **FORM AHK** | ASEAN-Hong Kong Free Trade Agreement Certificate of Origin |
| **ETAS** | Electronic Trade Application System — paper-to-electronic conversion by HKGCC staff for walk-in customers |
| **POS** | Point of Sale — payment processing (online and offline counter) |
| **PaySmart** | HKGCC's proprietary prepaid deposit payment system |
| **WebCO** | The existing CO platform being replaced (runs in parallel during transition) |
| **HS Code** | Harmonized System code — international product classification used for customs |
| **CO** | Certificate of Origin |
| **C&ED** | Customs and Excise Department (Hong Kong Government) |
| **SSO** | Single Sign-On — internal staff authentication |
| **F1/F1A/F1B** | Import declaration forms (standard / amendment / supplementary) |
| **F2/F2A/F2B** | Export declaration forms (standard / amendment / supplementary) |
| **FOB** | Free on Board — the value of goods at the port of shipment |
| **GL Mapping** | General Ledger mapping — linking fee codes to accounting codes for finance |
| **OCR** | Optical Character Recognition — AI reading text from scanned documents |
| **NLP** | Natural Language Processing — AI understanding human language commands |
| **UAT** | User Acceptance Testing — client testing before go-live |
| **BRN** | Business Registration Number — unique identifier for Hong Kong companies |

---

*Document created as a companion guide to Business Requirement v1.0 (4 Dec 2025)*
*For team onboarding, proposal preparation, and stakeholder alignment*

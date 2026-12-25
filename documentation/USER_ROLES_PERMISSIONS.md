# Flytech TravelERP — User Roles & Permissions Matrix

**Date:** 25 December 2026  
**Enforcement:** Enforced on **both** Frontend (menu/action visibility) and Backend (NestJS Guards & Decorators).  
**Note:** FlyCreativeNG's B2B portal was blocked during inspection; this RBAC matrix is a proposed enterprise standard tailored for Flytech and fully configurable in Admin Settings.

---

## 1. Standard Roles

| Role Key | Display Name | Scope |
|---|---|---|
| `SUPER_ADMIN` | Super Admin | Full system access, settings, backups, APIs, RBAC |
| `COMPANY_ADMIN` | Company Admin | All branches, inventory, approvals, reports, staff |
| `BRANCH_MANAGER` | Branch Manager | Single branch operations, bookings, agents, branch reports |
| `ACCOUNTANT` | Accountant | Vouchers, ledgers, wallet approvals, GST invoices, finance reports |
| `BOOKING_EXECUTIVE` | Booking Executive | Flight/service bookings, PNR queue, enquiries, cancellations |
| `TRAVEL_AGENT` | Travel Agent | Own bookings, own wallet, own sub-agents, own statements |
| `SUB_AGENT` | Sub-Agent | Own bookings within parent agent's allocated credit/wallet |
| `SUPPORT_EXECUTIVE` | Support Executive | View bookings/enquiries, respond to customer queries |

---

## 2. Supported Permission Actions

`VIEW` | `CREATE` | `EDIT` | `DELETE` | `APPROVE` | `REJECT` | `EXPORT` | `PRINT` | `CANCEL` | `REFUND`

---

## 3. Baseline Matrix

| Module | Super Admin | Company Admin | Branch Mgr | Accountant | Booking Exec | Travel Agent | Sub-Agent | Support |
|---|---|---|---|---|---|---|---|---|
| Dashboard | All | All | Branch | Finance | Ops | Own | Own | Read |
| Flight Search & Public Catalog | All | All | All | View | View | View | View | View |
| Bookings & PNR | All | All | Branch | View | Create/Edit/Cancel | Create/View/Req Cancel | Create/View | View |
| Cancellations & Refunds | All | Approve/Reject | Approve/Reject | Refund | Req/Edit | Req | Req | View |
| Inventory (Flights/Visa/Tours/Svcs) | All | All | View/Edit | View | View | View | View | View |
| Agents & KYC | All | All | Branch | View | View | Sub-agents | None | View |
| Wallet & Top-ups | All | Approve/Reject | View | Approve/Reject | View | Req/View Own | View Own | None |
| Accounts, Vouchers & Ledgers | All | View/Export | Branch View | All | None | Own Statement | None | None |
| Reports & Exports | All | All | Branch | Finance | Ops | Own | Own | None |
| Users, Roles & Settings | All | Users only | None | None | None | None | None | None |
| Audit Logs & Backups | All | View | None | None | None | None | None | None |

# Solano CSF System Workflow Manual

## A. System Overview

The Solano Client Satisfaction Feedback (CSF) system collects client feedback after public transactions, creates and tracks office queue tickets, and provides role-based reporting for municipality offices.

### Users

| Role | Main responsibility |
|---|---|
| Public Client | Enter a queue ticket code and submit feedback. |
| Office Administrator | Monitor active tickets and generate QR queue tickets for their office. |
| Head Office Administrator | Generate tickets, monitor the queue, manage services, and view rendered-service reports. |
| HR Administrator | Monitor tickets, view statistics and office feedback, review rendered services, and manage services. |
| Super Administrator | Manage client accounts, track tickets, view office-based reports, and reset or enable/disable accounts. |

## B. Overall Workflow

```mermaid
flowchart TD
    A[Start] --> B[Open Solano CSF]
    B --> C{Admin or public client?}
    C -->|Public client| D[Open Create Feedback]
    D --> E[Read welcome and choose language]
    E --> F[Enter queue ticket code]
    F --> G{Ticket valid and unused?}
    G -->|No| H[Show ticket error]
    H --> F
    G -->|Yes| I[Complete feedback form]
    I --> J{All required answers valid?}
    J -->|No| I
    J -->|Yes| K[Submit feedback]
    K --> L[Save feedback and mark ticket used]
    L --> M[Show submission confirmation]
    C -->|Admin| N[Open Sign In]
    N --> O[Enter username and password]
    O --> P{Credentials and account active?}
    P -->|No| Q[Show sign-in error]
    Q --> O
    P -->|Yes| R[Create authenticated session]
    R --> S[Open role-based dashboard or module]
    S --> T[Perform role task]
    T --> U[System displays result or confirmation]
    U --> V{Continue?}
    V -->|Yes| S
    V -->|No| W[Sign out]
    W --> X[Clear session and return to sign-in]
```

## C. Public Client Workflow

```mermaid
flowchart TD
    A[Open Create Feedback] --> B[Read the notice]
    B --> C[Optional: switch English/Filipino]
    C --> D[Select Got It]
    D --> E[Enter queue code]
    E --> F{Code exists and not used/expired?}
    F -->|No| G[Show Invalid, Used, or Expired message]
    G --> E
    F -->|Yes| H[Profile: name if required, contact, gender]
    H --> I[Select or confirm service]
    I --> J[Affiliation]
    J --> K[Age group]
    K --> L[Address and barangay]
    L --> M[Employment status]
    M --> N[Answer eight 1-to-5 satisfaction questions]
    N --> O[Enter optional comments]
    O --> P[Submit]
    P --> Q{Submission valid?}
    Q -->|No| R[Show validation error]
    R --> O
    Q -->|Yes| S[Save feedback and mark ticket used]
    S --> T[Show success confirmation]
```

### Public client steps

1. Open `/create-feedback`.
2. Read the welcome message and switch language if needed.
3. Enter the queue code printed or shown in the QR ticket.
4. Continue only when the system confirms the ticket.
5. Complete the respondent profile and demographic questions.
6. Confirm the selected service. If the ticket was generated for leave application, also confirm the leave type already attached to the ticket.
7. Answer each satisfaction statement using a 1–5 scale.
8. Add comments when desired, then submit.
9. The system marks the ticket **used** after successful submission and returns to the first screen.

### Public feedback result

- Feedback is linked to the ticket, office, selected service, and submission time.
- The ticket cannot be submitted again after it is marked `used`.
- Expired and invalid tickets are rejected.

## D. Admin Role Workflows

### All administrators

```mermaid
flowchart TD
    A[Open Sign In] --> B[Enter username and password]
    B --> C{Account active and credentials valid?}
    C -->|No| D[Stay on Sign In and show error]
    D --> B
    C -->|Yes| E[Start authenticated session]
    E --> F{Role}
    F -->|Super Admin| G[Open Overview]
    F -->|HR Admin| H[Open Live Monitoring]
    F -->|Office Admin| H
    F -->|Head Office Admin| H
    G --> I[Use role menu]
    H --> I
```

### Office Administrator

- **Dashboard:** view current queue totals and report statistics.
- **Live Monitoring:** filter active tickets by date and status; generate tickets for the office.
- **Settings:** change password, view profile, login history, notifications, and security options.

### Head Office Administrator

- **Live Monitoring:** view and filter active tickets and generate tickets.
- **Total Service Rendered:** filter by date and review service counts and employee activity.
- **Settings:** manage services, profile, security, and notifications.
- **Service Management:** add a service, open its details, edit it, and activate or deactivate it.

### HR Administrator

- **Dashboard:** view queue totals and report statistics.
- **Live Monitoring:** filter active tickets.
- **Total Service Rendered:** review services rendered during a date range.
- **Reports:** select an office and date range for queue or feedback statistics; review office feedback by office, month, and year.
- **Settings:** manage office services and account settings.

### Super Administrator

- **Account Management:** search accounts, reset a password, or change account status to active/inactive.
- **Add Client Account:** enter name, username, password, office, and role.
- **Ticket Tracker:** filter tickets by office and date and review ticket status.
- **System Report:** currently a placeholder page and should not be described as a working report.
- **Settings:** use available profile, security, notification, and account settings.

## E. Ticket Generation Workflow

```mermaid
flowchart TD
    A[Open Live Monitoring] --> B[Select Generate Ticket]
    B --> C[Choose one or more active services]
    C --> D{Leave application selected?}
    D -->|Yes| E[Select a leave type]
    D -->|No| F[Continue]
    E --> F
    F --> G{Other Service selected?}
    G -->|Yes| H[Enter service description]
    G -->|No| I[Continue]
    H --> I
    I --> J{Required fields complete?}
    J -->|No| K[Show validation message]
    K --> C
    J -->|Yes| L[Create ticket and QR code]
    L --> M[Show ticket code and QR]
    M --> N[Print QR]
```

## F. Outputs and Statuses

| Status | Meaning |
|---|---|
| `pending` | Ticket is created but feedback is not submitted. |
| `used` | Feedback has been submitted successfully. |
| `expired` | Ticket is no longer accepted for feedback. |
| `active` | User account or service is enabled. |
| `inactive` | User account or service is disabled. |

Other outputs include success/error toasts, confirmation dialogs, reports and charts, office feedback tables, rendered-service counts, login history, and notification entries.

## G. Logout

1. Open the profile menu in the top-right navigation.
2. Select Sign Out.
3. The system clears the authentication cookie and redirects away from the protected admin area.

## H. Common Troubleshooting

| Situation | Recommended action |
|---|---|
| Ticket is reported as invalid | Recheck the code and ask staff to generate a new ticket. |
| Ticket was already used | Submit feedback only once for a generated ticket. |
| Sign-in fails | Check username and password, account status, and login permissions. |
| Password assistance opens | Follow the password assistance modal or contact the system administrator. |
| Cannot access a menu | Confirm the signed-in account role; menus are role-filtered. |
| Report is empty | Change the selected office or date range and confirm that feedback exists. |

## I. Missing or Placeholder Areas

- `docs/infographic.md` was not present in the repository.
- `/admin/overview/report/system` is a placeholder (`System Report`) and has no implemented report content.
- No captured screenshots or PNG/JPG workflow images were found in the workspace.
- The public landing page, how-it-works articles, and feedback page provide the public entry points, but the actual screenshot states should be confirmed in the running application.
- Password-assistance behavior is implemented as a modal; this manual does not describe backend account recovery beyond that visible interface.

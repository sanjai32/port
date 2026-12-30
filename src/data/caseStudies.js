/**
 * The expandable case study for each project, keyed by project id.
 * `architecture` is a list of layers, top to bottom; each layer lists its components.
 */
export const caseStudies = {
  "asset-circulation": {
    features: [
      {
        title: "Face-verified handovers",
        text: "Assets are issued or returned only after a face scan confirms the employee."
      },
      {
        title: "Passwordless admin sign-in",
        text: "Administrators sign in with their face, matched only against administrators' faces."
      },
      {
        title: "Asset management",
        text: "Asset groups, statuses and full history, with bulk status change, search, filters and CSV export."
      },
      {
        title: "HR system sync",
        text: "Employee records sync every 15 minutes. Leavers and excluded departments are deactivated automatically."
      },
      {
        title: "Email receipts and reminders",
        text: "Itemised issue and return receipts, plus overdue reminders that repeat until the asset is returned."
      },
      {
        title: "Recipient rules",
        text: "Email rules by department and asset group, plus a shared CC list, set from the admin panel."
      },
      {
        title: "Role-based access",
        text: "Super Admin and Admin roles, with per-page access by role or individual user."
      },
      {
        title: "Dashboard and ML insights",
        text: "Live counts, daily activity, unusual-activity flags and a rule-based maintenance-risk score."
      },
      {
        title: "Audit trail",
        text: "Sign-ins, scans, issues, returns, settings changes and exports are logged with the admin responsible."
      }
    ],
    technical: [
      {
        title: "Encrypted biometrics",
        text: "Face templates and photos are encrypted at rest with AES-256-GCM."
      },
      {
        title: "Replay protection",
        text: "Each face scan can be used only once and expires after 5 minutes."
      },
      {
        title: "Reliable email delivery",
        text: "A background outbox queue retries failures. Each email is claimed in one atomic step, so several server instances never send it twice."
      },
      {
        title: "Load-tested",
        text: "About 97 requests per second with 20 concurrent administrators and no errors."
      },
      {
        title: "Safe HR integration",
        text: "The HR database is strictly read-only, and a preview shows exactly who would change before a sync runs."
      },
      {
        title: "Responsive UI",
        text: "Tested down to 14-inch screens with display scaling, with a custom dropdown that always fits on screen."
      }
    ],
    architecture: [
      [
        {
          name: "IT Administrator",
          tech: "Face sign-in",
          text: "Signs in with a face scan, with no password, and runs the handover."
        }
      ],
      [
        {
          name: "React Frontend",
          tech: "React 19, Vite",
          text: "Handovers, assets, people, settings and the dashboard."
        }
      ],
      [
        {
          name: "FastAPI",
          tech: "Async backend",
          text: "Sessions, rate limiting and role-based access, enforced on the server."
        },
        {
          name: "HR System",
          tech: "SQL Server",
          text: "The source of employee records. The connection is strictly read-only."
        }
      ],
      [
        {
          name: "Face Verification",
          tech: "InsightFace",
          text: "Confirms the employee from a scan that is single-use and expires after 5 minutes."
        },
        {
          name: "Issue / Return",
          tech: "Handover logic",
          text: "Completes a handover only after the face scan is confirmed."
        },
        {
          name: "HR Sync",
          tech: "Every 15 minutes",
          text: "Updates employee records and deactivates leavers automatically."
        }
      ],
      [
        {
          name: "MongoDB",
          tech: "Assets, audit trail",
          text: "Assets, people, history and the audit trail, with face data encrypted at rest."
        }
      ],
      [
        {
          name: "ML Insights",
          tech: "scikit-learn",
          text: "Isolation Forest flags unusual activity. Maintenance risk is rule-based until there is enough repair history to train a Random Forest."
        },
        {
          name: "Email Outbox",
          tech: "Automatic retries",
          text: "A background queue that claims each email once, so nothing is sent twice."
        }
      ],
      [
        {
          name: "Dashboard",
          tech: "Live analytics",
          text: "Live counts, daily issue and return activity, and ML insights."
        },
        {
          name: "Receipts & Reminders",
          tech: "SMTP",
          text: "Itemised receipts, and overdue reminders that repeat until the asset is back."
        }
      ]
    ],
    stack: [
      {
        title: "Frontend",
        text: "React 19, Vite, Tailwind CSS 4, React Router, Framer Motion, Axios, Lucide icons"
      },
      {
        title: "Backend",
        text: "Python, FastAPI, Pydantic, Uvicorn"
      },
      {
        title: "Database",
        text: "MongoDB, PyMongo (async)"
      },
      {
        title: "Face recognition",
        text: "InsightFace, ArcFace, ONNX Runtime, OpenCV"
      },
      {
        title: "Machine learning",
        text: "scikit-learn, Isolation Forest, Random Forest"
      },
      {
        title: "Integrations",
        text: "SQL Server (ODBC, read-only), SMTP email"
      },
      {
        title: "Security",
        text: "AES-256-GCM, HTTPS (TLS 1.3), Rate limiting, Server-side sessions"
      },
      {
        title: "Quality",
        text: "pytest, ESLint"
      },
      {
        title: "Deployment",
        text: "Linux, systemd"
      }
    ]
  },
  assessment: {
    features: [
      {
        title: "MCQ assessments",
        text: "Multiple-choice assessments created by HR and delivered to candidates."
      },
      {
        title: "Technical assessments",
        text: "Longer-form technical questions for role-specific evaluation."
      },
      {
        title: "Unproctored mode",
        text: "Candidates complete the assessment without active monitoring."
      },
      {
        title: "Proctored mode",
        text: "Assessment runs with monitoring functionality enabled."
      },
      {
        title: "Monitoring model",
        text: "A trained model participates in the proctored assessment workflow."
      },
      {
        title: "AI answer validation",
        text: "A locally hosted DeepSeek 32B model validates submitted answers."
      },
      {
        title: "Role-based access",
        text: "Separate capabilities and views for HR and for candidates."
      },
      {
        title: "Result review",
        text: "Assessment outcomes surfaced back to the HR team."
      }
    ],
    architecture: [
      [
        {
          name: "HR",
          tech: "Actor",
          text: "The HR team authors assessments and reviews the results that come back."
        }
      ],
      [
        {
          name: "Create Assessment",
          tech: "Django REST",
          text: "Assessment definition, question set and mode are stored through the Django REST API."
        }
      ],
      [
        {
          name: "Candidate",
          tech: "Actor",
          text: "The candidate receives the assessment and completes it in the React client."
        }
      ],
      [
        {
          name: "MCQ / Technical",
          tech: "React client",
          text: "React delivers either a multiple-choice or a technical assessment depending on how HR configured it."
        }
      ],
      [
        {
          name: "Unproctored",
          tech: "No monitoring",
          text: "The candidate completes the assessment without active monitoring."
        },
        {
          name: "Proctored",
          tech: "Monitored",
          text: "The assessment runs with monitoring functionality enabled for the duration of the session."
        }
      ],
      [
        {
          name: "Monitoring Model",
          tech: "Trained model",
          text: "A trained monitoring model runs as part of the proctored assessment workflow."
        }
      ],
      [
        {
          name: "Answer Validation",
          tech: "Backend step",
          text: "Submitted answers are passed into the validation step before results are produced."
        }
      ],
      [
        {
          name: "DeepSeek 32B",
          tech: "Local model",
          text: "Hosted locally on a self-managed server, so assessment content is validated without leaving private infrastructure."
        }
      ],
      [
        {
          name: "Results",
          tech: "Back to HR",
          text: "Validated outcomes are stored and surfaced to the HR team for review."
        }
      ]
    ],
    stack: [
      {
        title: "Backend",
        text: "Python, Django, Django REST Framework"
      },
      {
        title: "Frontend",
        text: "React, JavaScript"
      },
      {
        title: "AI",
        text: "DeepSeek 32B (local), Trained monitoring model, AI answer validation"
      },
      {
        title: "Platform",
        text: "REST APIs, Authentication, Role-based access, Relational database"
      }
    ]
  },
  "court-cases": {
    features: [
      {
        title: "Multi-tenant workspaces",
        text: "Organisations manage their own workspaces, users and cases, with data kept separate between them."
      },
      {
        title: "Role-based case management",
        text: "Superadmin, Admin, Workspace Admin, Supervisor and Client each get different permissions and workflows."
      },
      {
        title: "Multi-court coverage",
        text: "Calcutta, Madras, Karnataka and Bombay High Courts, each matched to its own portal structure."
      },
      {
        title: "Automated portal navigation",
        text: "Selenium handles navigation, case search, form submission, result identification and extraction."
      },
      {
        title: "OCR CAPTCHA processing",
        text: "PaddleOCR, EasyOCR and OpenCV process CAPTCHA images inside the automation run."
      },
      {
        title: "Automated case monitoring",
        text: "Scheduled background jobs periodically re-check registered cases for updated information."
      },
      {
        title: "Cause-list PDF extraction",
        text: "Court-published cause lists parsed into structured data with pdfplumber."
      },
      {
        title: "Court-specific integrations",
        text: "Each court is its own integration, because portals differ in structure, search flow and identifiers."
      },
      {
        title: "Multiple case identifiers",
        text: "Cases can be registered by Case Number, Filing Number or CNR Number, per court requirements."
      },
      {
        title: "Case management dashboard",
        text: "Registration, listing, assignment, client and supervisor management, and status viewing."
      },
      {
        title: "Server-side access control",
        text: "Workspace and role permissions enforced in the backend, not just hidden in the UI."
      }
    ],
    technical: [
      {
        title: "Calcutta High Court",
        text: "Original Side, Appellate Side, Jalpaiguri Circuit Bench, Port Blair Circuit Bench"
      },
      {
        title: "Madras High Court",
        text: "Principal Seat Chennai, Madurai Bench"
      },
      {
        title: "Karnataka High Court",
        text: "Dedicated portal integration"
      },
      {
        title: "Bombay High Court",
        text: "Dedicated portal integration"
      },
      {
        title: "Role hierarchy",
        text: "Superadmin, Admin, Workspace Admin, Supervisor, Client"
      },
      {
        title: "Case identifiers",
        text: "Case Number, Filing Number, CNR Number"
      }
    ],
    technicalTitle: "Courts, roles and identifiers",
    architecture: [
      [
        {
          name: "React Frontend",
          tech: "Role dashboards",
          text: "Role-specific dashboards for cases, users, workspaces and assignments."
        }
      ],
      [
        {
          name: "Django REST API",
          tech: "DRF",
          text: "Authentication, case, user, workspace and court-specific endpoints."
        }
      ],
      [
        {
          name: "PostgreSQL",
          tech: "Persistence",
          text: "Models are separated by court to fit each portal's data structure and identifiers."
        },
        {
          name: "Case Logic",
          tech: "Domain rules",
          text: "Case registration, identifier handling and the rules for each court workflow."
        },
        {
          name: "Workspace & Users",
          tech: "RBAC",
          text: "Multi-tenant workspaces and the five-level role hierarchy, enforced server-side."
        }
      ],
      [
        {
          name: "Scheduled Jobs",
          tech: "Case monitoring",
          text: "Background jobs re-check registered cases periodically for updated information."
        }
      ],
      [
        {
          name: "Selenium Automation",
          tech: "Headless Chrome",
          text: "Drives a real browser: navigation, search, form submission and result navigation."
        }
      ],
      [
        {
          name: "Court Portal",
          tech: "Per-court integration",
          text: "Calcutta, Madras, Karnataka and Bombay, each with its own integration."
        },
        {
          name: "OCR",
          tech: "PaddleOCR, EasyOCR",
          text: "Processes CAPTCHA images so the search can proceed automatically."
        },
        {
          name: "Cause-List PDF",
          tech: "pdfplumber",
          text: "Extracts structured case information from court-published cause lists."
        }
      ],
      [
        {
          name: "Case Information",
          tech: "Structured",
          text: "Extracted and validated case details, stored against the registered case."
        }
      ],
      [
        {
          name: "React Dashboard",
          tech: "Role-scoped",
          text: "Users see only the cases and workspaces their role allows."
        }
      ]
    ],
    stack: [
      {
        title: "Frontend",
        text: "React, JavaScript, Tailwind CSS, Zustand, Axios, React Hook Form, Zod"
      },
      {
        title: "Backend",
        text: "Python, Django, Django REST Framework"
      },
      {
        title: "Database",
        text: "PostgreSQL"
      },
      {
        title: "Automation",
        text: "Selenium, Headless Chrome, ChromeDriver"
      },
      {
        title: "OCR / Imaging",
        text: "PaddleOCR, EasyOCR, OpenCV"
      },
      {
        title: "Documents",
        text: "pdfplumber, PyMuPDF"
      },
      {
        title: "Background jobs",
        text: "Scheduled case monitoring"
      },
      {
        title: "Deployment",
        text: "Linux / Ubuntu, Nginx, Git, GitHub"
      }
    ]
  },
  "pdf-tools": {
    features: [
      {
        title: "Organize",
        text: "Merge PDF, Split PDF, Remove Pages, Extract Pages, Organize Pages, Duplex Scan Merge"
      },
      {
        title: "Edit",
        text: "Rotate PDF, Page Numbers, Watermark, Crop PDF, Sign PDF, Edit PDF, PDF Forms"
      },
      {
        title: "Security",
        text: "Unlock PDF, Protect PDF, Redact PDF, Compare PDF"
      },
      {
        title: "Optimize",
        text: "Compress PDF, Repair PDF, OCR PDF"
      },
      {
        title: "Convert to PDF",
        text: "JPG to PDF, Scan to PDF, Word to PDF, PowerPoint to PDF, Excel to PDF, HTML to PDF"
      },
      {
        title: "Convert from PDF",
        text: "PDF to JPG, PDF to Word, PDF to PowerPoint, PDF to Excel, PDF to PDF/A"
      }
    ],
    technical: [
      {
        title: "PyMuPDF",
        text: "Page rendering, rotation, redaction, image insertion, PDF editing and document manipulation."
      },
      {
        title: "pypdf",
        text: "Merge, split, organise, page removal and page-level operations."
      },
      {
        title: "pikepdf",
        text: "Lower-level PDF repair and rewriting for malformed files."
      },
      {
        title: "pdfplumber",
        text: "Structured text extraction from pages."
      },
      {
        title: "pdfminer.six",
        text: "Text-extraction fallback when other parsers fail."
      },
      {
        title: "pdf2docx",
        text: "PDF to Word conversion."
      },
      {
        title: "img2pdf",
        text: "Image to PDF without re-encoding the source."
      },
      {
        title: "WeasyPrint",
        text: "HTML and rich text to PDF rendering."
      },
      {
        title: "OCRmyPDF",
        text: "Adds a searchable text layer to scanned PDFs."
      },
      {
        title: "Tesseract",
        text: "The OCR engine behind the searchable-PDF pipeline."
      },
      {
        title: "OpenCV",
        text: "Image preprocessing before OCR, including deskew and cleanup."
      },
      {
        title: "Pillow",
        text: "Image handling, thumbnails and format conversion."
      },
      {
        title: "NumPy",
        text: "Array operations underpinning image processing."
      },
      {
        title: "pi_heif",
        text: "HEIF/HEIC support so phone photos convert cleanly."
      }
    ],
    technicalTitle: "Processing engines",
    architecture: [
      [
        {
          name: "Flutter App",
          tech: "Mobile",
          text: "File picking, job progress and results on the device."
        },
        {
          name: "Web Client",
          tech: "Browser",
          text: "Browser client covering the same toolset as the mobile app."
        }
      ],
      [
        {
          name: "FastAPI",
          tech: "Uvicorn, Pydantic",
          text: "Async API layer handling uploads, validation and long-running document jobs."
        }
      ],
      [
        {
          name: "Document Processing Layer",
          tech: "Operation routing",
          text: "Decides which engine handles each operation, then composes the result."
        }
      ],
      [
        {
          name: "Specialised engines",
          tech: "PDF, OCR and imaging",
          text: "Each engine does the work it is best at. They are listed above."
        }
      ]
    ],
    stack: [
      {
        title: "API",
        text: "FastAPI, Uvicorn, Pydantic"
      },
      {
        title: "PDF",
        text: "PyMuPDF, pypdf, pikepdf, pdfplumber, pdfminer.six, pdf2docx, img2pdf"
      },
      {
        title: "Office",
        text: "python-docx, python-pptx, openpyxl, xlsxwriter, mammoth"
      },
      {
        title: "HTML to PDF",
        text: "WeasyPrint"
      },
      {
        title: "OCR / Imaging",
        text: "OCRmyPDF, Tesseract, OpenCV, Pillow, NumPy, pi_heif"
      },
      {
        title: "Clients",
        text: "Flutter, Dart, Web client"
      }
    ]
  }
}

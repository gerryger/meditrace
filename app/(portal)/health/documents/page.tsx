import { Download, FileImage, FileText, Upload } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/format";

type DocumentKind = "pdf" | "image";

interface DocumentItem {
  id: string;
  name: string;
  type: string;
  kind: DocumentKind;
  uploadedAt: string;
  size: string;
}

const documents: DocumentItem[] = [
  {
    id: "doc-001",
    name: "Lab Report — A1c Panel.pdf",
    type: "Lab Report",
    kind: "pdf",
    uploadedAt: "2026-06-10",
    size: "248 KB",
  },
  {
    id: "doc-002",
    name: "Chest X-Ray Summary.pdf",
    type: "Imaging",
    kind: "pdf",
    uploadedAt: "2026-05-28",
    size: "1.2 MB",
  },
  {
    id: "doc-003",
    name: "Insurance Card.jpg",
    type: "Insurance",
    kind: "image",
    uploadedAt: "2026-04-02",
    size: "512 KB",
  },
  {
    id: "doc-004",
    name: "Referral Letter.pdf",
    type: "Referral",
    kind: "pdf",
    uploadedAt: "2026-03-15",
    size: "96 KB",
  },
  {
    id: "doc-005",
    name: "Discharge Summary.pdf",
    type: "Clinical Note",
    kind: "pdf",
    uploadedAt: "2026-02-12",
    size: "184 KB",
  },
];

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Documents"
        description="Reports, letters, and records you've uploaded or received."
        icon={FileText}
      >
        <Button>
          <Upload className="size-4" />
          Upload
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="divide-y divide-border p-0">
          {documents.map((doc) => {
            const Icon = doc.kind === "image" ? FileImage : FileText;
            return (
              <div
                key={doc.id}
                className="flex items-center gap-3 p-4 sm:gap-4 sm:px-6"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground">{doc.name}</p>
                  <p className="text-sm text-muted-foreground tabular-nums">
                    {formatDate(doc.uploadedAt)} · {doc.size}
                  </p>
                </div>
                <StatusBadge tone="neutral" className="hidden sm:inline-flex">
                  {doc.type}
                </StatusBadge>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Download ${doc.name}`}
                >
                  <Download className="size-4" />
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}

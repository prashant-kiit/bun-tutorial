import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { ReportItem } from "@/data/mockData";

interface ReportSidebarProps {
  reports: ReportItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onToggle: (id: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onAddClick: () => void;
}

const ReportSidebar = ({
  reports,
  searchQuery,
  onSearchChange,
  onToggle,
  currentPage,
  totalPages,
  onPageChange,
  onAddClick,
}: ReportSidebarProps) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="bg-card rounded-xl p-5 shadow-sm h-full flex flex-col">
      <h3 className="text-sm font-semibold mb-4">Select Report Dashboard</h3>

      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>
        <Button size="sm" onClick={onAddClick} className="bg-primary text-primary-foreground hover:bg-primary/90 px-5">
          ADD
        </Button>
      </div>

      <div className="flex-1 space-y-1">
        {reports.map((report) => (
          <label
            key={report.id}
            className="flex items-center justify-between py-2.5 px-1 border-b border-border cursor-pointer hover:bg-muted/50 rounded transition-colors"
          >
            <span className="text-sm">{report.name}</span>
            <Checkbox
              checked={report.checked}
              onCheckedChange={() => onToggle(report.id)}
            />
          </label>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center gap-1 mt-4 pt-2">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm text-muted-foreground hover:bg-muted disabled:opacity-40"
        >
          ‹
        </button>
        {pages.slice(0, 5).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
              page === currentPage
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm text-muted-foreground hover:bg-muted disabled:opacity-40"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default ReportSidebar;

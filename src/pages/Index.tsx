import { useState } from "react";
import { Monitor } from "lucide-react";
import { useDashboard } from "@/hooks/useDashboard";
import Navbar from "@/components/dashboard/Navbar";
import StatsRow from "@/components/dashboard/StatsRow";
import ReportSidebar from "@/components/dashboard/ReportSidebar";
import SummaryCards from "@/components/dashboard/SummaryCards";
import AlertsBarChart from "@/components/dashboard/AlertsBarChart";
import AlertsPieChart from "@/components/dashboard/AlertsPieChart";
import AddReportModal from "@/components/dashboard/AddReportModal";

const Index = () => {
  const {
    statsCards,
    summaryCards,
    unitAlerts,
    alertDistribution,
    reports,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    totalPages,
    toggleReport,
    handleCreateReport,
  } = useDashboard();

  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="p-4 md:p-6 lg:p-8 max-w-[1400px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Monitor className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">Take-Home</h1>
        </div>

        {/* Stats Row */}
        <StatsRow stats={statsCards} />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          {/* Left Sidebar */}
          <ReportSidebar
            reports={reports}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onToggle={toggleReport}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            onAddClick={() => setModalOpen(true)}
          />

          {/* Right Content */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-6 shadow-sm">
            <SummaryCards cards={summaryCards} />

            <div className="grid grid-cols-1 md:grid-cols-[1fr_340px] gap-6">
              <AlertsBarChart data={unitAlerts} />
              <AlertsPieChart data={alertDistribution} />
            </div>
          </div>
        </div>
      </main>

      <AddReportModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSubmit={handleCreateReport}
      />
    </div>
  );
};

export default Index;

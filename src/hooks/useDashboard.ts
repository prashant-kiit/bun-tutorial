import { useState, useMemo } from "react";
import {
  statsCards,
  summaryCards,
  reportItems,
  unitAlerts,
  alertDistribution,
  type ReportItem,
} from "@/data/mockData";

// Placeholder for future API integration
async function fetchDashboardData() {
  // Replace with actual API call
  return { statsCards, summaryCards, reportItems, unitAlerts, alertDistribution };
}

async function createReport(_title: string, _subtitle: string) {
  // Replace with actual API call
  return { success: true };
}

export function useDashboard() {
  const [reports, setReports] = useState<ReportItem[]>(reportItems);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredReports = useMemo(
    () =>
      reports.filter((r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [reports, searchQuery]
  );

  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleReport = (id: string) => {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, checked: !r.checked } : r))
    );
  };

  const handleCreateReport = async (title: string, subtitle: string) => {
    await createReport(title, subtitle);
    // Refresh data after creation
  };

  return {
    statsCards,
    summaryCards,
    unitAlerts,
    alertDistribution,
    reports: paginatedReports,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    totalPages,
    toggleReport,
    handleCreateReport,
  };
}

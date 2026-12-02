import { useRef, useState } from "react";
import { Select } from "../../ui/form/Select";
// import { useCaptureChart } from "../../hooks/useCaptureChart";
import { handleCaptureChartUtils } from "../../utils/handleCaptureChartUtils";
import { BtnGenerateReport } from "../../components/buttons/BtnGenerateReport";
import { FeedbackStatisticTable } from "../../components/Tables/FeedbackStatisticTable";
import { useQueryGetOfficeListHook } from "../../hooks/hr_office_admin/useQueryGetOfficeListHook";
import { useQueryGetReportStatisticsByDateHook } from "../../hooks/office_admin/useQueryGetReportStatisticsByDateHook";

const ReportStatistics = () => {
    const [dateTo, setDateTo] = useState<string>("");
    const [dateFrom, setDateFrom] = useState<string>("");
    const [officeCode, setOfficeCode] = useState<string>("");
    const chartRefs = useRef<(HTMLDivElement | null)[]>([]);
    // const { handleCapture, isCapturing } = useCaptureChart();

    const { data: offices, isPending: officeLoading } = useQueryGetOfficeListHook();
    const { data: stats, isLoading, error } = useQueryGetReportStatisticsByDateHook(officeCode, dateFrom, dateTo);

    const selectedOfficeName = offices?.find((office) => office.code === officeCode)?.name;

    return (
        <>
            {/* Mobile Header */}
            <div className="w-full">
                <div className="mb-4 border-b border-gray-300 py-3">
                    <h1 className="min-w-0 text-2xl font-bold text-[#003566] lg:text-3xl">
                        Report Statistics
                    </h1>

                    <p className="mt-1 max-w-2xl text-sm leading-relaxed tracking-wide text-[#000814] sm:text-base md:text-md">
                        View queue statistics and feedback reports by office
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="mb-4 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:gap-4">
                {/* Municipality Office */}
                <div className="w-full sm:w-96 sm:max-w-full">
                    <label
                        htmlFor="office"
                        className="mb-2 block text-base font-semibold text-[#003566] sm:text-lg lg:text-xl"
                    >
                        Municipality Office
                    </label>

                    <Select
                        id="office"
                        variant="admin"
                        value={officeCode}
                        onChange={(e) => setOfficeCode(e.target.value)}
                    >
                        <option value="">
                            {officeLoading
                                ? "Loading offices..."
                                : "Select an office"}
                        </option>

                        {offices?.map((office) => (
                            <option key={office.code} value={office.code}>
                                {office.name}
                            </option>
                        ))}
                    </Select>
                </div>

                {/* Start Date */}
                <div className="w-full sm:w-96 sm:max-w-full">
                    <label
                        htmlFor="dateFrom"
                        className="mb-2 block text-base font-semibold text-[#003566] sm:text-lg lg:text-xl"
                    >
                        Start Date
                    </label>

                    <input
                        id="dateFrom"
                        type="date"
                        value={dateFrom}
                        onChange={(e) => setDateFrom(e.target.value)}
                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-4 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                {/* End Date */}
                <div className="w-full sm:w-96 sm:max-w-full">
                    <label
                        htmlFor="dateTo"
                        className="mb-2 block text-base font-semibold text-[#003566] sm:text-lg lg:text-xl"
                    >
                        End Date
                    </label>

                    <input
                        id="dateTo"
                        type="date"
                        value={dateTo}
                        onChange={(e) => setDateTo(e.target.value)}
                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-4 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                {stats && stats.totalFeedbacks > 0 && (
                    <div className="w-full sm:w-auto">
                        <BtnGenerateReport
                            // isCapturing={isCapturing}
                            handleCapture={handleCaptureChartUtils}
                            chartRefs={chartRefs}
                            feedback={stats.feedbacks}
                            selectedOfficeName={stats.office?.name ?? ""}
                            selectedDateFrom={stats.dateFrom}
                            selectedDateTo={stats.dateTo}
                            serviceTransactions={stats.serviceTransactions}
                            services={stats.services}
                        />
                    </div>
                )}
            </div>

            {/* Feedback Statistics Table */}
            <div className="w-full min-w-0">
                <FeedbackStatisticTable
                    isLoading={isLoading}
                    error={error}
                    stats={stats}
                    chartRefs={chartRefs}
                    selectedOfficeName={selectedOfficeName}
                    selectedDateFrom={dateFrom}
                    selectedDateTo={dateTo}
                />
            </div>
        </>
    );
};
export default ReportStatistics;
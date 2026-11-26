export var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "admin";
    UserRole["DEVOPS_ENGINEER"] = "devops_engineer";
    UserRole["SECURITY_ANALYST"] = "security_analyst";
    UserRole["VIEWER"] = "viewer";
})(UserRole || (UserRole = {}));
export var ClusterStatus;
(function (ClusterStatus) {
    ClusterStatus["HEALTHY"] = "healthy";
    ClusterStatus["UNHEALTHY"] = "unhealthy";
    ClusterStatus["CONNECTING"] = "connecting";
    ClusterStatus["DISCONNECTED"] = "disconnected";
})(ClusterStatus || (ClusterStatus = {}));
export var PodPhase;
(function (PodPhase) {
    PodPhase["PENDING"] = "Pending";
    PodPhase["RUNNING"] = "Running";
    PodPhase["SUCCEEDED"] = "Succeeded";
    PodPhase["FAILED"] = "Failed";
    PodPhase["UNKNOWN"] = "Unknown";
})(PodPhase || (PodPhase = {}));
export var VulnerabilitySeverity;
(function (VulnerabilitySeverity) {
    VulnerabilitySeverity["CRITICAL"] = "critical";
    VulnerabilitySeverity["HIGH"] = "high";
    VulnerabilitySeverity["MEDIUM"] = "medium";
    VulnerabilitySeverity["LOW"] = "low";
    VulnerabilitySeverity["INFO"] = "info";
})(VulnerabilitySeverity || (VulnerabilitySeverity = {}));
export var ScanType;
(function (ScanType) {
    ScanType["IMAGE"] = "image";
    ScanType["KUBERNETES"] = "kubernetes";
    ScanType["RUNTIME"] = "runtime";
})(ScanType || (ScanType = {}));
export var ScanStatus;
(function (ScanStatus) {
    ScanStatus["PENDING"] = "pending";
    ScanStatus["RUNNING"] = "running";
    ScanStatus["COMPLETED"] = "completed";
    ScanStatus["FAILED"] = "failed";
})(ScanStatus || (ScanStatus = {}));
export var AlertSeverity;
(function (AlertSeverity) {
    AlertSeverity["CRITICAL"] = "critical";
    AlertSeverity["HIGH"] = "high";
    AlertSeverity["MEDIUM"] = "medium";
    AlertSeverity["LOW"] = "low";
})(AlertSeverity || (AlertSeverity = {}));
export var AlertStatus;
(function (AlertStatus) {
    AlertStatus["ACTIVE"] = "active";
    AlertStatus["ACKNOWLEDGED"] = "acknowledged";
    AlertStatus["RESOLVED"] = "resolved";
})(AlertStatus || (AlertStatus = {}));
export var AnalysisType;
(function (AnalysisType) {
    AnalysisType["LOG_ANALYSIS"] = "log_analysis";
    AnalysisType["VULNERABILITY_ANALYSIS"] = "vulnerability_analysis";
    AnalysisType["REMEDIATION_SUGGESTION"] = "remediation_suggestion";
    AnalysisType["THREAT_EXPLANATION"] = "threat_explanation";
    AnalysisType["YAML_GENERATION"] = "yaml_generation";
})(AnalysisType || (AnalysisType = {}));
export var PipelineStatus;
(function (PipelineStatus) {
    PipelineStatus["PENDING"] = "pending";
    PipelineStatus["RUNNING"] = "running";
    PipelineStatus["SUCCESS"] = "success";
    PipelineStatus["FAILED"] = "failed";
    PipelineStatus["CANCELLED"] = "cancelled";
})(PipelineStatus || (PipelineStatus = {}));
export var ComplianceType;
(function (ComplianceType) {
    ComplianceType["CIS_BENCHMARK"] = "cis_benchmark";
    ComplianceType["OWASP"] = "owasp";
    ComplianceType["NIST"] = "nist";
    ComplianceType["CUSTOM"] = "custom";
})(ComplianceType || (ComplianceType = {}));
export var ComplianceStatus;
(function (ComplianceStatus) {
    ComplianceStatus["COMPLIANT"] = "compliant";
    ComplianceStatus["NON_COMPLIANT"] = "non_compliant";
    ComplianceStatus["PARTIALLY_COMPLIANT"] = "partially_compliant";
})(ComplianceStatus || (ComplianceStatus = {}));
export var WidgetType;
(function (WidgetType) {
    WidgetType["METRIC_CHART"] = "metric_chart";
    WidgetType["VULNERABILITY_SUMMARY"] = "vulnerability_summary";
    WidgetType["CLUSTER_STATUS"] = "cluster_status";
    WidgetType["ALERT_FEED"] = "alert_feed";
    WidgetType["LOG_VIEWER"] = "log_viewer";
    WidgetType["RESOURCE_USAGE"] = "resource_usage";
})(WidgetType || (WidgetType = {}));
export var WidgetSize;
(function (WidgetSize) {
    WidgetSize["SMALL"] = "small";
    WidgetSize["MEDIUM"] = "medium";
    WidgetSize["LARGE"] = "large";
    WidgetSize["WIDE"] = "wide";
})(WidgetSize || (WidgetSize = {}));

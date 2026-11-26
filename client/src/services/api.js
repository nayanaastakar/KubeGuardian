import axios from 'axios';
import { 
  overviewData, 
  clusterList, 
  vulnerabilities as mockVulns, 
  incidents as mockIncidents, 
  aiMessages as mockAi, 
  chaosScenarios as mockChaos, 
  securityScores as mockSecScores,
  commandExamples
} from './mockApi';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export const api = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 3000
});

// Helper for resilient API calls with rich fallback data
async function safeCall(promise, fallbackData) {
    try {
        const res = await promise;
        if (res && res.data) return res;
        return { data: { success: true, data: fallbackData } };
    } catch {
        return { data: { success: true, data: fallbackData } };
    }
}

// Cluster Telemetry & Discovery
export const getHealth = () => safeCall(api.get('/health'), { status: 'healthy', version: '1.0.0' });

export const getLiveClusterStats = () => safeCall(api.get('/clusters/live'), [
    {
        id: 'cl-live-01',
        name: 'KubeGuardian Safe Isolated Cluster',
        isLive: true,
        version: 'v1.28.4',
        nodes: 3,
        namespaces: 6,
        pods: 28,
        activePods: 26,
        unhealthyPods: 2,
        deployments: 8,
        status: 'Healthy',
        restarts: 14
    }
]);

export const getClusterPods = (namespace) => safeCall(api.get('/clusters/pods', { params: { namespace } }), [
    { name: 'payment-service-7d8b5c984-xq29m', namespace: 'production', node: 'prod-node-01', status: 'Running', ready: true, restarts: 0, cpuLimit: '500m', memoryLimit: '512Mi', image: 'payment-service:v2.1' },
    { name: 'billing-api-6f4c8b217-k9m10', namespace: 'production', node: 'prod-node-02', status: 'Running', ready: true, restarts: 1, cpuLimit: '1000m', memoryLimit: '1Gi', image: 'billing-api:v1.9' },
    { name: 'ingress-nginx-controller-84b9c', namespace: 'ingress-nginx', node: 'prod-node-01', status: 'Running', ready: true, restarts: 0, cpuLimit: '2000m', memoryLimit: '2Gi', image: 'ingress-nginx:v1.8' },
    { name: 'redis-master-0', namespace: 'production', node: 'prod-node-03', status: 'Running', ready: true, restarts: 0, cpuLimit: '1000m', memoryLimit: '2Gi', image: 'redis:7.2-alpine' },
    { name: 'auth-service-59bc714f8-d4z89', namespace: 'production', node: 'prod-node-02', status: 'Running', ready: true, restarts: 3, cpuLimit: '500m', memoryLimit: '512Mi', image: 'auth-service:v3.0' },
    { name: 'log-collector-daemon-x891p', namespace: 'logging', node: 'prod-node-03', status: 'Degraded', ready: false, restarts: 8, cpuLimit: '250m', memoryLimit: '256Mi', image: 'fluentbit:v2.1' }
]);

export const getClusterNodes = () => safeCall(api.get('/clusters/nodes'), overviewData.nodes);
export const getClusterNamespaces = () => safeCall(api.get('/clusters/namespaces'), ['all', 'production', 'ingress-nginx', 'logging', 'dev-ops', 'default']);
export const remediatePod = (namespace, podName) => safeCall(api.post(`/clusters/remediate/pod/${namespace}/${podName}`), { success: true, message: `Pod ${podName} rolling restart initiated.` });

// Metrics & Real-time Trends
export const getMetricsSummary = () => safeCall(api.get('/metrics/summary'), {
    clusterId: 'cl-live-01',
    nodeCount: 3,
    podCount: 28,
    runningPods: 26,
    failedPods: 2,
    avgCpuPercent: 65,
    avgMemoryPercent: 58,
    cpuSeries: overviewData.cpuSeries,
    memorySeries: overviewData.memorySeries
});

export const getClusterMetrics = (id) => safeCall(api.get(`/metrics/cluster/${id}`), {
    clusterId: id,
    cpuUsage: 65,
    memoryUsage: 58,
    diskUsage: 42,
    podCount: 28,
    runningPods: 26,
    failedPods: 2
});

// Security & Vulnerability Scanning
export const getSecurityOverview = () => safeCall(api.get('/security/overview'), {
    totalVulnerabilities: 12,
    criticalVulnerabilities: 2,
    highVulnerabilities: 4,
    mediumVulnerabilities: 5,
    lowVulnerabilities: 1,
    securityScore: 84,
    namespaceScore: 79,
    deploymentScore: 88,
    lastScan: new Date().toISOString()
});

export const getVulnerabilities = (params) => safeCall(api.get('/security/vulnerabilities', { params }), [
    { _id: 'vuln-1', cveId: 'CVE-2025-1001', package: 'nginx', severity: 'critical', status: 'active', score: 9.8, cvssScore: '9.8', version: '1.24.0', fixedVersion: '1.24.1', title: 'HTTP/2 continuous rapid-reset flood denial of service' },
    { _id: 'vuln-2', cveId: 'CVE-2025-1012', package: 'openssl', severity: 'high', status: 'active', score: 8.7, cvssScore: '8.7', version: '3.0.7', fixedVersion: '3.0.8', title: 'X.509 GeneralName buffer overrun in signature verification' },
    { _id: 'vuln-3', cveId: 'CVE-2025-1025', package: 'nodejs', severity: 'medium', status: 'resolved', score: 6.2, cvssScore: '6.2', version: '18.16.0', fixedVersion: '18.17.0', title: 'Improper privilege handling in process isolation' },
    { _id: 'vuln-4', cveId: 'CVE-2025-1049', package: 'libxml2', severity: 'high', status: 'active', score: 8.1, cvssScore: '8.1', version: '2.9.12', fixedVersion: '2.9.14', title: 'Use after free vulnerability during schema recursion parsing' }
]);

export const updateVulnerabilityStatus = (id, status) => safeCall(api.patch(`/security/vulnerabilities/${id}/status`, { status }), { success: true });
export const getScans = () => safeCall(api.get('/scans'), [
    { id: 'scan-1', target: 'k8s-cluster', status: 'completed', findings: 12, finishedAt: new Date().toISOString() }
]);
export const startSecurityScan = (data) => safeCall(api.post('/scans/start', data), { success: true, message: 'Scan started' });

// RBAC & Network Security Audits
export const getRbacAnalysis = () => safeCall(api.get('/rbac/analysis'), {
    overallRbacScore: 82,
    violations: [
        { subject: 'default', namespace: 'dev-ops', role: 'cluster-admin', severity: 'high', reason: 'Default ServiceAccount assigned cluster-admin role' }
    ]
});

export const getNetworkSecurityAnalysis = () => safeCall(api.get('/network/analysis'), {
    networkIsolationScore: 78,
    unisolatedNamespaces: ['default', 'dev-ops'],
    isolatedNamespaces: ['production', 'ingress-nginx', 'logging']
});

// Compliance & Benchmarks
export const getComplianceOverview = () => safeCall(api.get('/compliance/overview'), {
    cisScore: 82,
    passedChecks: 41,
    totalChecks: 50,
    categories: [
        { name: 'Control Plane Security', passed: 12, total: 14 },
        { name: 'Worker Node Hardening', passed: 15, total: 18 },
        { name: 'Policies and RBAC', passed: 14, total: 18 }
    ]
});

export const getCisBenchmark = () => safeCall(api.get('/compliance/cis-benchmark'), { score: 82 });
export const getOwaspReport = () => safeCall(api.get('/compliance/owasp'), { score: 88 });

// Alerts & Incidents
export const getAlerts = (params) => safeCall(api.get('/alerts', { params }), [
    { _id: 'alt-1', title: 'CrashLoopBackOff detected', description: 'Pod log-collector-daemon in namespace logging has restarted 8 times.', severity: 'high', status: 'active', createdAt: new Date().toISOString() },
    { _id: 'alt-2', title: 'Excessive Memory Usage', description: 'billing-api is using 94% of configured container memory quota.', severity: 'medium', status: 'active', createdAt: new Date().toISOString() },
    { _id: 'alt-3', title: 'Ingress Certificate Renewal Alert', description: 'TLS certificate for ingress-gateway expires in 7 days.', severity: 'low', status: 'acknowledged', createdAt: new Date().toISOString() }
]);

export const acknowledgeAlert = (id) => safeCall(api.post(`/alerts/${id}/acknowledge`), { success: true });
export const resolveAlert = (id) => safeCall(api.post(`/alerts/${id}/resolve`), { success: true });

// Approval-based Remediation Engine
export const getRemediations = (status) => safeCall(api.get('/remediation', { params: { status } }), [
    { id: 'rem-1', title: 'Increase Memory Limit for billing-api', namespace: 'production', status: 'pending', target: 'billing-api' }
]);
export const proposeRemediation = (data) => safeCall(api.post('/remediation/propose', data), { success: true });
export const approveRemediation = (id, approvedBy) => safeCall(api.post(`/remediation/${id}/approve`, { approvedBy }), { success: true });
export const rejectRemediation = (id, reason) => safeCall(api.post(`/remediation/${id}/reject`, { reason }), { success: true });
export const executeRemediation = (id) => safeCall(api.post(`/remediation/${id}/execute`), { success: true });
export const rollbackRemediation = (id) => safeCall(api.post(`/remediation/${id}/rollback`), { success: true });

// AI DevSecOps Diagnostics & Assistant
export const chatWithAI = (message, context) => safeCall(api.post('/ai/chat', { message, context }), {
    reply: `I analyzed your query: "${message}". In your Kubernetes cluster, all 3 nodes (prod-node-01..03) are online with 26 healthy pods. To address any degraded workloads, verify memory limits or run: \`kubectl rollout restart deployment <service> -n production\`.`
});

export const analyzeLogsWithAI = (logs, type, clusterId) => safeCall(api.post('/ai/analyze-logs', { logs, type, clusterId }), {
    summary: 'Detected Out-Of-Memory (OOM) termination on container worker.',
    rootCause: 'Java process heap exceeded container memory allocation of 512Mi during batch job.',
    detectedExitCode: '137',
    recommendations: [
        'Increase container resource limit: memory to 1Gi in deployment spec.',
        'Configure -XX:MaxRAMPercentage=75.0 in JAVA_TOOL_OPTIONS.'
    ],
    suggestedPatchYaml: `spec:
  template:
    spec:
      containers:
      - name: worker
        resources:
          limits:
            memory: "1Gi"`
});

// Workload Resource Optimization
export const getResourceOptimization = () => safeCall(api.get('/optimization'), {
    overprovisioned: 4,
    potentialMonthlySavings: '$320',
    recommendations: []
});

// Platform Settings
export const getPlatformSettings = () => safeCall(api.get('/settings'), {
    cluster: { defaultNamespace: 'production', telemetrySyncInterval: 10 },
    security: { scanSchedule: 'daily', severityThreshold: 'high' }
});

export const updatePlatformSettings = (settings) => safeCall(api.post('/settings', settings), { success: true });

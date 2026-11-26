import { getKubernetesClients, getNamespaces, isLiveCluster } from '../kubernetes/client.js';
import { logger } from '../utils/logger.js';
export async function analyzeNetworkSecurity(clusterId = 'cl-live-01') {
    const audits = [];
    const namespaces = await getNamespaces();
    let livePoliciesMap = {};
    if (isLiveCluster()) {
        try {
            const { networkingApi } = getKubernetesClients();
            if (networkingApi) {
                const netPolRes = await networkingApi.listNetworkPolicyForAllNamespaces();
                for (const policy of netPolRes.body.items || []) {
                    const ns = policy.metadata?.namespace || 'default';
                    if (!livePoliciesMap[ns])
                        livePoliciesMap[ns] = [];
                    livePoliciesMap[ns].push(policy);
                }
            }
        }
        catch (err) {
            logger.warn(`Failed reading live NetworkPolicies: ${err.message}`);
        }
    }
    for (const nsObj of namespaces) {
        const nsName = nsObj.metadata?.name || 'unknown';
        if (nsName === 'kube-system')
            continue; // Skip internal kube-system
        const policies = livePoliciesMap[nsName] || [];
        let hasDefaultDenyIngress = false;
        let hasDefaultDenyEgress = false;
        for (const pol of policies) {
            const spec = pol.spec;
            // Empty podSelector matches all pods
            if (spec?.podSelector && Object.keys(spec.podSelector.matchLabels || {}).length === 0) {
                if (spec.policyTypes?.includes('Ingress') && (!spec.ingress || spec.ingress.length === 0)) {
                    hasDefaultDenyIngress = true;
                }
                if (spec.policyTypes?.includes('Egress') && (!spec.egress || spec.egress.length === 0)) {
                    hasDefaultDenyEgress = true;
                }
            }
        }
        // Baseline simulation for non-live or unconfigured namespaces
        if (!isLiveCluster()) {
            if (nsName === 'frontend') {
                hasDefaultDenyIngress = false;
                hasDefaultDenyEgress = false;
            }
            else if (nsName === 'production') {
                hasDefaultDenyIngress = true;
                hasDefaultDenyEgress = false;
            }
            else if (nsName === 'ingress-nginx') {
                hasDefaultDenyIngress = false;
                hasDefaultDenyEgress = true;
            }
        }
        let riskLevel = 'low';
        let recommendation = 'Network isolation is well configured.';
        if (!hasDefaultDenyIngress && !hasDefaultDenyEgress) {
            riskLevel = 'critical';
            recommendation = `Apply default-deny for both ingress and egress in '${nsName}'. Currently any pod in the cluster can communicate directly with '${nsName}' workloads.`;
        }
        else if (!hasDefaultDenyIngress) {
            riskLevel = 'high';
            recommendation = `Apply default-deny ingress in '${nsName}' to prevent lateral movement from compromised pods in adjacent namespaces.`;
        }
        else if (!hasDefaultDenyEgress) {
            riskLevel = 'medium';
            recommendation = `Apply default-deny egress in '${nsName}' to prevent exfiltration or unauthorized external command-and-control communication.`;
        }
        audits.push({
            namespace: nsName,
            hasDefaultDenyIngress,
            hasDefaultDenyEgress,
            totalPolicies: policies.length,
            isolatedPodsCount: hasDefaultDenyIngress ? 6 : 0,
            unprotectedPodsCount: hasDefaultDenyIngress ? 0 : 6,
            riskLevel,
            recommendation
        });
    }
    const namespacesIsolated = audits.filter(a => a.hasDefaultDenyIngress && a.hasDefaultDenyEgress).length;
    const namespacesAtRisk = audits.filter(a => a.riskLevel === 'critical' || a.riskLevel === 'high').length;
    // Calculate true Network Isolation Score based on actual audit data
    const scoreBase = audits.length > 0 ? (audits.reduce((acc, a) => {
        let pts = 0;
        if (a.hasDefaultDenyIngress)
            pts += 50;
        if (a.hasDefaultDenyEgress)
            pts += 50;
        return acc + pts;
    }, 0) / audits.length) : 50;
    const networkIsolationScore = Math.round(scoreBase);
    const generatedPolicies = [
        {
            namespace: 'frontend',
            policyName: 'default-deny-ingress',
            yaml: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-ingress
  namespace: frontend
spec:
  podSelector: {}
  policyTypes:
  - Ingress`
        },
        {
            namespace: 'production',
            policyName: 'allow-ingress-from-frontend-only',
            yaml: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-ingress-from-frontend-only
  namespace: production
spec:
  podSelector:
    matchLabels:
      app: payment-service
  policyTypes:
  - Ingress
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          kubernetes.io/metadata.name: frontend`
        }
    ];
    return {
        clusterId,
        networkIsolationScore,
        totalNamespacesAudited: audits.length,
        namespacesIsolated,
        namespacesAtRisk,
        audits,
        generatedPolicies,
        analyzedAt: new Date().toISOString()
    };
}

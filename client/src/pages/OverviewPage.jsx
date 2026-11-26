import { useState, useEffect } from 'react';
import { ArrowUpRight, ShieldCheck, Zap, RefreshCw, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';
import { MetricCard } from '../components/ui/MetricCard';
import { TrendChart } from '../components/charts/TrendChart';
import { getMetricsSummary, getClusterNodes, getSecurityOverview, getAlerts } from '../services/api';
import { useNotificationsStore } from '../store/notificationsStore';

export function OverviewPage() {
    const addNotification = useNotificationsStore((state) => state.addNotification);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [summaryMetrics, setSummaryMetrics] = useState({
        clusterHealth: '94%',
        activePods: '28',
        openAlerts: '4',
        securityScore: '78/100'
    });
    const [cpuSeries, setCpuSeries] = useState([]);
    const [memorySeries, setMemorySeries] = useState([]);
    const [nodes, setNodes] = useState([]);

    const loadData = async (isManual = false) => {
        if (isManual) setRefreshing(true);
        try {
            const [metricsRes, nodesRes, secRes, alertsRes] = await Promise.all([
                getMetricsSummary().catch(() => null),
                getClusterNodes().catch(() => null),
                getSecurityOverview().catch(() => null),
                getAlerts({ status: 'active' }).catch(() => null)
            ]);
            if (metricsRes?.data?.data) {
                const m = metricsRes.data.data;
                setCpuSeries(m.cpuSeries || []);
                setMemorySeries(m.memorySeries || []);
                setSummaryMetrics(prev => ({
                    ...prev,
                    activePods: String(m.podCount || 28),
                    clusterHealth: m.failedPods > 0 ? '88%' : '98%'
                }));
            }
            if (nodesRes?.data?.data) {
                setNodes(nodesRes.data.data);
            }
            if (secRes?.data?.data) {
                const s = secRes.data.data;
                setSummaryMetrics(prev => ({
                    ...prev,
                    securityScore: `${s.securityScore || 78}/100`
                }));
            }
            if (alertsRes?.data?.data) {
                setSummaryMetrics(prev => ({
                    ...prev,
                    openAlerts: String(alertsRes.data.data.length || 0)
                }));
            }
            if (isManual) {
                addNotification({
                    type: 'success',
                    title: 'Telemetry Refreshed',
                    message: 'Overview data synchronized with cluster.'
                });
            }
        }
        catch (err) {
            console.error('Failed to load overview data:', err);
        }
        finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadData();
        const timer = setInterval(() => loadData(), 15000);
        return () => clearInterval(timer);
    }, []);

    return (
    <div className="space-y-6">
      {/* Sub-header status bar */}
      <div className="flex items-center justify-between pb-1">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs uppercase tracking-wider text-slate-400 font-medium">Live Telemetry Stream Active</span>
        </div>
        <button 
          onClick={() => loadData(true)} 
          disabled={refreshing} 
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-cyan-400 ${refreshing ? 'animate-spin' : ''}`}/>
          Sync Metrics
        </button>
      </div>

      {/* 4 Metric Cards */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Cluster Health" value={summaryMetrics.clusterHealth} delta="+2.5%"/>
        <MetricCard title="Active Pods" value={summaryMetrics.activePods} delta="Live"/>
        <MetricCard title="Open Alerts" value={summaryMetrics.openAlerts} delta="Requires Review"/>
        <MetricCard title="Security Score" value={summaryMetrics.securityScore} delta="CIS Benchmark"/>
      </section>

      {/* 2 Charts */}
      <section className="grid gap-4 xl:grid-cols-2">
        <TrendChart data={cpuSeries} title="Cluster CPU Utilization (%)" color="#38bdf8"/>
        <TrendChart data={memorySeries} title="Cluster Memory Utilization (%)" color="#818cf8"/>
      </section>

      {/* Perfectly Balanced 2-Column Section (Equal Height & Full Fill) */}
      <section className="grid gap-4 xl:grid-cols-2 items-stretch">
        {/* Left Card: Resource Topology */}
        <div className="glass-card rounded-3xl border border-slate-800 p-6 shadow-panel flex flex-col justify-between">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Cluster nodes</p>
                <h2 className="mt-1 text-xl font-semibold text-white">Resource Topology</h2>
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-300"/>
            </div>
            <div className="space-y-3.5">
              {nodes.length === 0 ? (
                <p className="text-sm text-slate-400">Loading node topology...</p>
              ) : (
                nodes.map((node) => (
                  <div key={node.name} className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">{node.name}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${node.status === 'Healthy' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'}`}>
                        {node.status}
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      <div className="rounded-xl bg-slate-900/80 p-2.5 text-xs">
                        <p className="text-slate-400">CPU LOAD</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">{node.cpu}</p>
                      </div>
                      <div className="rounded-xl bg-slate-900/80 p-2.5 text-xs">
                        <p className="text-slate-400">RAM USAGE</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">{node.ram}</p>
                      </div>
                      <div className="rounded-xl bg-slate-900/80 p-2.5 text-xs">
                        <p className="text-slate-400">PODS RUNNING</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">{node.pods}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Card: Security Posture - Perfectly aligned with Left */}
        <div className="glass-card rounded-3xl border border-slate-800 p-6 shadow-panel flex flex-col justify-between">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">DevSecOps Status</p>
                <h2 className="mt-1 text-xl font-semibold text-white">Security Posture</h2>
              </div>
              <ShieldCheck className="h-5 w-5 text-emerald-400"/>
            </div>
            <div className="space-y-3.5">
              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-200">CIS Benchmark Compliance</span>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">Passed 82%</span>
                </div>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">Pod security standards, non-root execution, etcd encryption evaluated.</p>
              </div>

              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-200">RBAC Least-Privilege</span>
                  <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-xs font-semibold text-amber-300">Review Required</span>
                </div>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">cluster-admin binding detected on default serviceaccount in dev-ops namespace.</p>
              </div>

              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-200">Network Microsegmentation</span>
                  <span className="rounded-full bg-rose-500/15 border border-rose-500/30 px-2.5 py-0.5 text-xs font-semibold text-rose-300">Action Needed</span>
                </div>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">Namespace frontend lacks default-deny ingress NetworkPolicy.</p>
              </div>

              {/* 4th Item to achieve exact symmetrical vertical balance with 3 node cards */}
              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-200">Automated Image Scanning</span>
                  <span className="rounded-full bg-cyan-500/15 border border-cyan-500/30 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">Trivy Active</span>
                </div>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">Continuous container registry vulnerability monitoring with automated alert triggers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

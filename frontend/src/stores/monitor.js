import { defineStore } from 'pinia';
import { getSystemStatus, getMetrics, getAlerts, getDatabases, getDbInfo, getReplicationStats, getSessions, killSession } from '../api/monitor';

export const useMonitorStore = defineStore('monitor', {
    state: () => ({
        databases: [],
        currentDatabase: null,
        dbInfo: null,
        replicationStats: [],
        sessions: [],
        status: null,
        metrics: null,
        alerts: [],
        loading: false,
        error: null,
    }),
    actions: {
        async fetchDatabases() {
            this.loading = true;
            try {
                this.databases = await getDatabases();
            } catch (err) {
                this.error = err.message || 'Failed to fetch databases';
            } finally {
                this.loading = false;
            }
        },
        async fetchAllData(id, background = false) {
            if (!background) {
                this.loading = true;
            }
            this.error = null;
            try {
                const [statusData, metricsData, alertsData, dbInfoData, replicationData, sessionsData] = await Promise.all([
                    getSystemStatus(id),
                    getMetrics(id),
                    getAlerts(id),
                    getDbInfo(id),
                    getReplicationStats(id),
                    getSessions(id),
                ]);
                this.status = statusData;
                this.metrics = metricsData;
                this.alerts = alertsData;
                this.dbInfo = dbInfoData;
                this.replicationStats = replicationData;
                this.sessions = sessionsData;
            } catch (err) {
                this.error = err.message || 'Failed to fetch monitor data';
            } finally {
                if (!background) {
                    this.loading = false;
                }
            }
        },
        async refreshSessions(id) {
            try {
                this.sessions = await getSessions(id);
            } catch (err) {
                console.error('Failed to refresh sessions', err);
            }
        },
        async refreshReplication(id) {
            try {
                this.replicationStats = await getReplicationStats(id);
            } catch (err) {
                console.error('Failed to refresh replication stats', err);
            }
        },
        async terminateSession(id, pid) {
            try {
                await killSession(id, pid);
                await this.refreshSessions(id);
                return true;
            } catch (err) {
                throw err;
            }
        }
    },
});

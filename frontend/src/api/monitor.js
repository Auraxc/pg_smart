import axios from 'axios';

// Mock data generator
const generateTimeSeries = (points = 20, min = 0, max = 100) => {
    const data = [];
    const now = new Date();
    for (let i = 0; i < points; i++) {
        data.push({
            time: new Date(now.getTime() - (points - i) * 60000).toLocaleTimeString(),
            value: Math.floor(Math.random() * (max - min + 1)) + min,
        });
    }
    return data;
};

export const getDatabases = async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
        { id: 'db-1', name: 'Primary Cluster', host: '10.0.0.1', port: 5432, status: 'online', version: '16.1', cpu: 45, memory: 60 },
        { id: 'db-2', name: 'Analytics Replica', host: '10.0.0.2', port: 5432, status: 'online', version: '16.1', cpu: 78, memory: 85 },
        { id: 'db-3', name: 'Legacy System', host: '10.0.0.5', port: 5432, status: 'warning', version: '14.8', cpu: 92, memory: 40 },
    ];
};

export const getSystemStatus = async (id) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
        id: id || 'db-1',
        status: id === 'db-3' ? 'warning' : 'online',
        uptime: '15d 4h 23m',
        version: 'PostgreSQL 16.1',
        activeConnections: Math.floor(Math.random() * 100),
        tps: Math.floor(Math.random() * 2000),
    };
};

export const getMetrics = async (id, range = '1h') => {
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
        cpu: generateTimeSeries(60, 10, 80),
        memory: generateTimeSeries(60, 2048, 8192),
        iops: generateTimeSeries(60, 100, 5000),
        connections: generateTimeSeries(60, 20, 200),
        replication_lag: [
            { name: 'replica_1', data: generateTimeSeries(60, 0, 10 * 1024 * 1024), color: '#3b82f6' }, // 0-10MB
            { name: 'replica_2', data: generateTimeSeries(60, 0, 1024 * 1024), color: '#10b981' }, // 0-1MB
        ],
    };
};

export const getAlerts = async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
        { id: 1, type: 'warning', message: 'High CPU usage detected', time: '10 mins ago' },
        { id: 2, type: 'info', message: 'Backup completed successfully', time: '2 hours ago' },
    ];
};

export const getDbInfo = async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
        version: 'PostgreSQL 16.1',
        system: {
            cpuCores: 8,
            model: 'Intel(R) Xeon(R) Platinum 8275CL CPU @ 3.00GHz',
            totalMemory: '64 GB',
            os: 'Ubuntu 22.04.3 LTS',
        },
        config: {
            max_connections: 1000,
            shared_buffers: '16GB',
            work_mem: '64MB',
            maintenance_work_mem: '2GB',
            effective_cache_size: '48GB',
        },
        hugePages: {
            enabled: true,
            size: '2048 kB',
            total: 8192,
            free: 4096,
        }
    };
};

export const getReplicationStats = async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
        { name: 'replica_1', active: true, state: 'streaming', lsn: '0/16000060', lag: '0 bytes', client_addr: '10.0.0.2' },
        { name: 'replica_2', active: true, state: 'streaming', lsn: '0/16000060', lag: '16 bytes', client_addr: '10.0.0.3' },
        { name: 'logical_sub', active: false, state: 'stopped', lsn: '0/15000000', lag: '12 MB', client_addr: null },
    ];
};

export const getSessions = async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const sessions = [];
    const states = ['active', 'idle', 'idle in transaction'];
    const users = ['postgres', 'app_user', 'readonly'];
    const queries = [
        'SELECT * FROM users WHERE id = $1',
        'UPDATE orders SET status = $1 WHERE id = $2',
        'VACUUM ANALYZE large_table',
        'COMMIT',
        'SELECT count(*) FROM logs',
    ];

    for (let i = 0; i < 15; i++) {
        const state = states[Math.floor(Math.random() * states.length)];
        sessions.push({
            pid: 1000 + i,
            user: users[Math.floor(Math.random() * users.length)],
            db: 'pg_smart',
            state: state,
            query: state === 'active' ? queries[Math.floor(Math.random() * queries.length)] : '',
            duration: state === 'active' ? `${Math.floor(Math.random() * 1000)}ms` : '-',
            started: new Date(Date.now() - Math.floor(Math.random() * 3600000)).toLocaleTimeString(),
        });
    }
    return sessions;
};

export const killSession = async (id, pid) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: `Session ${pid} terminated.` };
};

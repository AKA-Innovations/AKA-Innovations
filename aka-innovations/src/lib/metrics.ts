import fs from 'fs';
import path from 'path';

// Interface for our data structure
interface MetricsData {
    totalVisits: number;
    activeSessions: Record<string, number>;
    countedSessions?: Record<string, number>;
}

// In-memory fallback for Vercel/Serverless where FS is read-only
let memoryMetrics: MetricsData = {
    totalVisits: 14250,
    activeSessions: {},
    countedSessions: {},
};

const DATA_DIR = path.join(process.cwd(), 'data');
const METRICS_FILE = path.join(DATA_DIR, 'metrics.json');

// Helper to reliably read metrics (FS -> Memory -> Default)
function readMetrics(): MetricsData {
    if (Object.keys(memoryMetrics.activeSessions).length > 0 || memoryMetrics.totalVisits > 14250) {
        return memoryMetrics;
    }

    try {
        if (fs.existsSync(METRICS_FILE)) {
            const data = fs.readFileSync(METRICS_FILE, 'utf-8');
            const parsed = JSON.parse(data);
            if (!parsed.countedSessions) parsed.countedSessions = {};
            memoryMetrics = parsed;
            return parsed;
        }
    } catch {
        // Ignore FS errors
    }

    return memoryMetrics;
}

function writeMetrics(data: MetricsData) {
    memoryMetrics = data;
    try {
        if (!fs.existsSync(DATA_DIR)) {
            fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        fs.writeFileSync(METRICS_FILE, JSON.stringify(data, null, 2));
    } catch {
        // Vercel serverless environment
    }
}

// Main logic to update and retrieve stats
export function updateMetrics(sessionId: string) {
    const data = readMetrics();
    const now = Date.now();
    const WINDOW_MS = 3 * 60 * 1000; // 3 minutes for active live users
    const SESSION_COUNT_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours per unique visit

    if (!data.countedSessions) {
        data.countedSessions = {};
    }

    // Only increment total visits once every 24 hours per unique visitor session
    // Page refreshes, reloads, and browsing will NOT increase the visit counter
    const lastCounted = data.countedSessions[sessionId];
    if (!lastCounted || (now - lastCounted > SESSION_COUNT_WINDOW_MS)) {
        data.totalVisits += 1;
        data.countedSessions[sessionId] = now;
    }

    // Heartbeat for live concurrent users
    data.activeSessions[sessionId] = now;

    // Cleanup stale live sessions
    const cutoff = now - WINDOW_MS;
    for (const id in data.activeSessions) {
        if (data.activeSessions[id] < cutoff) {
            delete data.activeSessions[id];
        }
    }

    // Cleanup counted sessions older than 24h
    const sessionCutoff = now - SESSION_COUNT_WINDOW_MS;
    for (const id in data.countedSessions) {
        if (data.countedSessions[id] < sessionCutoff) {
            delete data.countedSessions[id];
        }
    }

    writeMetrics(data);

    return {
        totalVisits: data.totalVisits,
        liveUsers: Object.keys(data.activeSessions).length,
    };
}

export function getMetrics() {
    const data = readMetrics();
    const now = Date.now();
    const WINDOW_MS = 3 * 60 * 1000;

    let dirty = false;
    const cutoff = now - WINDOW_MS;
    for (const id in data.activeSessions) {
        if (data.activeSessions[id] < cutoff) {
            delete data.activeSessions[id];
            dirty = true;
        }
    }

    if (dirty) {
        writeMetrics(data);
    }

    return {
        totalVisits: data.totalVisits,
        liveUsers: Object.keys(data.activeSessions).length,
    };
}

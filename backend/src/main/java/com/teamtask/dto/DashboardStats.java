package com.teamtask.dto;

public class DashboardStats {
    private long totalTasks;
    private long completedTasks;
    private long pendingTasks;
    private long overdueTasks;

    public DashboardStats() {}

    public DashboardStats(long totalTasks, long completedTasks, long pendingTasks, long overdueTasks) {
        this.totalTasks = totalTasks;
        this.completedTasks = completedTasks;
        this.pendingTasks = pendingTasks;
        this.overdueTasks = overdueTasks;
    }

    public static DashboardStatsBuilder builder() {
        return new DashboardStatsBuilder();
    }

    // Getters
    public long getTotalTasks() { return totalTasks; }
    public long getCompletedTasks() { return completedTasks; }
    public long getPendingTasks() { return pendingTasks; }
    public long getOverdueTasks() { return overdueTasks; }

    public static class DashboardStatsBuilder {
        private long totalTasks;
        private long completedTasks;
        private long pendingTasks;
        private long overdueTasks;

        public DashboardStatsBuilder totalTasks(long totalTasks) { this.totalTasks = totalTasks; return this; }
        public DashboardStatsBuilder completedTasks(long completedTasks) { this.completedTasks = completedTasks; return this; }
        public DashboardStatsBuilder pendingTasks(long pendingTasks) { this.pendingTasks = pendingTasks; return this; }
        public DashboardStatsBuilder overdueTasks(long overdueTasks) { this.overdueTasks = overdueTasks; return this; }
        public DashboardStats build() {
            return new DashboardStats(totalTasks, completedTasks, pendingTasks, overdueTasks);
        }
    }
}

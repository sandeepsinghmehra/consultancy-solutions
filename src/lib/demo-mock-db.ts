import analyticsData from "@/mock-data/analytics.json";
import cmsPagesData from "@/mock-data/cms-pages.json";
import notificationsData from "@/mock-data/notifications.json";
import ordersData from "@/mock-data/orders.json";
import projectsData from "@/mock-data/projects.json";
import usersData from "@/mock-data/users.json";
import { purchasedSolutions } from "@/content/demo-data";

export type MockDatasetKey =
  | "users"
  | "projects"
  | "orders"
  | "analytics"
  | "cms-pages"
  | "notifications"
  | "dashboard"
  | "solutions";

type MockDbSeed = {
  users: typeof usersData;
  projects: typeof projectsData;
  orders: typeof ordersData;
  analytics: typeof analyticsData;
  "cms-pages": typeof cmsPagesData;
  notifications: typeof notificationsData;
};

const seededMockDb: MockDbSeed = {
  users: usersData,
  projects: projectsData,
  orders: ordersData,
  analytics: analyticsData,
  "cms-pages": cmsPagesData,
  notifications: notificationsData,
};

export function getSeededMockDb() {
  return seededMockDb;
}

export async function simulateMockLatency() {
  const waitMs = 280 + Math.floor(Math.random() * 520);
  await new Promise((resolve) => setTimeout(resolve, waitMs));
}

export function getMockDataset(dataset: Exclude<MockDatasetKey, "dashboard" | "solutions">) {
  return seededMockDb[dataset];
}

export function getDashboardMockPayload() {
  return {
    analytics: seededMockDb.analytics,
    projects: seededMockDb.projects,
    notifications: seededMockDb.notifications,
  };
}

export function getSolutionsMockPayload() {
  return {
    purchasedSolutions,
    orders: seededMockDb.orders,
  };
}

-- CreateTable
CREATE TABLE "Topic" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "searchCount" INTEGER NOT NULL DEFAULT 0,
    "confidence" REAL NOT NULL,
    "affectedStates" TEXT NOT NULL,
    "claimCount" INTEGER NOT NULL DEFAULT 0,
    "trendVelocity" INTEGER NOT NULL DEFAULT 0,
    "firstDetected" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastUpdated" DATETIME NOT NULL,
    "description" TEXT
);

-- CreateTable
CREATE TABLE "Claim" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "text" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "confidence" REAL NOT NULL,
    "location" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "verifiedBy" TEXT,
    "searchCount" INTEGER NOT NULL DEFAULT 0,
    "timestamp" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "topicId" TEXT NOT NULL,
    CONSTRAINT "Claim_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DailyMetric" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "date" DATETIME NOT NULL,
    "verifications" INTEGER NOT NULL,
    "falseClaims" INTEGER NOT NULL,
    "responses" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "StateStat" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "state" TEXT NOT NULL,
    "claimCount" INTEGER NOT NULL,
    "trend" INTEGER NOT NULL,
    "sparkline" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "ResponseMetric" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "smsSent" INTEGER NOT NULL,
    "socialPosts" INTEGER NOT NULL,
    "emailCampaigns" INTEGER NOT NULL,
    "pressReleases" INTEGER NOT NULL,
    "totalReach" INTEGER NOT NULL,
    "engagementRate" REAL NOT NULL,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "StateStat_state_key" ON "StateStat"("state");

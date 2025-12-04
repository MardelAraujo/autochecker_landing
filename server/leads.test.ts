import { describe, expect, it, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

/**
 * Test suite for leads and uploads functionality
 */

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("leads.create", () => {
  it("should create a new lead with valid email and company", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.create({
      email: `test-${Date.now()}@example.com`,
      company: "Test Company",
    });

    expect(result).toHaveProperty("success");
    expect(result.success).toBe(true);
    expect(result).toHaveProperty("leadId");
    expect(typeof result.leadId).toBe("number");
  });

  it("should reject invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        email: "invalid-email",
        company: "Test Company",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("should reject company name shorter than 2 characters", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        email: `test-${Date.now()}@example.com`,
        company: "A",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });
});

describe("leads.getById", () => {
  it("should return null for non-existent lead", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const lead = await caller.leads.getById({ id: 99999 });

    expect(lead).toBeNull();
  });
});

describe("uploads.create", () => {
  let testLeadId: number;

  beforeAll(async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.leads.create({
      email: `uploads-${Date.now()}@example.com`,
      company: "Uploads Test",
    });
    testLeadId = result.leadId;
  });

  it("should upload a file successfully", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const fileBuffer = Buffer.from("test file content");

    const result = await caller.uploads.create({
      leadId: testLeadId,
      filename: "test-document.pdf",
      fileBuffer,
      mimeType: "application/pdf",
    });

    expect(result).toHaveProperty("success");
    expect(result.success).toBe(true);
    expect(result).toHaveProperty("uploadId");
    expect(result).toHaveProperty("url");
    expect(result).toHaveProperty("fileKey");
    expect(result.url).toBeTruthy();
  });

  it("should upload file without leadId", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const fileBuffer = Buffer.from("standalone file content");

    const result = await caller.uploads.create({
      filename: "standalone.txt",
      fileBuffer,
      mimeType: "text/plain",
    });

    expect(result.success).toBe(true);
    expect(result).toHaveProperty("uploadId");
    expect(result.url).toBeTruthy();
  });
});

describe("uploads.getByLeadId", () => {
  let testLeadId: number;

  beforeAll(async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // Create lead
    const leadResult = await caller.leads.create({
      email: `getbyid-${Date.now()}@example.com`,
      company: "Get By Lead ID Test",
    });
    testLeadId = leadResult.leadId;

    // Upload files
    const fileBuffer1 = Buffer.from("file 1 content");
    const fileBuffer2 = Buffer.from("file 2 content");

    await caller.uploads.create({
      leadId: testLeadId,
      filename: "document1.pdf",
      fileBuffer: fileBuffer1,
      mimeType: "application/pdf",
    });

    await caller.uploads.create({
      leadId: testLeadId,
      filename: "document2.pdf",
      fileBuffer: fileBuffer2,
      mimeType: "application/pdf",
    });
  });

  it("should retrieve uploads for a lead", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const uploads = await caller.uploads.getByLeadId({ leadId: testLeadId });

    expect(Array.isArray(uploads)).toBe(true);
    expect(uploads.length).toBeGreaterThanOrEqual(2);
  });

  it("should return array for any lead ID", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const uploads = await caller.uploads.getByLeadId({ leadId: 99999 });

    expect(Array.isArray(uploads)).toBe(true);
  });
});

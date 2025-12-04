import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { createLead, createUpload, getLeadById, getUploadsByLeadId } from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { storagePut } from "./storage";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  leads: router({
    /**
     * Create a new lead from contact form submission
     */
    create: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          company: z.string().min(2),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const result = await createLead({
            email: input.email,
            company: input.company,
          });

          // Notify owner about new lead
          await notifyOwner({
            title: "Novo Lead - AutoChecker",
            content: `Nova solicitação de demonstração recebida:\n\nEmpresa: ${input.company}\nEmail: ${input.email}`,
          });

          return {
            success: true,
            leadId: result.insertId,
          };
        } catch (error) {
          console.error("[Leads] Failed to create lead:", error);
          throw new Error("Failed to create lead");
        }
      }),

    /**
     * Get lead details by ID
     */
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        try {
          const lead = await getLeadById(input.id);
          return lead || null;
        } catch (error) {
          console.error("[Leads] Failed to get lead:", error);
          return null;
        }
      }),
  }),

  uploads: router({
    /**
     * Upload a file to S3 and create upload record
     */
    create: publicProcedure
      .input(
        z.object({
          leadId: z.number().optional(),
          filename: z.string(),
          fileBuffer: z.instanceof(Buffer),
          mimeType: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Generate unique file key
          const timestamp = Date.now();
          const randomSuffix = Math.random().toString(36).substring(2, 8);
          const fileKey = `uploads/${timestamp}-${randomSuffix}-${input.filename}`;

          // Upload to S3
          const { url } = await storagePut(fileKey, input.fileBuffer, input.mimeType);

          // Create upload record
          const result = await createUpload({
            leadId: input.leadId,
            filename: input.filename,
            fileKey,
            url,
            mimeType: input.mimeType,
            fileSize: input.fileBuffer.length,
          });

          return {
            success: true,
            uploadId: result.insertId,
            url,
            fileKey,
          };
        } catch (error) {
          console.error("[Uploads] Failed to upload file:", error);
          throw new Error("Failed to upload file");
        }
      }),

    /**
     * Get uploads for a specific lead
     */
    getByLeadId: publicProcedure
      .input(z.object({ leadId: z.number() }))
      .query(async ({ input }) => {
        try {
          const uploads = await getUploadsByLeadId(input.leadId);
          return uploads;
        } catch (error) {
          console.error("[Uploads] Failed to get uploads:", error);
          return [];
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;

import { nullableResponseTimestamp, responseTimestamp, z } from "../openapi";

export const intakeStatusSchema = z
  .enum([
    "new",
    "triaged",
    "rejected",
    "approved",
    "in_progress",
    "delivered",
    "needs_revision",
    "confirmed",
  ])
  .openapi({ description: "The intake request lifecycle status." });

export const intakeAssigneeSchema = z
  .object({
    id: z.string(),
    name: z.string(),
  })
  .openapi({ description: "The staff member responsible for the request." });

export const intakeRequestSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  projectName: z.string().openapi({
    description:
      "Display-only project name, embedded so guests need no project:* permission.",
  }),
  number: z.number(),
  displayId: z.string().openapi({
    description: "Human identifier, `REQ-<number>`.",
  }),
  title: z.string(),
  description: z.string().nullable(),
  status: intakeStatusSchema,
  createdById: z.string(),
  requesterName: z.string().nullable(),
  requesterEmail: z.string().nullable(),
  sourceType: z.string(),
  sourceId: z.string().nullable(),
  externalReference: z.string().nullable(),
  confirmedAt: nullableResponseTimestamp,
  createdAt: responseTimestamp,
  updatedAt: responseTimestamp,
});

export const intakeRequestListItemSchema = intakeRequestSchema.extend({
  createdByName: z.string().nullable().openapi({
    description:
      "Display name of the account that submitted the request; the queue's requester cell and its search use it.",
  }),
  assignee: intakeAssigneeSchema.nullable().optional().openapi({
    description:
      "Manage holders only; omitted from guest responses. Null when nobody is assigned.",
  }),
  taskCount: z.number().openapi({
    description: "Linked tasks, across all statuses.",
  }),
  completedTaskCount: z.number().openapi({
    description: "Linked tasks whose status is done or archived.",
  }),
});

export const intakeRequestListSchema = z.object({
  items: z.array(intakeRequestListItemSchema),
  total: z.number(),
  counts: z
    .object({
      all: z.number(),
      waiting: z.number(),
      in_progress: z.number(),
      awaiting: z.number(),
      finished: z.number(),
    })
    .openapi({
      description:
        "Totals for the portal summary and the staff queue: same access scope and filters except group/status/search, ignoring pagination. `all` includes finished requests; waiting/in_progress/awaiting only count open work; `finished` is `confirmed` + `rejected`.",
    }),
  page: z.number(),
  pageSize: z.number(),
  totalPages: z.number(),
});

export const intakeActivitySchema = z.object({
  id: z.string(),
  type: z.string(),
  userId: z.string().nullable(),
  content: z.string().nullable(),
  eventData: z.record(z.string(), z.unknown()).nullable().openapi({
    description: "Structured payload, e.g. { from, to } for status changes.",
  }),
  createdAt: responseTimestamp,
});

export const intakeActivityListSchema = z.object({
  items: z.array(intakeActivitySchema),
});

export const intakeAssignedRequestSchema = intakeRequestSchema.extend({
  assignee: intakeAssigneeSchema.nullable(),
});

export const intakeRequestDetailSchema = intakeRequestListItemSchema.extend({
  projectSlug: z.string().openapi({
    description:
      "Project key used to build task keys such as `PE-12`, embedded for the same reason as the name.",
  }),
  linkedTasks: z
    .array(
      z.object({
        id: z.string(),
        number: z.number().nullable(),
        title: z.string(),
        status: z.string(),
      }),
    )
    .optional()
    .openapi({
      description:
        "Linked tasks for manage holders; omitted for guests, who only see the progress counts.",
    }),
});

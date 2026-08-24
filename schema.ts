import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const siteEvents = mysqlTable("siteEvents", {
  id: int("id").autoincrement().primaryKey(),
  titleZh: varchar("titleZh", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }),
  titleJa: varchar("titleJa", { length: 255 }),
  descriptionZh: text("descriptionZh"),
  descriptionEn: text("descriptionEn"),
  descriptionJa: text("descriptionJa"),
  externalUrl: varchar("externalUrl", { length: 1024 }),
  imageUrl: varchar("imageUrl", { length: 1024 }),
  eventAt: timestamp("eventAt"),
  isPublished: int("isPublished").default(1).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const mediaLinks = mysqlTable("mediaLinks", {
  id: int("id").autoincrement().primaryKey(),
  label: varchar("label", { length: 255 }).notNull(),
  labelEn: varchar("labelEn", { length: 255 }),
  labelJa: varchar("labelJa", { length: 255 }),
  category: mysqlEnum("category", ["music", "video"]).default("music").notNull(),
  url: varchar("url", { length: 1024 }).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  isPublished: int("isPublished").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/** Administrator-curated songs shown in Resources and Worship & Music. Long-form copy remains a draft until published. */
export const musicTracks = mysqlTable("musicTracks", {
  id: int("id").autoincrement().primaryKey(),
  titleZh: varchar("titleZh", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }),
  storyZh: text("storyZh"),
  storyEn: text("storyEn"),
  lyricExcerptZh: text("lyricExcerptZh"),
  lyricExcerptEn: text("lyricExcerptEn"),
  coverImageUrl: varchar("coverImageUrl", { length: 1024 }),
  youtubeUrl: varchar("youtubeUrl", { length: 1024 }),
  spotifyUrl: varchar("spotifyUrl", { length: 1024 }),
  appleMusicUrl: varchar("appleMusicUrl", { length: 1024 }),
  isPublished: int("isPublished").default(0).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdBy: int("createdBy"),
  updatedBy: int("updatedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const siteAnnouncements = mysqlTable("siteAnnouncements", {
  id: int("id").autoincrement().primaryKey(),
  titleZh: varchar("titleZh", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }),
  titleJa: varchar("titleJa", { length: 255 }),
  bodyZh: text("bodyZh"),
  bodyEn: text("bodyEn"),
  bodyJa: text("bodyJa"),
  actionUrl: varchar("actionUrl", { length: 1024 }),
  isActive: int("isActive").default(1).notNull(),
  startsAt: timestamp("startsAt"),
  endsAt: timestamp("endsAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const siteAssets = mysqlTable("siteAssets", {
  id: int("id").autoincrement().primaryKey(),
  fileName: varchar("fileName", { length: 255 }).notNull(),
  mimeType: varchar("mimeType", { length: 100 }).notNull(),
  storageKey: varchar("storageKey", { length: 1024 }).notNull(),
  url: varchar("url", { length: 1024 }).notNull(),
  altText: varchar("altText", { length: 255 }),
  uploadedBy: int("uploadedBy").notNull(),
  isPublished: int("isPublished").default(0).notNull(),
  galleryGroup: varchar("galleryGroup", { length: 120 }),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

/** Curated ministry artifacts: real worship moments, scores, testimony excerpts, and cross-cultural field notes. */
export const storyArchiveEntries = mysqlTable("storyArchiveEntries", {
  id: int("id").autoincrement().primaryKey(),
  category: mysqlEnum("category", ["worship_photo", "lyric_score", "testimony", "cross_cultural"]).notNull(),
  titleZh: varchar("titleZh", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }),
  bodyZh: text("bodyZh"),
  bodyEn: text("bodyEn"),
  imageUrl: varchar("imageUrl", { length: 1024 }),
  assetId: int("assetId"),
  sourceCreditZh: varchar("sourceCreditZh", { length: 255 }),
  sourceCreditEn: varchar("sourceCreditEn", { length: 255 }),
  placement: mysqlEnum("placement", ["resources", "home", "both"]).default("resources").notNull(),
  isPublished: int("isPublished").default(0).notNull(),
  isFeatured: int("isFeatured").default(0).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdBy: int("createdBy"),
  updatedBy: int("updatedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const contentSubmissions = mysqlTable("contentSubmissions", {
  id: int("id").autoincrement().primaryKey(),
  submittedBy: int("submittedBy").notNull(),
  submitterName: varchar("submitterName", { length: 255 }),
  contactEmail: varchar("contactEmail", { length: 320 }),
  category: mysqlEnum("category", ["event", "music", "video", "story", "photo", "update", "other"]).notNull(),
  desiredAction: mysqlEnum("desiredAction", ["add", "replace", "revise", "idea"]).notNull(),
  targetArea: mysqlEnum("targetArea", ["home", "about", "whatWeDo", "resources", "news", "events", "contact", "unsure"]).notNull(),
  sourceLanguage: mysqlEnum("sourceLanguage", ["zh", "en", "ja"]).default("zh").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  summary: varchar("summary", { length: 500 }),
  story: text("story"),
  referenceUrl: varchar("referenceUrl", { length: 1024 }),
  status: mysqlEnum("status", ["submitted", "reviewing", "returned", "approved", "rejected", "published"]).default("submitted").notNull(),
  adminNote: text("adminNote"),
  reviewedBy: int("reviewedBy"),
  reviewedAt: timestamp("reviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const contentSubmissionAttachments = mysqlTable("contentSubmissionAttachments", {
  id: int("id").autoincrement().primaryKey(),
  submissionId: int("submissionId").notNull(),
  fileName: varchar("fileName", { length: 255 }).notNull(),
  mimeType: varchar("mimeType", { length: 100 }).notNull(),
  storageKey: varchar("storageKey", { length: 1024 }).notNull(),
  url: varchar("url", { length: 1024 }).notNull(),
  sizeBytes: int("sizeBytes").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const contentSubmissionReviewHistory = mysqlTable("contentSubmissionReviewHistory", {
  id: int("id").autoincrement().primaryKey(),
  submissionId: int("submissionId").notNull(),
  status: mysqlEnum("status", ["submitted", "reviewing", "returned", "approved", "rejected", "published"]).notNull(),
  note: text("note"),
  reviewedBy: int("reviewedBy").notNull(),
  reviewerName: varchar("reviewerName", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

/** Public page-level visibility and navigation configuration managed by administrators. */
export const sitePageConfigurations = mysqlTable("sitePageConfigurations", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  isEnabled: int("isEnabled").default(1).notNull(),
  showInNavigation: int("showInNavigation").default(1).notNull(),
  navOrder: int("navOrder").default(0).notNull(),
  updatedBy: int("updatedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/** Ordered content blocks make each public page editable without changing source code. */
export const sitePageSections = mysqlTable("sitePageSections", {
  id: int("id").autoincrement().primaryKey(),
  pageSlug: varchar("pageSlug", { length: 64 }).notNull(),
  sectionKey: varchar("sectionKey", { length: 80 }).notNull(),
  titleZh: varchar("titleZh", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }),
  bodyZh: text("bodyZh"),
  bodyEn: text("bodyEn"),
  imageUrl: varchar("imageUrl", { length: 1024 }),
  actionLabelZh: varchar("actionLabelZh", { length: 120 }),
  actionLabelEn: varchar("actionLabelEn", { length: 120 }),
  actionUrl: varchar("actionUrl", { length: 1024 }),
  isEnabled: int("isEnabled").default(1).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  updatedBy: int("updatedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/** Site-wide feature settings kept separate from page content for safe staged launches. */
export const siteSettings = mysqlTable("siteSettings", {
  id: int("id").autoincrement().primaryKey(),
  settingKey: varchar("settingKey", { length: 80 }).notNull().unique(),
  settingValue: varchar("settingValue", { length: 255 }).notNull(),
  updatedBy: int("updatedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/** Editable visitor-facing copy and contact details for the Contact › Booking panel. */
export const contactBookingSettings = mysqlTable("contactBookingSettings", {
  id: int("id").autoincrement().primaryKey(),
  formTitleZh: varchar("formTitleZh", { length: 255 }).notNull(),
  formTitleEn: varchar("formTitleEn", { length: 255 }),
  formDescriptionZh: text("formDescriptionZh"),
  formDescriptionEn: text("formDescriptionEn"),
  firstNameLabelZh: varchar("firstNameLabelZh", { length: 120 }).notNull(),
  firstNameLabelEn: varchar("firstNameLabelEn", { length: 120 }),
  lastNameLabelZh: varchar("lastNameLabelZh", { length: 120 }).notNull(),
  lastNameLabelEn: varchar("lastNameLabelEn", { length: 120 }),
  emailLabelZh: varchar("emailLabelZh", { length: 120 }).notNull(),
  emailLabelEn: varchar("emailLabelEn", { length: 120 }),
  phoneLabelZh: varchar("phoneLabelZh", { length: 120 }).notNull(),
  phoneLabelEn: varchar("phoneLabelEn", { length: 120 }),
  messageLabelZh: varchar("messageLabelZh", { length: 120 }).notNull(),
  messageLabelEn: varchar("messageLabelEn", { length: 120 }),
  messagePlaceholderZh: varchar("messagePlaceholderZh", { length: 255 }),
  messagePlaceholderEn: varchar("messagePlaceholderEn", { length: 255 }),
  privacyZh: text("privacyZh"),
  privacyEn: text("privacyEn"),
  submitLabelZh: varchar("submitLabelZh", { length: 120 }).notNull(),
  submitLabelEn: varchar("submitLabelEn", { length: 120 }),
  successZh: text("successZh"),
  successEn: text("successEn"),
  contactTitleZh: varchar("contactTitleZh", { length: 255 }).notNull(),
  contactTitleEn: varchar("contactTitleEn", { length: 255 }),
  phone: varchar("phone", { length: 80 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  addressZh: varchar("addressZh", { length: 500 }).notNull(),
  addressEn: varchar("addressEn", { length: 500 }),
  instagram: varchar("instagram", { length: 255 }),
  facebook: varchar("facebook", { length: 255 }),
  isBookingEnabled: int("isBookingEnabled").default(1).notNull(),
  updatedBy: int("updatedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/** Private contact details submitted by public Booking forms; never exposed through public procedures. */
export const contactBookings = mysqlTable("contactBookings", {
  id: int("id").autoincrement().primaryKey(),
  firstName: varchar("firstName", { length: 120 }).notNull(),
  lastName: varchar("lastName", { length: 120 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 80 }),
  message: text("message"),
  language: mysqlEnum("language", ["zh", "en"]).default("zh").notNull(),
  status: mysqlEnum("status", ["new", "in_progress", "responded", "closed"]).default("new").notNull(),
  adminNote: text("adminNote"),
  handledBy: int("handledBy"),
  handledAt: timestamp("handledAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export type AdminFieldType =
  | "date"
  | "email"
  | "file"
  | "number"
  | "select"
  | "tel"
  | "text"
  | "textarea"
  | "time"
  | "url";

export type AdminStatusTone = "default" | "danger" | "muted" | "success" | "warning";

export type AdminFormField = {
  id: string;
  label: string;
  type: AdminFieldType;
  placeholder?: string;
  helper?: string;
  required?: boolean;
  defaultValue?: string;
  options?: Array<{
    label: string;
    value: string;
  }>;
  accept?: string;
  rows?: number;
  span?: "full";
};

export type AdminFormSection = {
  title: string;
  description: string;
  fields: AdminFormField[];
};

export type AdminMetric = {
  label: string;
  value: string;
  helper: string;
  trend: string;
  tone: AdminStatusTone;
};

export type AdminRecord = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  statusTone: AdminStatusTone;
  owner: string;
  updated: string;
  image?: string;
};

export type AdminWorkflowItem = {
  label: string;
  value: string;
  description: string;
  tone: AdminStatusTone;
};

export type AdminContentPageKey =
  | "articles"
  | "events"
  | "files"
  | "gallery"
  | "listings"
  | "members"
  | "messages"
  | "pages"
  | "settings";

export type AdminContentPageConfig = {
  href: string;
  title: string;
  heading: string;
  breadcrumb: string;
  description: string;
  createLabel: string;
  tableTitle: string;
  tableDescription: string;
  formTitle: string;
  formDescription: string;
  searchPlaceholder: string;
  filterLabel: string;
  mediaTitle: string;
  mediaDescription: string;
  metrics: AdminMetric[];
  records: AdminRecord[];
  formSections: AdminFormSection[];
  workflow: AdminWorkflowItem[];
};

const hotelLobby =
  "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=320&q=80";
const conference =
  "https://images.unsplash.com/photo-1606788635785-a0b56e892fdd?auto=format&fit=crop&w=320&q=80";
const restaurant =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=320&q=80";
const training =
  "https://images.unsplash.com/photo-1675716921224-e087a0cca69a?auto=format&fit=crop&w=320&q=80";
const resort =
  "https://images.unsplash.com/photo-1751325898021-e7b59d56c5f6?auto=format&fit=crop&w=320&q=80";
const service =
  "https://images.unsplash.com/photo-1758526348403-b729c700d675?auto=format&fit=crop&w=320&q=80";

const memberFields: AdminFormSection[] = [
  {
    title: "Business profile",
    description: "Core identity used by active and associated member pages.",
    fields: [
      {
        id: "member-name",
        label: "Business name",
        type: "text",
        placeholder: "Grand Preanger Hotel",
        required: true,
      },
      {
        id: "member-category",
        label: "Category",
        type: "select",
        placeholder: "Select category",
        required: true,
        options: [
          { label: "Hotel", value: "hotel" },
          { label: "Restaurant", value: "restaurant" },
          { label: "Venue", value: "venue" },
          { label: "Education", value: "education" },
        ],
      },
      {
        id: "member-address",
        label: "Address",
        type: "textarea",
        placeholder: "Jl. Asia Afrika No.81, Bandung",
        required: true,
        rows: 3,
        span: "full",
      },
      {
        id: "member-description",
        label: "Description",
        type: "textarea",
        placeholder: "Short member profile for the public directory.",
        rows: 4,
        span: "full",
      },
    ],
  },
  {
    title: "Contact and media",
    description: "Contact channels and imagery shown on directory detail pages.",
    fields: [
      {
        id: "member-phone",
        label: "Phone",
        type: "tel",
        placeholder: "+62 22 4230631",
      },
      {
        id: "member-email",
        label: "Email",
        type: "email",
        placeholder: "info@example.com",
      },
      {
        id: "member-website",
        label: "Website",
        type: "url",
        placeholder: "https://example.com",
      },
      {
        id: "member-photo",
        label: "Profile image",
        type: "file",
        accept: "image/png,image/jpeg,image/webp",
        helper: "Recommended 1200x800 image, up to 5 MB.",
      },
    ],
  },
];

const listingFields: AdminFormSection[] = [
  {
    title: "Submission detail",
    description: "Data collected from the public listing submission form.",
    fields: [
      {
        id: "listing-business",
        label: "Business name",
        type: "text",
        placeholder: "Bale Arsa Venue",
        required: true,
      },
      {
        id: "listing-type",
        label: "Listing type",
        type: "select",
        placeholder: "Select type",
        options: [
          { label: "Hotel", value: "hotel" },
          { label: "Restaurant", value: "restaurant" },
          { label: "Catering", value: "catering" },
          { label: "Venue", value: "venue" },
        ],
      },
      {
        id: "listing-summary",
        label: "Business summary",
        type: "textarea",
        placeholder: "Describe facilities, services, and membership purpose.",
        rows: 4,
        span: "full",
      },
    ],
  },
  {
    title: "Verification",
    description: "Internal review details before publishing the listing.",
    fields: [
      {
        id: "listing-contact",
        label: "Contact person",
        type: "text",
        placeholder: "Dewi Sartika",
      },
      {
        id: "listing-email",
        label: "Contact email",
        type: "email",
        placeholder: "membership@example.com",
      },
      {
        id: "listing-status",
        label: "Review status",
        type: "select",
        options: [
          { label: "New", value: "new" },
          { label: "Needs revision", value: "revision" },
          { label: "Approved", value: "approved" },
        ],
      },
      {
        id: "listing-documents",
        label: "Supporting documents",
        type: "file",
        accept: ".pdf,.doc,.docx,image/png,image/jpeg",
        helper: "Business permit, NPWP, profile images, or supporting files.",
      },
    ],
  },
];

const eventFields: AdminFormSection[] = [
  {
    title: "Event information",
    description: "Agenda content displayed on the public calendar page.",
    fields: [
      {
        id: "event-title-id",
        label: "Title (Indonesian)",
        type: "text",
        placeholder: "Konferensi Tahunan Perhotelan",
        required: true,
      },
      {
        id: "event-title-en",
        label: "Title (English)",
        type: "text",
        placeholder: "Annual Hospitality Conference",
      },
      {
        id: "event-date",
        label: "Date",
        type: "date",
        required: true,
      },
      {
        id: "event-time",
        label: "Time",
        type: "time",
      },
      {
        id: "event-venue",
        label: "Venue",
        type: "text",
        placeholder: "Grand Ballroom, Hotel Savoy Homann",
        span: "full",
      },
      {
        id: "event-description",
        label: "Description",
        type: "textarea",
        placeholder: "Event overview for attendees.",
        rows: 4,
        span: "full",
      },
    ],
  },
  {
    title: "Media and publishing",
    description: "Hero image and publication state for event promotion.",
    fields: [
      {
        id: "event-speaker",
        label: "Speaker or host",
        type: "text",
        placeholder: "PHRI Bandung Secretariat",
      },
      {
        id: "event-status",
        label: "Status",
        type: "select",
        options: [
          { label: "Draft", value: "draft" },
          { label: "Scheduled", value: "scheduled" },
          { label: "Published", value: "published" },
        ],
      },
      {
        id: "event-image",
        label: "Event image",
        type: "file",
        accept: "image/png,image/jpeg,image/webp",
        helper: "Used in event cards and detail hero sections.",
      },
    ],
  },
];

const articleFields: AdminFormSection[] = [
  {
    title: "Article content",
    description: "Editorial fields used by the articles and news page.",
    fields: [
      {
        id: "article-title-id",
        label: "Title (Indonesian)",
        type: "text",
        placeholder: "Tren Perhotelan 2026",
        required: true,
      },
      {
        id: "article-title-en",
        label: "Title (English)",
        type: "text",
        placeholder: "Hospitality Trends 2026",
      },
      {
        id: "article-category",
        label: "Category",
        type: "select",
        options: [
          { label: "Industry", value: "industry" },
          { label: "Members", value: "members" },
          { label: "Education", value: "education" },
          { label: "Policy", value: "policy" },
        ],
      },
      {
        id: "article-author",
        label: "Author",
        type: "text",
        placeholder: "PHRI Bandung",
      },
      {
        id: "article-excerpt",
        label: "Excerpt",
        type: "textarea",
        placeholder: "Short summary shown in article cards.",
        rows: 3,
        span: "full",
      },
      {
        id: "article-body",
        label: "Body",
        type: "textarea",
        placeholder: "Full article draft.",
        rows: 6,
        span: "full",
      },
    ],
  },
  {
    title: "Publishing",
    description: "Metadata, status, and feature image for public display.",
    fields: [
      {
        id: "article-date",
        label: "Publish date",
        type: "date",
      },
      {
        id: "article-status",
        label: "Status",
        type: "select",
        options: [
          { label: "Draft", value: "draft" },
          { label: "Review", value: "review" },
          { label: "Published", value: "published" },
        ],
      },
      {
        id: "article-image",
        label: "Feature image",
        type: "file",
        accept: "image/png,image/jpeg,image/webp",
      },
    ],
  },
];

const galleryFields: AdminFormSection[] = [
  {
    title: "Gallery item",
    description: "Media metadata shown in the public gallery grid.",
    fields: [
      {
        id: "gallery-caption-id",
        label: "Caption (Indonesian)",
        type: "text",
        placeholder: "Konferensi Tahunan PHRI Bandung",
        required: true,
      },
      {
        id: "gallery-caption-en",
        label: "Caption (English)",
        type: "text",
        placeholder: "PHRI Bandung Annual Conference",
      },
      {
        id: "gallery-category",
        label: "Category",
        type: "select",
        options: [
          { label: "Events", value: "events" },
          { label: "Members", value: "members" },
          { label: "Sustainability", value: "sustainability" },
          { label: "Awards", value: "awards" },
        ],
      },
      {
        id: "gallery-date",
        label: "Date",
        type: "date",
      },
      {
        id: "gallery-alt",
        label: "Alt text",
        type: "textarea",
        placeholder: "Accessible image description.",
        rows: 3,
        span: "full",
      },
      {
        id: "gallery-image",
        label: "Image upload",
        type: "file",
        accept: "image/png,image/jpeg,image/webp",
        helper: "Use sharp event or member images, minimum 1200 px wide.",
      },
    ],
  },
];

const pageFields: AdminFormSection[] = [
  {
    title: "Page identity",
    description: "Reusable content block for static public pages.",
    fields: [
      {
        id: "page-name",
        label: "Page name",
        type: "select",
        options: [
          { label: "About", value: "about" },
          { label: "Membership", value: "membership" },
          { label: "How to Join", value: "how-to-join" },
          { label: "Contact", value: "contact" },
        ],
      },
      {
        id: "page-slug",
        label: "Slug",
        type: "text",
        placeholder: "/about",
      },
      {
        id: "page-title-id",
        label: "Hero title (Indonesian)",
        type: "text",
        placeholder: "Tentang PHRI Kabupaten Bandung",
        span: "full",
      },
      {
        id: "page-title-en",
        label: "Hero title (English)",
        type: "text",
        placeholder: "About PHRI Bandung Regency",
        span: "full",
      },
    ],
  },
  {
    title: "Content block",
    description: "Primary text and optional media for the selected page.",
    fields: [
      {
        id: "page-summary",
        label: "Summary",
        type: "textarea",
        rows: 4,
        placeholder: "Short hero description or page introduction.",
        span: "full",
      },
      {
        id: "page-body",
        label: "Body content",
        type: "textarea",
        rows: 6,
        placeholder: "Main copy for the page section.",
        span: "full",
      },
      {
        id: "page-image",
        label: "Hero image",
        type: "file",
        accept: "image/png,image/jpeg,image/webp",
      },
    ],
  },
];

const messageFields: AdminFormSection[] = [
  {
    title: "Inquiry handling",
    description: "Classify and respond to public contact submissions.",
    fields: [
      {
        id: "message-subject",
        label: "Subject",
        type: "text",
        placeholder: "Membership verification request",
      },
      {
        id: "message-category",
        label: "Category",
        type: "select",
        options: [
          { label: "Membership", value: "membership" },
          { label: "Event", value: "event" },
          { label: "Media", value: "media" },
          { label: "General", value: "general" },
        ],
      },
      {
        id: "message-assignee",
        label: "Assignee",
        type: "text",
        placeholder: "Sekretariat PHRI",
      },
      {
        id: "message-status",
        label: "Status",
        type: "select",
        options: [
          { label: "New", value: "new" },
          { label: "In progress", value: "progress" },
          { label: "Resolved", value: "resolved" },
        ],
      },
      {
        id: "message-reply",
        label: "Reply draft",
        type: "textarea",
        rows: 6,
        placeholder: "Compose a response for the inquiry.",
        span: "full",
      },
      {
        id: "message-attachment",
        label: "Attachment",
        type: "file",
        accept: ".pdf,.doc,.docx,image/png,image/jpeg",
      },
    ],
  },
];

const settingsFields: AdminFormSection[] = [
  {
    title: "Organization profile",
    description: "Default values used across the public website and admin header.",
    fields: [
      {
        id: "settings-name",
        label: "Organization name",
        type: "text",
        placeholder: "PHRI Kabupaten Bandung",
        required: true,
      },
      {
        id: "settings-email",
        label: "Contact email",
        type: "email",
        placeholder: "info@phri-bandung.id",
      },
      {
        id: "settings-phone",
        label: "Phone",
        type: "tel",
        placeholder: "+62 22 0000000",
      },
      {
        id: "settings-address",
        label: "Office address",
        type: "textarea",
        rows: 3,
        span: "full",
      },
    ],
  },
  {
    title: "Brand assets",
    description: "Images and metadata used by shared website surfaces.",
    fields: [
      {
        id: "settings-language",
        label: "Default language",
        type: "select",
        options: [
          { label: "Indonesian", value: "id" },
          { label: "English", value: "en" },
        ],
      },
      {
        id: "settings-status",
        label: "Site status",
        type: "select",
        options: [
          { label: "Published", value: "published" },
          { label: "Maintenance", value: "maintenance" },
        ],
      },
      {
        id: "settings-logo",
        label: "Logo upload",
        type: "file",
        accept: "image/png,image/svg+xml,image/webp",
      },
    ],
  },
];

export const adminContentPages = {
  members: {
    href: "/admin/members",
    title: "Members",
    heading: "Member Directory",
    breadcrumb: "Admin / Members",
    description:
      "Manage active, associated, hotel, restaurant, venue, and education member records used by the public directory pages.",
    createLabel: "New member",
    tableTitle: "Member records",
    tableDescription: "Directory entries currently prepared for public display.",
    formTitle: "Member editor",
    formDescription: "Create or update a member profile with contact details and imagery.",
    searchPlaceholder: "Search member records...",
    filterLabel: "Member type",
    mediaTitle: "Directory media",
    mediaDescription: "Profile images are reused by member cards and detail pages.",
    metrics: [
      {
        label: "Active members",
        value: "278",
        helper: "Approved profiles",
        trend: "+12 this month",
        tone: "success",
      },
      {
        label: "Pending edits",
        value: "18",
        helper: "Needs content review",
        trend: "6 urgent",
        tone: "warning",
      },
      {
        label: "Associated",
        value: "43",
        helper: "Education and service partners",
        trend: "+4",
        tone: "default",
      },
    ],
    records: [
      {
        id: "M-1001",
        title: "Grand Preanger Hotel",
        subtitle: "Historic luxury hotel in central Bandung.",
        category: "Hotel",
        status: "Published",
        statusTone: "success",
        owner: "Membership",
        updated: "13 May 2026",
        image: hotelLobby,
      },
      {
        id: "M-1002",
        title: "Sky Dining Restaurant",
        subtitle: "Fine dining restaurant with city views.",
        category: "Restaurant",
        status: "Review",
        statusTone: "warning",
        owner: "Editorial",
        updated: "11 May 2026",
        image: restaurant,
      },
      {
        id: "M-1003",
        title: "Akademi Perhotelan Bandung",
        subtitle: "Hospitality training and certification institution.",
        category: "Education",
        status: "Published",
        statusTone: "success",
        owner: "Membership",
        updated: "8 May 2026",
        image: training,
      },
    ],
    formSections: memberFields,
    workflow: [
      {
        label: "Profile",
        value: "Complete",
        description: "Business identity, category, and directory copy are ready.",
        tone: "success",
      },
      {
        label: "Verification",
        value: "2 pending",
        description: "Confirm membership documents before public publishing.",
        tone: "warning",
      },
      {
        label: "Publishing",
        value: "Public",
        description: "Approved records appear in active and associated member views.",
        tone: "default",
      },
    ],
  },
  listings: {
    href: "/admin/listings",
    title: "Listings",
    heading: "Listing Requests",
    breadcrumb: "Admin / Listings",
    description:
      "Review submitted company listings, verify supporting files, and prepare approved businesses for the public member directory.",
    createLabel: "Add listing",
    tableTitle: "Submission queue",
    tableDescription: "Incoming and manually entered listing requests.",
    formTitle: "Listing editor",
    formDescription: "Capture business information, review notes, and verification files.",
    searchPlaceholder: "Search listing requests...",
    filterLabel: "Submission status",
    mediaTitle: "Uploaded files",
    mediaDescription: "Documents and images support listing verification before approval.",
    metrics: [
      {
        label: "New requests",
        value: "24",
        helper: "Awaiting first review",
        trend: "+6 today",
        tone: "warning",
      },
      {
        label: "Approved",
        value: "91",
        helper: "Ready for directory",
        trend: "+14 this quarter",
        tone: "success",
      },
      {
        label: "Revision needed",
        value: "7",
        helper: "Missing documents",
        trend: "-3",
        tone: "danger",
      },
    ],
    records: [
      {
        id: "L-2301",
        title: "Bale Arsa Venue",
        subtitle: "Meeting hall and wedding venue submission.",
        category: "Venue",
        status: "Ready to approve",
        statusTone: "success",
        owner: "Sekretariat",
        updated: "13 May 2026",
        image: conference,
      },
      {
        id: "L-2302",
        title: "Rancabali Catering",
        subtitle: "Catering member application with missing permit.",
        category: "Catering",
        status: "Needs revision",
        statusTone: "danger",
        owner: "Membership",
        updated: "12 May 2026",
        image: service,
      },
      {
        id: "L-2303",
        title: "Saung Cendana",
        subtitle: "Restaurant listing ready for phone verification.",
        category: "Restaurant",
        status: "New",
        statusTone: "warning",
        owner: "Front office",
        updated: "10 May 2026",
        image: restaurant,
      },
    ],
    formSections: listingFields,
    workflow: [
      {
        label: "Intake",
        value: "24 new",
        description: "Requests from the public submission flow land here first.",
        tone: "warning",
      },
      {
        label: "Review",
        value: "16 active",
        description: "Admin confirms category, contact, and supporting files.",
        tone: "default",
      },
      {
        label: "Publish",
        value: "91 approved",
        description: "Approved submissions can become directory member records.",
        tone: "success",
      },
    ],
  },
  articles: {
    href: "/admin/articles",
    title: "Articles",
    heading: "Articles and News",
    breadcrumb: "Admin / Content / Articles",
    description:
      "Manage industry insights, member spotlights, education posts, and PHRI updates shown on the articles page.",
    createLabel: "New article",
    tableTitle: "Editorial list",
    tableDescription: "Draft, review, and published article records.",
    formTitle: "Article editor",
    formDescription: "Write bilingual article content and attach a feature image.",
    searchPlaceholder: "Search articles...",
    filterLabel: "Article category",
    mediaTitle: "Feature image",
    mediaDescription: "Use clear hospitality or member imagery for article cards.",
    metrics: [
      {
        label: "Published",
        value: "38",
        helper: "Live articles",
        trend: "+5",
        tone: "success",
      },
      {
        label: "Drafts",
        value: "11",
        helper: "Editorial queue",
        trend: "3 scheduled",
        tone: "warning",
      },
      {
        label: "Categories",
        value: "6",
        helper: "Public filters",
        trend: "Stable",
        tone: "muted",
      },
    ],
    records: [
      {
        id: "A-3101",
        title: "Hospitality Trends 2026",
        subtitle: "Technology and sustainability outlook for hotels.",
        category: "Industry",
        status: "Published",
        statusTone: "success",
        owner: "Editorial",
        updated: "12 May 2026",
        image: hotelLobby,
      },
      {
        id: "A-3102",
        title: "Grand Preanger Member Spotlight",
        subtitle: "Historic hotel profile for member spotlight.",
        category: "Members",
        status: "Review",
        statusTone: "warning",
        owner: "Membership",
        updated: "9 May 2026",
        image: resort,
      },
      {
        id: "A-3103",
        title: "Restaurant Service Standard Guide",
        subtitle: "Practical guide for restaurant service operations.",
        category: "Education",
        status: "Draft",
        statusTone: "muted",
        owner: "Training",
        updated: "7 May 2026",
        image: restaurant,
      },
    ],
    formSections: articleFields,
    workflow: [
      {
        label: "Draft",
        value: "11",
        description: "Editors prepare copy, category, and bilingual titles.",
        tone: "warning",
      },
      {
        label: "Review",
        value: "4",
        description: "Content is checked before feature placement.",
        tone: "default",
      },
      {
        label: "Publish",
        value: "38",
        description: "Published posts appear on the public articles page.",
        tone: "success",
      },
    ],
  },
  events: {
    href: "/admin/events",
    title: "Events",
    heading: "Calendar Events",
    breadcrumb: "Admin / Content / Events",
    description:
      "Create and update PHRI agendas, training sessions, networking events, and public calendar content.",
    createLabel: "New event",
    tableTitle: "Event list",
    tableDescription: "Upcoming and draft events for the public calendar.",
    formTitle: "Event editor",
    formDescription: "Set event copy, venue details, scheduling, and media.",
    searchPlaceholder: "Search events...",
    filterLabel: "Event status",
    mediaTitle: "Event media",
    mediaDescription: "Event images are used by cards, hero areas, and gallery links.",
    metrics: [
      {
        label: "Upcoming",
        value: "11",
        helper: "Scheduled events",
        trend: "+2",
        tone: "success",
      },
      {
        label: "Drafts",
        value: "5",
        helper: "Needs details",
        trend: "2 missing image",
        tone: "warning",
      },
      {
        label: "This month",
        value: "4",
        helper: "Operational agenda",
        trend: "On track",
        tone: "default",
      },
    ],
    records: [
      {
        id: "E-4101",
        title: "Annual Hospitality Conference",
        subtitle: "Industry leaders, panels, and networking agenda.",
        category: "Conference",
        status: "Scheduled",
        statusTone: "success",
        owner: "Events",
        updated: "13 May 2026",
        image: conference,
      },
      {
        id: "E-4102",
        title: "Hotel Service Standards Training",
        subtitle: "Workshop for international service practices.",
        category: "Training",
        status: "Draft",
        statusTone: "warning",
        owner: "Training",
        updated: "10 May 2026",
        image: training,
      },
      {
        id: "E-4103",
        title: "PHRI Members Networking Mixer",
        subtitle: "Member networking and business connection event.",
        category: "Networking",
        status: "Published",
        statusTone: "success",
        owner: "Events",
        updated: "6 May 2026",
        image: restaurant,
      },
    ],
    formSections: eventFields,
    workflow: [
      {
        label: "Planning",
        value: "5 draft",
        description: "Draft agenda items need complete venue and speaker data.",
        tone: "warning",
      },
      {
        label: "Scheduled",
        value: "11",
        description: "Events ready for calendar and member communication.",
        tone: "success",
      },
      {
        label: "Archive",
        value: "64",
        description: "Completed events can feed gallery and recap content.",
        tone: "muted",
      },
    ],
  },
  gallery: {
    href: "/admin/gallery",
    title: "Gallery",
    heading: "Gallery Media",
    breadcrumb: "Admin / Content / Gallery",
    description:
      "Manage event photos, member imagery, award documentation, and category metadata for the public gallery.",
    createLabel: "New media",
    tableTitle: "Media library",
    tableDescription: "Images grouped by category and publication state.",
    formTitle: "Media editor",
    formDescription: "Upload an image and maintain bilingual captions.",
    searchPlaceholder: "Search media...",
    filterLabel: "Media category",
    mediaTitle: "Image upload",
    mediaDescription: "Gallery images should be descriptive and accessible.",
    metrics: [
      {
        label: "Images",
        value: "126",
        helper: "Stored media items",
        trend: "+18",
        tone: "success",
      },
      {
        label: "Needs alt text",
        value: "9",
        helper: "Accessibility review",
        trend: "-4",
        tone: "warning",
      },
      {
        label: "Categories",
        value: "6",
        helper: "Gallery filters",
        trend: "Stable",
        tone: "muted",
      },
    ],
    records: [
      {
        id: "G-5101",
        title: "PHRI Annual Conference 2024",
        subtitle: "Conference documentation for public gallery.",
        category: "Events",
        status: "Published",
        statusTone: "success",
        owner: "Media",
        updated: "12 May 2026",
        image: conference,
      },
      {
        id: "G-5102",
        title: "Member Hotel Lobby",
        subtitle: "Directory image reused for member spotlight.",
        category: "Members",
        status: "Published",
        statusTone: "success",
        owner: "Membership",
        updated: "8 May 2026",
        image: hotelLobby,
      },
      {
        id: "G-5103",
        title: "Service Standards Training",
        subtitle: "Training session photo awaiting caption review.",
        category: "Events",
        status: "Alt text needed",
        statusTone: "warning",
        owner: "Training",
        updated: "5 May 2026",
        image: service,
      },
    ],
    formSections: galleryFields,
    workflow: [
      {
        label: "Upload",
        value: "126",
        description: "Images are organized by public gallery category.",
        tone: "success",
      },
      {
        label: "Accessibility",
        value: "9 open",
        description: "Media needs alt text before broader reuse.",
        tone: "warning",
      },
      {
        label: "Reuse",
        value: "32 linked",
        description: "Images can support articles, members, and event pages.",
        tone: "default",
      },
    ],
  },
  pages: {
    href: "/admin/pages",
    title: "Pages",
    heading: "Static Page Content",
    breadcrumb: "Admin / Content / Pages",
    description:
      "Maintain reusable text and media blocks for common public pages such as About, Membership, How to Join, and Contact.",
    createLabel: "New page block",
    tableTitle: "Page blocks",
    tableDescription: "Editable public page content grouped by route.",
    formTitle: "Page content editor",
    formDescription: "Update bilingual headings, body copy, and page imagery.",
    searchPlaceholder: "Search page blocks...",
    filterLabel: "Page",
    mediaTitle: "Page media",
    mediaDescription: "Hero or inline images keep public pages visually consistent.",
    metrics: [
      {
        label: "Pages",
        value: "8",
        helper: "Managed routes",
        trend: "4 core",
        tone: "default",
      },
      {
        label: "Published blocks",
        value: "22",
        helper: "Live content areas",
        trend: "+3",
        tone: "success",
      },
      {
        label: "Needs review",
        value: "3",
        helper: "Copy updates",
        trend: "Due this week",
        tone: "warning",
      },
    ],
    records: [
      {
        id: "P-6101",
        title: "About PHRI Bandung",
        subtitle: "Hero and mission sections for the About page.",
        category: "About",
        status: "Published",
        statusTone: "success",
        owner: "Editorial",
        updated: "13 May 2026",
        image: hotelLobby,
      },
      {
        id: "P-6102",
        title: "Membership Benefits",
        subtitle: "Benefit copy for membership and how-to-join pages.",
        category: "Membership",
        status: "Review",
        statusTone: "warning",
        owner: "Membership",
        updated: "9 May 2026",
        image: training,
      },
      {
        id: "P-6103",
        title: "Contact Office Information",
        subtitle: "Office address, hours, and contact instructions.",
        category: "Contact",
        status: "Published",
        statusTone: "success",
        owner: "Sekretariat",
        updated: "6 May 2026",
      },
    ],
    formSections: pageFields,
    workflow: [
      {
        label: "Draft",
        value: "3",
        description: "Content changes pending editorial review.",
        tone: "warning",
      },
      {
        label: "Published",
        value: "22",
        description: "Blocks are available to public page components.",
        tone: "success",
      },
      {
        label: "Localization",
        value: "86%",
        description: "Most blocks have Indonesian and English copy.",
        tone: "default",
      },
    ],
  },
  messages: {
    href: "/admin/messages",
    title: "Messages",
    heading: "Contact Inbox",
    breadcrumb: "Admin / Operations / Messages",
    description:
      "Track public contact submissions, assign ownership, and draft responses for membership, event, and media inquiries.",
    createLabel: "Log message",
    tableTitle: "Inbox",
    tableDescription: "Recent public inquiries and internal follow-up status.",
    formTitle: "Message workspace",
    formDescription: "Classify an inquiry and prepare a response draft.",
    searchPlaceholder: "Search messages...",
    filterLabel: "Message status",
    mediaTitle: "Response files",
    mediaDescription: "Attach forms, event decks, or supporting documents to replies.",
    metrics: [
      {
        label: "Open",
        value: "39",
        helper: "Needs response",
        trend: "-8%",
        tone: "warning",
      },
      {
        label: "Resolved",
        value: "114",
        helper: "This quarter",
        trend: "+21",
        tone: "success",
      },
      {
        label: "Avg response",
        value: "1.8d",
        helper: "Business days",
        trend: "Improving",
        tone: "default",
      },
    ],
    records: [
      {
        id: "MSG-7101",
        title: "Membership verification request",
        subtitle: "Applicant asks for required documents and next steps.",
        category: "Membership",
        status: "New",
        statusTone: "warning",
        owner: "Membership",
        updated: "13 May 2026",
      },
      {
        id: "MSG-7102",
        title: "Conference sponsorship package",
        subtitle: "Partner requests event sponsorship information.",
        category: "Event",
        status: "In progress",
        statusTone: "default",
        owner: "Events",
        updated: "12 May 2026",
      },
      {
        id: "MSG-7103",
        title: "Media image permission",
        subtitle: "Journalist asks to reuse gallery documentation.",
        category: "Media",
        status: "Resolved",
        statusTone: "success",
        owner: "Media",
        updated: "9 May 2026",
      },
    ],
    formSections: messageFields,
    workflow: [
      {
        label: "New",
        value: "17",
        description: "Fresh submissions awaiting assignment.",
        tone: "warning",
      },
      {
        label: "In progress",
        value: "22",
        description: "Assigned messages with follow-up underway.",
        tone: "default",
      },
      {
        label: "Resolved",
        value: "114",
        description: "Closed inquiries kept for operational history.",
        tone: "success",
      },
    ],
  },
  files: {
    href: "/admin/files",
    title: "Files",
    heading: "File Library",
    breadcrumb: "Admin / Operations / Files",
    description:
      "Organize membership documents, public downloads, media attachments, and reusable files for admin workflows.",
    createLabel: "Upload file",
    tableTitle: "File records",
    tableDescription: "Documents and images available for content or member workflows.",
    formTitle: "File editor",
    formDescription: "Upload a file and maintain its usage metadata.",
    searchPlaceholder: "Search files...",
    filterLabel: "File type",
    mediaTitle: "File upload",
    mediaDescription: "Accepted files include images, PDFs, and common office documents.",
    metrics: [
      {
        label: "Files",
        value: "214",
        helper: "Library records",
        trend: "+19",
        tone: "success",
      },
      {
        label: "Documents",
        value: "88",
        helper: "Membership and policy files",
        trend: "+7",
        tone: "default",
      },
      {
        label: "Unlinked",
        value: "12",
        helper: "Needs cleanup",
        trend: "-5",
        tone: "warning",
      },
    ],
    records: [
      {
        id: "F-8101",
        title: "Membership Requirement PDF",
        subtitle: "Downloadable checklist for prospective members.",
        category: "Document",
        status: "Published",
        statusTone: "success",
        owner: "Membership",
        updated: "13 May 2026",
      },
      {
        id: "F-8102",
        title: "Event Sponsorship Deck",
        subtitle: "Presentation file for partnership inquiries.",
        category: "Document",
        status: "Internal",
        statusTone: "muted",
        owner: "Events",
        updated: "10 May 2026",
      },
      {
        id: "F-8103",
        title: "Conference Banner",
        subtitle: "Promotional image for event pages and articles.",
        category: "Image",
        status: "Published",
        statusTone: "success",
        owner: "Media",
        updated: "8 May 2026",
        image: conference,
      },
    ],
    formSections: [
      {
        title: "File metadata",
        description: "Classify reusable files before linking them to content.",
        fields: [
          {
            id: "file-title",
            label: "File title",
            type: "text",
            placeholder: "Membership Requirement PDF",
          },
          {
            id: "file-type",
            label: "File type",
            type: "select",
            options: [
              { label: "Image", value: "image" },
              { label: "Document", value: "document" },
              { label: "Spreadsheet", value: "spreadsheet" },
            ],
          },
          {
            id: "file-description",
            label: "Description",
            type: "textarea",
            rows: 4,
            span: "full",
          },
          {
            id: "file-upload",
            label: "Upload file",
            type: "file",
            accept: ".pdf,.doc,.docx,.xls,.xlsx,image/png,image/jpeg,image/webp",
          },
        ],
      },
    ],
    workflow: [
      {
        label: "Upload",
        value: "214",
        description: "Files are stored with title, type, and owner metadata.",
        tone: "success",
      },
      {
        label: "Review",
        value: "12",
        description: "Unlinked or outdated files need cleanup.",
        tone: "warning",
      },
      {
        label: "Reuse",
        value: "64 linked",
        description: "Files support messages, pages, articles, and listings.",
        tone: "default",
      },
    ],
  },
  settings: {
    href: "/admin/settings",
    title: "Settings",
    heading: "Site Settings",
    breadcrumb: "Admin / Operations / Settings",
    description:
      "Maintain organization profile, contact defaults, language preferences, and shared brand assets.",
    createLabel: "Save settings",
    tableTitle: "Setting groups",
    tableDescription: "Editable groups that affect shared website surfaces.",
    formTitle: "Settings editor",
    formDescription: "Update organization details and shared brand assets.",
    searchPlaceholder: "Search settings...",
    filterLabel: "Setting group",
    mediaTitle: "Brand assets",
    mediaDescription: "Logo and shared images are reused by public and admin surfaces.",
    metrics: [
      {
        label: "Groups",
        value: "6",
        helper: "Configuration areas",
        trend: "Stable",
        tone: "default",
      },
      {
        label: "Complete",
        value: "92%",
        helper: "Profile readiness",
        trend: "+8%",
        tone: "success",
      },
      {
        label: "Warnings",
        value: "2",
        helper: "Missing optional data",
        trend: "Low",
        tone: "warning",
      },
    ],
    records: [
      {
        id: "S-9101",
        title: "Organization profile",
        subtitle: "Name, email, phone, and office address.",
        category: "General",
        status: "Complete",
        statusTone: "success",
        owner: "Admin",
        updated: "13 May 2026",
      },
      {
        id: "S-9102",
        title: "Language preferences",
        subtitle: "Default public language and fallback copy behavior.",
        category: "Localization",
        status: "Complete",
        statusTone: "success",
        owner: "Editorial",
        updated: "11 May 2026",
      },
      {
        id: "S-9103",
        title: "Brand assets",
        subtitle: "Logo and shared image assets for public pages.",
        category: "Assets",
        status: "Review",
        statusTone: "warning",
        owner: "Media",
        updated: "8 May 2026",
      },
    ],
    formSections: settingsFields,
    workflow: [
      {
        label: "Profile",
        value: "92%",
        description: "Core identity fields are ready for public reuse.",
        tone: "success",
      },
      {
        label: "Assets",
        value: "Review",
        description: "Brand files should be checked before publishing.",
        tone: "warning",
      },
      {
        label: "Localization",
        value: "ID / EN",
        description: "Admin content supports bilingual public pages.",
        tone: "default",
      },
    ],
  },
} satisfies Record<AdminContentPageKey, AdminContentPageConfig>;

export function getAdminContentPage(key: AdminContentPageKey) {
  return adminContentPages[key];
}

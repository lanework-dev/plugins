var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toCommonJS = (from) => {
  var entry = (__moduleCache ??= new WeakMap).get(from), desc;
  if (entry)
    return entry;
  entry = __defProp({}, "__esModule", { value: true });
  if (from && typeof from === "object" || typeof from === "function") {
    for (var key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(entry, key))
        __defProp(entry, key, {
          get: __accessProp.bind(from, key),
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
  }
  __moduleCache.set(from, entry);
  return entry;
};
var __moduleCache;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// apps/desktop/electron/hook/lanework-checkpoint.ts
var exports_lanework_checkpoint = {};
__export(exports_lanework_checkpoint, {
  boardIdOf: () => boardIdOf,
  buildBody: () => buildBody,
  checkedApi: () => checkedApi,
  clipTail: () => clipTail,
  digest: () => digest,
  digestCodex: () => digestCodex,
  digestOpencode: () => digestOpencode,
  isCardWrite: () => isCardWrite,
  readOpencodeSession: () => readOpencodeSession,
  redact: () => redact,
  snapshot: () => snapshot
});
module.exports = __toCommonJS(exports_lanework_checkpoint);
var import_node_child_process6 = require("node:child_process");
var import_node_crypto6 = require("node:crypto");
var import_node_fs7 = require("node:fs");
var import_node_os7 = require("node:os");
var import_node_path10 = require("node:path");

// node_modules/.bun/@lanework+contracts@0.15.0/node_modules/@lanework/contracts/dist/index.js
var LOOPBACK_CALLBACK_PATH = "/oauth/callback";
var PROJECT_AVATAR_COLORS = [
  "slate",
  "red",
  "orange",
  "amber",
  "green",
  "teal",
  "sky",
  "blue",
  "violet",
  "pink",
  "sunset",
  "ocean",
  "forest",
  "candy",
  "dusk",
  "aurora"
];
var PROJECT_AVATAR_ICONS = [
  "Rocket01Icon",
  "SourceCodeIcon",
  "ComputerTerminal01Icon",
  "GitBranchIcon",
  "Bug01Icon",
  "Database01Icon",
  "ServerStack01Icon",
  "CloudIcon",
  "Globe02Icon",
  "Link01Icon",
  "Layers01Icon",
  "Package01Icon",
  "DashboardSquare01Icon",
  "Settings01Icon",
  "Wrench01Icon",
  "Shield01Icon",
  "LockIcon",
  "Robot01Icon",
  "AiBrain01Icon",
  "SparklesIcon",
  "MagicWand01Icon",
  "Briefcase01Icon",
  "Analytics01Icon",
  "ChartLineData01Icon",
  "Wallet01Icon",
  "CreditCardIcon",
  "ShoppingCart01Icon",
  "ShoppingBag01Icon",
  "Store01Icon",
  "Target02Icon",
  "Flag01Icon",
  "Award01Icon",
  "Mail01Icon",
  "BubbleChatIcon",
  "Notification01Icon",
  "Calendar03Icon",
  "Clock01Icon",
  "Folder01Icon",
  "File01Icon",
  "Book02Icon",
  "School01Icon",
  "PencilEdit01Icon",
  "Home01Icon",
  "UserIcon",
  "UserGroupIcon",
  "Location01Icon",
  "Compass01Icon",
  "Car01Icon",
  "Airplane01Icon",
  "AnchorIcon",
  "PaintBoardIcon",
  "ColorsIcon",
  "Image01Icon",
  "Camera01Icon",
  "MusicNote01Icon",
  "HeadphonesIcon",
  "GameController01Icon",
  "PuzzleIcon",
  "Atom01Icon",
  "TestTube01Icon",
  "Idea01Icon",
  "Sun01Icon",
  "Moon02Icon",
  "FlashIcon",
  "FireIcon",
  "Leaf01Icon",
  "Plant01Icon",
  "Tree01Icon",
  "Coffee01Icon",
  "Pizza01Icon",
  "BirthdayCakeIcon",
  "GiftIcon",
  "Diamond01Icon",
  "CrownIcon",
  "StarIcon",
  "FavouriteIcon",
  "SmileIcon"
];
var COLORS = new Set(PROJECT_AVATAR_COLORS);
var ICONS = new Set(PROJECT_AVATAR_ICONS);
var GRAPHEMES = new Intl.Segmenter(undefined, { granularity: "grapheme" });
var CONTROL = /\p{Cc}|\p{Cf}/u;
var EMOJI = /\p{Extended_Pictographic}|\p{Regional_Indicator}|⃣/u;
function graphemes(text) {
  return Array.from(GRAPHEMES.segment(text), (s) => s.segment);
}
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function parseProjectAvatar(value) {
  if (!isObject(value))
    return null;
  const { kind, color } = value;
  if (typeof color !== "string" || !COLORS.has(color))
    return null;
  const c = color;
  switch (kind) {
    case "letter": {
      const { text } = value;
      if (typeof text !== "string" || text.trim() !== text)
        return null;
      if (CONTROL.test(text))
        return null;
      const n = graphemes(text).length;
      if (n < 1 || n > 2)
        return null;
      return { kind, text, color: c };
    }
    case "emoji": {
      const { emoji } = value;
      if (typeof emoji !== "string")
        return null;
      const g = graphemes(emoji);
      if (g.length !== 1 || !EMOJI.test(emoji))
        return null;
      return { kind, emoji, color: c };
    }
    case "icon": {
      const { icon } = value;
      if (typeof icon !== "string" || !ICONS.has(icon))
        return null;
      return { kind, icon, color: c };
    }
    default:
      return null;
  }
}
var WORK_ITEM_TYPES = ["epic", "issue", "task"];
var PRIORITIES = ["low", "medium", "high"];
var CHECKLIST_SECTIONS = ["decisions", "verify"];
var COLUMN_ROLES = [
  "intake",
  "start",
  "active",
  "review",
  "done",
  "archive"
];
var STREAM_ROLES = ["research", "implement", "test"];
var STREAM_ISOLATIONS = ["worktree", "shared"];
var CHECKPOINTS_KEPT = 5;
var CHECKPOINT_MAX_BYTES = 16 * 1024;
var DEFAULT_API_ORIGIN = "https://api.lanework.dev";
var AGENT_HEADER = "x-lanework-agent";
var TOKEN_PREFIXES = {
  registration: "lw_reg_",
  machine: "lw_mch_",
  device: "lw_dev_",
  code: "lw_code_"
};
var MACHINE_SECRET_PATTERN = new RegExp(`^${TOKEN_PREFIXES.machine}[A-Za-z0-9_-]{16,190}$`);
function isMachineSecret(value) {
  return typeof value === "string" && MACHINE_SECRET_PATTERN.test(value);
}
function stripUserinfo(remote) {
  const value = remote.trim();
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value))
    return value;
  try {
    const url = new URL(value);
    if (!url.username && !url.password)
      return value;
    url.username = "";
    url.password = "";
    return url.toString();
  } catch {
    return value.replace(/^([a-z][a-z0-9+.-]*:\/\/)[^/]*@/i, "$1");
  }
}
function seg(value) {
  if (value === "" || value === "." || value === "..")
    throw new Error(`Refusing the path segment ${JSON.stringify(value)}.`);
  return encodeURIComponent(value);
}
var paths = {
  health: () => "/v1/health",
  cliAuth: () => "/v1/cli/auth",
  cliToken: () => "/v1/cli/token",
  machinesRegister: () => "/v1/machines/register",
  machinesMe: () => "/v1/machines/me",
  machinesHeartbeat: () => "/v1/machines/heartbeat",
  syncState: () => "/v1/sync/state",
  syncWorkspace: () => "/v1/sync/state/workspace",
  syncWorkspaceById: (id) => `/v1/sync/state/workspace/${seg(id)}`,
  syncWorkspaceOrder: () => "/v1/sync/state/workspace-order",
  boardsForRepo: (remote) => `/v1/boards?repo=${seg(stripUserinfo(remote))}`,
  boardRepo: (workspaceId) => `/v1/boards/${seg(workspaceId)}/repo`,
  boardConfig: (workspaceId) => `/v1/boards/${seg(workspaceId)}/config`,
  boardIcon: (workspaceId) => `/v1/boards/${seg(workspaceId)}/icon`,
  boardPresence: (workspaceId) => `/v1/boards/${seg(workspaceId)}/presence`,
  boardStats: (workspaceId, query) => withQuery(`/v1/boards/${seg(workspaceId)}/stats`, query),
  boardChanges: (workspaceId, since, limit) => `/v1/boards/${seg(workspaceId)}/changes?since=${since}${limit === undefined ? "" : `&limit=${limit}`}`,
  boardLookup: (workspaceId, by) => `/v1/boards/${seg(workspaceId)}/lookup?${"taskId" in by ? `taskId=${seg(by.taskId)}` : `source=${seg(by.source)}`}`,
  boardImport: (workspaceId) => `/v1/boards/${seg(workspaceId)}/import`,
  boardMigrated: (workspaceId) => `/v1/boards/${seg(workspaceId)}/migrated`,
  boardPurge: (workspaceId) => `/v1/boards/${seg(workspaceId)}/purge`,
  items: (workspaceId, query) => withQuery(`/v1/boards/${seg(workspaceId)}/items`, query),
  item: (workspaceId, itemId) => `/v1/boards/${seg(workspaceId)}/items/${seg(itemId)}`,
  itemMove: (workspaceId, itemId) => `${paths.item(workspaceId, itemId)}/move`,
  itemRestore: (workspaceId, itemId) => `${paths.item(workspaceId, itemId)}/restore`,
  itemChecklist: (workspaceId, itemId) => `${paths.item(workspaceId, itemId)}/checklist`,
  itemChecklistItem: (workspaceId, itemId, key) => `${paths.item(workspaceId, itemId)}/checklist/${seg(key)}`,
  itemLinks: (workspaceId, itemId) => `${paths.item(workspaceId, itemId)}/links`,
  itemLink: (workspaceId, itemId, linkId) => `${paths.item(workspaceId, itemId)}/links/${seg(linkId)}`,
  itemComments: (workspaceId, itemId) => `${paths.item(workspaceId, itemId)}/comments`,
  itemComment: (workspaceId, itemId, commentId) => `${paths.item(workspaceId, itemId)}/comments/${seg(commentId)}`,
  itemSubscription: (workspaceId, itemId) => `${paths.item(workspaceId, itemId)}/subscription`,
  itemFavorite: (workspaceId, itemId) => `${paths.item(workspaceId, itemId)}/favorite`,
  itemAttachments: (workspaceId, itemId) => `${paths.item(workspaceId, itemId)}/attachments`,
  itemAttachment: (workspaceId, itemId, attachmentId) => `${paths.item(workspaceId, itemId)}/attachments/${seg(attachmentId)}`,
  itemAudit: (workspaceId, itemId) => `${paths.item(workspaceId, itemId)}/audit`,
  itemActivity: (workspaceId, itemId, query) => withQuery(`${paths.item(workspaceId, itemId)}/activity`, query),
  itemCheckpoints: (workspaceId, ref) => `/v1/boards/${seg(workspaceId)}/items/${seg(ref)}/checkpoints`
};
function withQuery(path, query) {
  const text = query === undefined ? "" : String(query);
  return text ? `${path}?${text}` : path;
}
function str(max, opts = {}) {
  return {
    node: {
      kind: "string",
      min: opts.min ?? 0,
      max,
      ...opts.pattern ? { pattern: opts.pattern.source } : {}
    }
  };
}
function oneOf(values) {
  return {
    node: {
      kind: "string",
      min: 1,
      max: Math.max(...values.map((v) => v.length)),
      values
    }
  };
}
function int(min, max) {
  return { node: { kind: "int", min, max } };
}
function bool() {
  return { node: { kind: "boolean" } };
}
function lit(value) {
  return { node: { kind: "const", value } };
}
function nullable(inner) {
  return { node: { kind: "nullable", inner: inner.node } };
}
function opt(inner) {
  return { node: inner.node, optional: true };
}
function list(item, max, min = 0) {
  return { node: { kind: "list", item: item.node, min, max } };
}
function record(value, max, keyMax) {
  return { node: { kind: "record", value: value.node, keyMax, max } };
}
function obj(fields) {
  const nodes = {};
  const optional = [];
  for (const [name, field] of Object.entries(fields)) {
    nodes[name] = field.node;
    if (field.optional)
      optional.push(name);
  }
  return { node: { kind: "object", fields: nodes, optional } };
}
function union(key, variants) {
  const nodes = {};
  for (const [name, variant] of Object.entries(variants))
    nodes[name] = variant.node;
  return { node: { kind: "union", key, variants: nodes } };
}
function alt(...variants) {
  return { node: { kind: "alt", variants: variants.map((v) => v.node) } };
}
function json() {
  return { node: { kind: "json" } };
}
function isPlain(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function chars(text) {
  let count = 0;
  for (const _ of text)
    count++;
  return count;
}
function problemsOf(node, value, at) {
  switch (node.kind) {
    case "string": {
      if (typeof value !== "string")
        return [`${at}: not a string`];
      const n = value.length > node.max ? chars(value) : value.length;
      if (n > node.max)
        return [`${at}: longer than ${node.max}`];
      if (value.length < node.min)
        return [`${at}: shorter than ${node.min}`];
      if (node.values && !node.values.includes(value))
        return [`${at}: not one of ${node.values.join(", ")}`];
      if (node.pattern && !new RegExp(node.pattern).test(value))
        return [`${at}: does not match ${node.pattern}`];
      return [];
    }
    case "int":
      if (typeof value !== "number" || !Number.isSafeInteger(value))
        return [`${at}: not an integer`];
      if (value < node.min || value > node.max)
        return [`${at}: outside ${node.min} to ${node.max}`];
      return [];
    case "boolean":
      return typeof value === "boolean" ? [] : [`${at}: not a boolean`];
    case "const":
      return value === node.value ? [] : [`${at}: not ${String(node.value)}`];
    case "nullable":
      return value === null ? [] : problemsOf(node.inner, value, at);
    case "list": {
      if (!Array.isArray(value))
        return [`${at}: not a list`];
      if (value.length > node.max)
        return [`${at}: more than ${node.max}`];
      if (value.length < node.min)
        return [`${at}: fewer than ${node.min}`];
      return value.flatMap((item, i) => problemsOf(node.item, item, `${at}[${i}]`));
    }
    case "record": {
      if (!isPlain(value))
        return [`${at}: not an object`];
      const keys = Object.keys(value);
      if (keys.length > node.max)
        return [`${at}: more than ${node.max} keys`];
      return keys.flatMap((key) => [
        ...chars(key) > node.keyMax || key === "" ? [`${at}: a key is empty or longer than ${node.keyMax}`] : [],
        ...problemsOf(node.value, value[key], `${at}.${key}`)
      ]);
    }
    case "object": {
      if (!isPlain(value))
        return [`${at}: not an object`];
      const out = [];
      for (const key of Object.keys(value))
        if (!(key in node.fields) || !Object.hasOwn(node.fields, key))
          out.push(`${at}.${key}: not allowed`);
      for (const [key, field] of Object.entries(node.fields)) {
        if (!Object.hasOwn(value, key)) {
          if (!node.optional.includes(key))
            out.push(`${at}.${key}: missing`);
          continue;
        }
        out.push(...problemsOf(field, value[key], `${at}.${key}`));
      }
      return out;
    }
    case "union": {
      if (!isPlain(value))
        return [`${at}: not an object`];
      const tag = value[node.key];
      const variant = typeof tag === "string" && Object.hasOwn(node.variants, tag) ? node.variants[tag] : undefined;
      if (!variant)
        return [
          `${at}.${node.key}: not one of ${Object.keys(node.variants).join(", ")}`
        ];
      return problemsOf(variant, value, at);
    }
    case "alt": {
      let best = null;
      for (const variant of node.variants) {
        const found = problemsOf(variant, value, at);
        if (found.length === 0)
          return [];
        if (!best || found.length < best.length)
          best = found;
      }
      return best ?? [`${at}: no variant`];
    }
    case "json":
      return isPlain(value) ? [] : [`${at}: not an object`];
  }
}
function guard(shape) {
  return (value) => problemsOf(shape.node, value, "$").length === 0;
}
function schemaOf(node) {
  switch (node.kind) {
    case "string":
      return {
        type: "string",
        ...node.values ? { enum: [...node.values] } : {},
        ...node.min > 0 ? { minLength: node.min } : {},
        maxLength: node.max,
        ...node.pattern ? { pattern: node.pattern } : {}
      };
    case "int":
      return { type: "integer", minimum: node.min, maximum: node.max };
    case "boolean":
      return { type: "boolean" };
    case "const":
      return { const: node.value };
    case "nullable":
      return { anyOf: [schemaOf(node.inner), { type: "null" }] };
    case "list":
      return {
        type: "array",
        items: schemaOf(node.item),
        ...node.min > 0 ? { minItems: node.min } : {},
        maxItems: node.max
      };
    case "record":
      return {
        type: "object",
        propertyNames: { minLength: 1, maxLength: node.keyMax },
        additionalProperties: schemaOf(node.value),
        maxProperties: node.max
      };
    case "object": {
      const properties = {};
      for (const [name, field] of Object.entries(node.fields))
        properties[name] = schemaOf(field);
      const required = Object.keys(node.fields).filter((name) => !node.optional.includes(name));
      return {
        type: "object",
        properties,
        ...required.length ? { required } : {},
        additionalProperties: false
      };
    }
    case "union":
      return { oneOf: Object.values(node.variants).map(schemaOf) };
    case "alt":
      return { oneOf: node.variants.map(schemaOf) };
    case "json":
      return { type: "object" };
  }
}
function jsonSchemaOf(shape, title) {
  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title,
    ...schemaOf(shape.node)
  };
}
var MOBILE_LIMITS = {
  requestBytes: 64 * 1024,
  frameBytes: 1024 * 1024,
  subscriptions: 8,
  snapshotTurns: 200,
  turnTextChars: 32 * 1024,
  boardCards: 50,
  devices: 5,
  answers: 8,
  answerChars: 2000,
  summaryChars: 300,
  previewChars: 2000,
  deviceNameChars: 60
};
var idShape = str(200, { min: 1 });
var UUID = /^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;
var uuidShape = str(36, { min: 36, pattern: UUID });
var clientIdShape = uuidShape;
var isoShape = str(32, {
  min: 20,
  pattern: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?Z$/
});
function b64url(length) {
  return str(length, {
    min: length,
    pattern: new RegExp(`^[A-Za-z0-9_-]{${length}}$`)
  });
}
var randomIdShape = b64url(22);
var nameShape = str(64, {
  min: 1,
  pattern: /^[a-z][a-z0-9._-]*$/
});
var countShape = int(0, 1e6);
var epochSecondsShape = int(0, 99999999999);
var epochIdShape = str(32, {
  min: 8,
  pattern: /^[A-Za-z0-9_-]+$/
});
var laneViewShape = obj({
  key: str(80, { min: 1 }),
  name: str(80, { min: 1 }),
  role: nullable(oneOf(COLUMN_ROLES)),
  count: countShape
});
var isLaneView = guard(laneViewShape);
var cardViewFields = {
  id: idShape,
  taskId: nullable(str(40)),
  title: str(300),
  lane: str(80, { min: 1 }),
  category: nullable(str(80)),
  priority: nullable(oneOf(PRIORITIES)),
  progress: obj({ done: countShape, total: countShape }),
  updatedAt: nullable(isoShape)
};
var cardViewShape = obj(cardViewFields);
var isCardView = guard(cardViewShape);
var boardViewShape = obj({
  project: idShape,
  lanes: list(laneViewShape, 30),
  cards: list(cardViewShape, MOBILE_LIMITS.boardCards),
  nextCursor: nullable(str(200))
});
var isBoardView = guard(boardViewShape);
var cardDetailViewShape = obj({
  ...cardViewFields,
  body: str(16 * 1024),
  checklist: list(obj({
    section: oneOf(CHECKLIST_SECTIONS),
    text: str(500),
    checked: bool()
  }), 200),
  latestCheckpoint: nullable(obj({ at: isoShape, text: str(2000) }))
});
var isCardDetailView = guard(cardDetailViewShape);
var SCOPES = [
  "sessions:read",
  "sessions:write",
  "permissions:answer",
  "assistant:chat",
  "board:read"
];
var scopeShape = oneOf(SCOPES);
var deviceKeyShape = obj({
  kty: lit("EC"),
  crv: lit("P-256"),
  x: b64url(43),
  y: b64url(43)
});
var isDeviceKey = guard(deviceKeyShape);
var deviceIdShape = randomIdShape;
var deviceViewShape = obj({
  id: deviceIdShape,
  name: str(MOBILE_LIMITS.deviceNameChars, { min: 1 }),
  scopes: list(scopeShape, SCOPES.length),
  projects: list(idShape, 200),
  createdAt: isoShape,
  lastSeenAt: nullable(isoShape)
});
var isDeviceView = guard(deviceViewShape);
var questionViewShape = obj({
  question: str(MOBILE_LIMITS.answerChars, { min: 1 }),
  header: str(100),
  options: list(obj({ label: str(200), description: str(500) }), 20),
  multiSelect: bool()
});
var isQuestionView = guard(questionViewShape);
var gitAddPreviewShape = obj({
  all: bool(),
  files: list(obj({
    path: str(500),
    state: oneOf(["modified", "new", "binary", "none"]),
    additions: countShape,
    deletions: countShape
  }), 50),
  more: countShape
});
var permissionCardViewShape = obj({
  requestId: idShape,
  project: idShape,
  conversation: idShape,
  tool: str(80, { min: 1 }),
  preview: str(MOBILE_LIMITS.previewChars),
  truncated: bool(),
  gitAdd: opt(list(gitAddPreviewShape, 8)),
  questions: nullable(list(questionViewShape, MOBILE_LIMITS.answers)),
  askedAt: isoShape,
  managed: bool()
});
var isPermissionCardView = guard(permissionCardViewShape);
var PERMISSION_DECISIONS = ["allow_once", "deny"];
var permissionAnswerRequestShape = obj({
  clientId: clientIdShape,
  project: idShape,
  conversation: idShape,
  requestId: idShape,
  decision: oneOf(PERMISSION_DECISIONS),
  message: opt(str(1000)),
  answers: opt(record(str(MOBILE_LIMITS.answerChars), MOBILE_LIMITS.answers, MOBILE_LIMITS.answerChars))
});
var isPermissionAnswerRequest = guard(permissionAnswerRequestShape);
var ERROR_CODES = [
  "unauthorized",
  "forbidden_scope",
  "rate_limited",
  "gone",
  "managed",
  "worker",
  "terminal",
  "not_ready",
  "invalid",
  "unsupported_capability",
  "unsupported_method",
  "revoked",
  "too_large",
  "internal",
  "busy"
];
var errorBodyShape = obj({
  code: oneOf(ERROR_CODES),
  message: str(200),
  retryable: bool()
});
var isErrorBody = guard(errorBodyShape);
var frameIdShape = str(64, { min: 1, pattern: /^[A-Za-z0-9_-]+$/ });
var subscriptionIdShape = str(64, {
  min: 1,
  pattern: /^[A-Za-z0-9_-]+$/
});
var compactJwsShape = str(2048, {
  min: 5,
  pattern: /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/
});
var mobileEnvelopeShape = union("type", {
  request: obj({
    type: lit("request"),
    id: frameIdShape,
    method: nameShape,
    params: json(),
    proof: opt(compactJwsShape)
  }),
  response: alt(obj({
    type: lit("response"),
    id: frameIdShape,
    ok: lit(true),
    result: json()
  }), obj({
    type: lit("response"),
    id: frameIdShape,
    ok: lit(false),
    error: errorBodyShape
  })),
  event: obj({
    type: lit("event"),
    event: nameShape,
    sub: opt(subscriptionIdShape),
    seq: opt(int(1, Number.MAX_SAFE_INTEGER)),
    data: json()
  })
});
var isMobileEnvelope = guard(mobileEnvelopeShape);
var capabilityListShape = list(nameShape, 64);
var clientInfoShape = obj({
  app: str(40, { min: 1 }),
  build: str(40, { min: 1 }),
  platform: str(20, { min: 1 })
});
var helloShape = obj({
  clientId: clientIdShape,
  client: clientInfoShape,
  protocol: int(1, 1000),
  capabilities: capabilityListShape
});
var isHello = guard(helloShape);
var helloLimitsShape = obj({
  requestBytes: int(1, 1 << 30),
  frameBytes: int(1, 1 << 30),
  subscriptions: int(1, 1000),
  snapshotTurns: int(1, 1e5),
  turnTextChars: int(1, 1e7),
  boardCards: int(1, 1e4)
});
var desktopInfoShape = obj({
  id: randomIdShape,
  name: str(80, { min: 1 }),
  version: str(40, { min: 1 })
});
var helloResultShape = obj({
  protocol: int(1, 1000),
  epoch: epochIdShape,
  serverTime: isoShape,
  desktop: desktopInfoShape,
  capabilities: capabilityListShape,
  device: deviceViewShape,
  limits: helloLimitsShape
});
var isHelloResult = guard(helloResultShape);
var publicHelloShape = obj({
  protocol: int(1, 1000),
  capabilities: capabilityListShape,
  desktopId: randomIdShape,
  pairingOpen: bool(),
  nonce: str(43, { min: 43, pattern: /^[A-Za-z0-9_-]{43}$/ })
});
var isPublicHello = guard(publicHelloShape);
var pingResultShape = obj({ serverTime: isoShape });
var SESSION_STATUSES = [
  "working",
  "waiting",
  "idle",
  "failed",
  "terminal"
];
var sessionStatusShape = oneOf(SESSION_STATUSES);
var projectItemShape = obj({
  id: idShape,
  name: str(120, { min: 1 }),
  waitingCount: countShape
});
var isProjectItem = guard(projectItemShape);
var sessionItemShape = obj({
  conversation: idShape,
  project: idShape,
  title: str(200),
  agent: str(32, { min: 1 }),
  model: str(80),
  status: sessionStatusShape,
  updatedAt: isoShape,
  managed: bool(),
  waitingCount: countShape
});
var isSessionItem = guard(sessionItemShape);
var ENGINE_STATES = [
  "idle",
  "starting",
  "running",
  "terminal",
  "error"
];
var engineStateViewShape = obj({
  state: oneOf(ENGINE_STATES),
  queued: int(0, 1000),
  paused: bool()
});
var isEngineStateView = guard(engineStateViewShape);
var turnViewShape = obj({
  id: idShape,
  role: oneOf(["user", "assistant"]),
  text: str(MOBILE_LIMITS.turnTextChars),
  truncated: bool(),
  tools: list(obj({ tool: str(80), summary: str(300) }), 100),
  at: nullable(isoShape)
});
var isTurnView = guard(turnViewShape);
var transcriptSnapshotShape = obj({
  epoch: epochIdShape,
  seq: int(0, Number.MAX_SAFE_INTEGER),
  turns: list(turnViewShape, MOBILE_LIMITS.snapshotTurns),
  windowStart: int(0, 1e7),
  earlier: bool(),
  engine: engineStateViewShape,
  cards: list(permissionCardViewShape, MOBILE_LIMITS.answers)
});
var isTranscriptSnapshot = guard(transcriptSnapshotShape);
var transcriptEventShape = union("kind", {
  turn: obj({ kind: lit("turn"), turn: turnViewShape }),
  delta: obj({
    kind: lit("delta"),
    text: str(MOBILE_LIMITS.turnTextChars, { min: 1 })
  }),
  state: obj({ kind: lit("state"), engine: engineStateViewShape }),
  moved: obj({ kind: lit("moved") })
});
var isTranscriptEvent = guard(transcriptEventShape);
var sequencedEventShape = obj({
  seq: int(1, Number.MAX_SAFE_INTEGER),
  event: transcriptEventShape
});
var SEND_STATES = ["sent", "denied", "expired", "failed"];
var CLOSING_REASONS = [
  "shutdown",
  "restart",
  "address_changed",
  "revoked",
  "kill_switch",
  "reauth",
  "replaced"
];
var permissionEventShape = obj({
  card: permissionCardViewShape
});
var permissionDoneEventShape = obj({
  project: idShape,
  conversation: idShape,
  requestId: idShape
});
var needsEventShape = obj({
  count: int(0, 1e6)
});
var endpointChangedEventShape = obj({
  port: int(1, 65535)
});
var assistantWrappedEventShape = alt(obj({
  clientId: clientIdShape,
  conversation: idShape,
  previous: idShape,
  summary: str(MOBILE_LIMITS.turnTextChars, { min: 1 })
}), obj({ clientId: clientIdShape, error: errorBodyShape }));
var sendStateEventShape = obj({
  sendId: idShape,
  project: idShape,
  conversation: idShape,
  state: oneOf(SEND_STATES)
});
var closingEventShape = obj({
  reason: oneOf(CLOSING_REASONS)
});
var isPermissionEvent = guard(permissionEventShape);
var isPermissionDoneEvent = guard(permissionDoneEventShape);
var isNeedsEvent = guard(needsEventShape);
var isEndpointChangedEvent = guard(endpointChangedEventShape);
var isClosingEvent = guard(closingEventShape);
var isAssistantWrappedEvent = guard(assistantWrappedEventShape);
var isSendStateEvent = guard(sendStateEventShape);
var assistantMessageShape = turnViewShape;
var isAssistantMessage = guard(assistantMessageShape);
var needsItemShape = union("kind", {
  permission: obj({ kind: lit("permission"), card: permissionCardViewShape }),
  session_waiting: obj({
    kind: lit("session_waiting"),
    project: idShape,
    conversation: idShape,
    title: str(200),
    since: isoShape
  })
});
var isNeedsItem = guard(needsItemShape);
var keyOnlyShape = obj({ clientId: clientIdShape });
var emptyResultShape = obj({});
var assistantSummaryShape = str(MOBILE_LIMITS.turnTextChars, {
  min: 1
});
var cursorShape = str(200, { min: 1 });
var MOBILE_METHODS = {
  hello: {
    scope: null,
    capability: "core",
    proof: false,
    params: helloShape,
    result: helloResultShape
  },
  ping: {
    scope: null,
    capability: "core",
    proof: false,
    params: keyOnlyShape,
    result: pingResultShape
  },
  "projects.list": {
    scope: "sessions:read",
    capability: "sessions.read",
    proof: false,
    params: keyOnlyShape,
    result: obj({ projects: list(projectItemShape, 200) })
  },
  "sessions.list": {
    scope: "sessions:read",
    capability: "sessions.read",
    proof: false,
    params: obj({
      clientId: clientIdShape,
      project: idShape,
      cursor: opt(cursorShape)
    }),
    result: obj({
      items: list(sessionItemShape, 100),
      nextCursor: nullable(cursorShape)
    })
  },
  "sessions.subscribe": {
    scope: "sessions:read",
    capability: "sessions.read",
    proof: false,
    params: obj({
      clientId: clientIdShape,
      project: idShape,
      conversation: idShape,
      after: opt(int(0, Number.MAX_SAFE_INTEGER))
    }),
    result: alt(obj({
      subscription: subscriptionIdShape,
      epoch: epochIdShape,
      seq: int(0, Number.MAX_SAFE_INTEGER),
      events: list(sequencedEventShape, 1000),
      snapshot: lit(null)
    }), obj({
      subscription: subscriptionIdShape,
      epoch: epochIdShape,
      seq: int(0, Number.MAX_SAFE_INTEGER),
      events: lit(null),
      snapshot: transcriptSnapshotShape
    }))
  },
  "sessions.unsubscribe": {
    scope: "sessions:read",
    capability: "sessions.read",
    proof: false,
    params: obj({ clientId: clientIdShape, subscription: subscriptionIdShape }),
    result: emptyResultShape
  },
  "sessions.earlier": {
    scope: "sessions:read",
    capability: "sessions.read",
    proof: false,
    params: obj({
      clientId: clientIdShape,
      project: idShape,
      conversation: idShape,
      before: idShape,
      limit: int(1, 50)
    }),
    result: obj({
      turns: list(turnViewShape, 50),
      earlier: bool()
    })
  },
  "sessions.send": {
    scope: "sessions:write",
    capability: "sessions.send",
    proof: true,
    params: obj({
      clientId: clientIdShape,
      project: idShape,
      conversation: idShape,
      text: str(16000, { min: 1 })
    }),
    result: obj({
      engine: engineStateViewShape,
      held: bool(),
      sendId: opt(idShape)
    })
  },
  "sessions.stop": {
    scope: "sessions:write",
    capability: "sessions.stop",
    proof: true,
    params: obj({
      clientId: clientIdShape,
      project: idShape,
      conversation: idShape
    }),
    result: emptyResultShape
  },
  "permission.answer": {
    scope: "permissions:answer",
    capability: "permissions.answer",
    proof: true,
    params: permissionAnswerRequestShape,
    result: emptyResultShape
  },
  "needs.list": {
    scope: "sessions:read",
    capability: "needs",
    proof: false,
    params: keyOnlyShape,
    result: obj({ items: list(needsItemShape, 200) })
  },
  "assistant.open": {
    scope: "assistant:chat",
    capability: "assistant",
    proof: false,
    params: obj({ clientId: clientIdShape, project: idShape }),
    result: obj({ conversation: idShape })
  },
  "assistant.start": {
    scope: "assistant:chat",
    capability: "assistant.start",
    proof: true,
    params: obj({ clientId: clientIdShape, project: idShape }),
    result: obj({ conversation: idShape, created: bool() })
  },
  "assistant.clear": {
    scope: "assistant:chat",
    capability: "assistant.clear",
    proof: true,
    params: obj({ clientId: clientIdShape, project: idShape }),
    result: obj({ conversation: idShape, previous: idShape })
  },
  "assistant.wrapup": {
    scope: "assistant:chat",
    capability: "assistant.wrapup",
    proof: true,
    params: obj({ clientId: clientIdShape, project: idShape }),
    result: union("state", {
      running: obj({ state: lit("running") }),
      done: obj({
        state: lit("done"),
        conversation: idShape,
        previous: idShape,
        summary: assistantSummaryShape
      })
    })
  },
  "board.view": {
    scope: "board:read",
    capability: "board.read",
    proof: false,
    params: obj({
      clientId: clientIdShape,
      project: idShape,
      lane: opt(str(80, { min: 1 })),
      cursor: opt(cursorShape)
    }),
    result: boardViewShape
  },
  "board.card": {
    scope: "board:read",
    capability: "board.read",
    proof: false,
    params: obj({
      clientId: clientIdShape,
      project: idShape,
      card: idShape
    }),
    result: cardDetailViewShape
  },
  "device.revoke": {
    scope: null,
    capability: "device.revoke",
    proof: true,
    params: keyOnlyShape,
    result: emptyResultShape
  }
};
var MOBILE_METHOD_NAMES = Object.keys(MOBILE_METHODS);
var PAIRING_SECRET_PATTERN = /^[A-Z2-7]{26}$/;
var hostShape = str(255, { min: 1, pattern: /^[A-Za-z0-9.:_-]+$/ });
var pairingLinkShape = obj({
  version: int(1, 1000),
  host: hostShape,
  port: int(1, 65535),
  name: opt(str(255, { min: 1, pattern: /^[A-Za-z0-9._-]+$/ })),
  codeId: randomIdShape,
  secret: str(26, { min: 26, pattern: PAIRING_SECRET_PATTERN }),
  pin: b64url(43),
  desktopId: randomIdShape
});
var isPairingLink = guard(pairingLinkShape);
var pairRequestShape = obj({
  clientId: clientIdShape,
  codeId: randomIdShape,
  secret: str(26, { min: 26, pattern: PAIRING_SECRET_PATTERN }),
  deviceName: str(MOBILE_LIMITS.deviceNameChars, { min: 1 }),
  devicePublicKey: deviceKeyShape,
  nonce: b64url(43),
  signature: b64url(86)
});
var isPairRequest = guard(pairRequestShape);
var pairResultShape = obj({
  device: deviceViewShape,
  desktop: desktopInfoShape,
  capabilities: list(nameShape, 64),
  serverTime: isoShape
});
var isPairResult = guard(pairResultShape);
var TICKET_TTL_SECONDS = 60;
var ticketRequestProofShape = obj({
  header: obj({
    alg: lit("ES256"),
    typ: lit("lw-ticket+jwt"),
    kid: deviceIdShape
  }),
  payload: obj({
    htm: lit("POST"),
    htu: lit("/v1/ticket"),
    iat: epochSecondsShape,
    jti: randomIdShape,
    did: deviceIdShape,
    jkt: b64url(43)
  })
});
var isTicketRequestProof = guard(ticketRequestProofShape);
var ticketResultShape = obj({
  ticket: b64url(43),
  ttl: int(1, TICKET_TTL_SECONDS),
  expiresAt: isoShape
});
var isTicketResult = guard(ticketResultShape);
var commandProofShape = obj({
  header: obj({
    alg: lit("ES256"),
    typ: lit("lw-command+jwt"),
    kid: deviceIdShape
  }),
  payload: obj({
    htm: lit("WS"),
    htu: lit("/v1/socket"),
    iat: epochSecondsShape,
    jti: randomIdShape,
    did: deviceIdShape,
    jkt: b64url(43),
    method: str(64, { min: 1 }),
    cid: clientIdShape,
    ph: b64url(43)
  })
});
var isCommandProof = guard(commandProofShape);
function stem(method) {
  return method.split(/[._]/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
}
var named = {
  MobileEnvelope: mobileEnvelopeShape,
  ErrorBody: errorBodyShape,
  Hello: helloShape,
  HelloResult: helloResultShape,
  PublicHello: publicHelloShape,
  PingResult: pingResultShape,
  PairingLink: pairingLinkShape,
  PairRequest: pairRequestShape,
  PairResult: pairResultShape,
  DeviceKey: deviceKeyShape,
  DeviceView: deviceViewShape,
  TicketRequestProof: ticketRequestProofShape,
  TicketResult: ticketResultShape,
  CommandProof: commandProofShape,
  ProjectItem: projectItemShape,
  SessionItem: sessionItemShape,
  EngineStateView: engineStateViewShape,
  TurnView: turnViewShape,
  TranscriptSnapshot: transcriptSnapshotShape,
  TranscriptEvent: transcriptEventShape,
  SequencedEvent: sequencedEventShape,
  QuestionView: questionViewShape,
  GitAddPreview: gitAddPreviewShape,
  PermissionCardView: permissionCardViewShape,
  PermissionAnswerRequest: permissionAnswerRequestShape,
  AssistantMessage: assistantMessageShape,
  NeedsItem: needsItemShape,
  LaneView: laneViewShape,
  CardView: cardViewShape,
  BoardView: boardViewShape,
  CardDetailView: cardDetailViewShape,
  PermissionEvent: permissionEventShape,
  PermissionDoneEvent: permissionDoneEventShape,
  NeedsEvent: needsEventShape,
  EndpointChangedEvent: endpointChangedEventShape,
  ClosingEvent: closingEventShape,
  AssistantWrappedEvent: assistantWrappedEventShape,
  SendStateEvent: sendStateEventShape
};
var all = { ...named };
for (const method of Object.keys(MOBILE_METHODS)) {
  all[`${stem(method)}Params`] = MOBILE_METHODS[method].params;
  all[`${stem(method)}Result`] = MOBILE_METHODS[method].result;
}
var MOBILE_SHAPES = all;
var MOBILE_SCHEMAS = Object.fromEntries(Object.entries(MOBILE_SHAPES).map(([name, shape]) => [
  name,
  jsonSchemaOf(shape, name)
]));
var SECRET_FLAG = /(--(?:password|passwd|pass|token|api-key|apikey|secret|client-secret|access-token|auth-token)(?:=|\s+))(["']?)(?!-)(?!\[REDACTED|••••)[^\s"']+/gi;
var SECRET_NAME = "[A-Za-z0-9_]*(?:api[_-]?key|secret|passw(?:or)?d|pwd|passphrase|token|credential|private[_-]?key|access[_-]?key|auth[_-]?key)[A-Za-z0-9_]*";
var SECRET_NAME_ANY_CASE = anyCase(SECRET_NAME);
var SKIP = "(?!\\[REDACTED|••••)";
var END = `(?=[\\s"',;)}\\]]|$)`;
var VALUE = `[^\\s"',;)}\\]]+`;
var QUOTED_ASSIGNMENT = new RegExp(`\\b(${SECRET_NAME})(["']?\\s*[:=]\\s*)(["'\`])${SKIP}[^"'\`\\n]{4,}`, "gi");
var ENV_SECRET_PART = "(?:[A-Z0-9]*(?:API_?KEY|SECRET|PASSW(?:OR)?D|PWD|PASSPHRASE|TOKEN|CREDENTIAL|PRIVATE_?KEY|ACCESS_?KEY|AUTH_?KEY)[A-Z0-9]*|PASS)";
var ENV_NAME = `(?:[A-Z0-9]+_){0,8}${ENV_SECRET_PART}(?:_[A-Z0-9]+){0,8}`;
var NOT_ENV_REF = "(?!\\$[A-Z_][A-Z0-9_]*(?![A-Za-z0-9_])|\\$\\{(?![^}\\s]*[-=])[^}\\s]*\\}(?!\\S)|\\$\\()";
var ENV_VALUE = "[^\\s\"'`]+";
var ENV_ASSIGNMENT = new RegExp(`(?<![A-Za-z0-9_])(${ENV_NAME})(=)${SKIP}${NOT_ENV_REF}${ENV_VALUE}`, "g");
var SPACED_ENV_CODE = [
  `(?:string|number|boolean|any|unknown|never|undefined|null|true|false)${END}`,
  "[A-Za-z_$][\\w$]*\\s*\\(",
  `[a-z_$][A-Za-z_$]*(?:\\.[A-Za-z_$][A-Za-z_$]*)+${END}`
].join("|");
var SPACED_ENV_ASSIGNMENT = new RegExp(`(?<![A-Za-z0-9_])(${ENV_NAME})([ \\t]*:[ \\t]*|[ \\t]+=[ \\t]*|=[ \\t]+)${SKIP}${NOT_ENV_REF}(?!${SPACED_ENV_CODE})${ENV_VALUE}`, "g");
var EXPORT_ASSIGNMENT = new RegExp(`(\\bexport\\s+${SECRET_NAME_ANY_CASE})(=)${SKIP}${NOT_ENV_REF}${ENV_VALUE}`, "g");
var TYPED_NAME = `(?:Uint8|Uint8Clamped|Int8|Uint16|Int16|Uint32|Int32|Float16|Float32|Float64|BigInt64|BigUint64)Array${END}`;
var MIXED = `(?=[^\\s"',;)}\\]]*[A-Za-z])(?=[^\\s"',;)}\\]]*\\d)`;
function codeValue(numbers) {
  const plain = [
    `(?:string|number|boolean|any|unknown|never|object|bigint|symbol|void|null|undefined|true|false)${END}`,
    `[A-Z][A-Za-z0-9_]*(?:${END}|[[|])`,
    ...numbers ? [`-?\\d[\\d_.]*${END}`] : [],
    "[A-Za-z_$][\\w$]*\\s*[.[]",
    `[a-z_][a-z0-9_]*[A-Z][\\w$]*${END}`,
    "\\$"
  ].join("|");
  return `[{[]|[A-Za-z_$][\\w$]*\\s*[(<]|${TYPED_NAME}|(?!${MIXED})(?:${plain})`;
}
var GLUED_KEY_ASSIGNMENT = new RegExp(`\\b(${SECRET_NAME_ANY_CASE})(=)${SKIP}(?=[A-Za-z_-]*[a-z])(?=[A-Za-z_-]*[A-Z])[A-Za-z_-]{24,}${END}`, "g");
var PASSWORD_NAME = anyCase("(?:[A-Za-z0-9_]*(?:secret|passw(?:or)?d|pwd|passphrase)[A-Za-z0-9_]*|(?:[A-Za-z0-9]+_){0,8}pass)");
var PASSWORD_ASSIGNMENT = new RegExp(`\\b(${PASSWORD_NAME})(["']?[ \\t]*[:=][ \\t]*)${SKIP}(?!${codeValue(false)})${VALUE}`, "g");
var CODE_ASSIGNMENT = new RegExp(`\\b(${SECRET_NAME_ANY_CASE})(["']?[ \\t]*[:=][ \\t]*)${SKIP}(?!${codeValue(true)})${VALUE}`, "g");
function buildSecretRules(tokens) {
  const S = tokens.secret;
  const K = tokens.key ?? S;
  const J = tokens.jwt ?? S;
  const P = tokens.pemPrefix ?? `${S} $1`;
  return [
    [/-----BEGIN ([A-Z0-9 ]+)-----[\s\S]*?(?:-----END \1-----|$)/g, P],
    [/\blw_(?:reg|mch|dev|code)_[A-Za-z0-9_-]+/g, K],
    [/\b(?:sk|rk|pk)_(?:live|test)_[A-Za-z0-9]{10,}/g, K],
    [/\bwhsec_[A-Za-z0-9]{16,}/g, K],
    [
      /\b(?:sk|pk|rk)-(?:ant-|proj-|live-|test-|svcacct-|admin-)?[A-Za-z0-9_-]{16,}/g,
      K
    ],
    [/\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}/g, K],
    [/\bgithub_pat_[A-Za-z0-9_]{20,}/g, K],
    [/\bgl(?:pat|dt|rt|ptt|cbt|imt|oas|soat|ft|agent)-[A-Za-z0-9_-]{16,}/g, K],
    [/\bnpm_[A-Za-z0-9]{20,}/g, K],
    [/\bhf_[A-Za-z0-9]{20,}/g, K],
    [/\bpypi-[A-Za-z0-9_-]{30,}/g, K],
    [/\bxox[abposre]-[A-Za-z0-9-]{10,}/g, K],
    [/\bxapp-[A-Za-z0-9-]{10,}/g, K],
    [/\bhooks\.slack\.com\/services\/[A-Za-z0-9/_-]+/g, `hooks.slack.com/${S}`],
    [/\b(?:AKIA|ASIA|ABIA|ACCA)[A-Z0-9]{16}\b/g, K],
    [/\bAIza[0-9A-Za-z_-]{30,}/g, K],
    [/\bya29\.[A-Za-z0-9_-]{20,}/g, K],
    [/\bSG\.[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{16,}/g, K],
    [/\bvc[piarkc]_[A-Za-z0-9]{20,}/g, K],
    [/\bsbp_(?:oauth_)?[A-Za-z0-9]{20,}/g, K],
    [/\bsb_secret_[A-Za-z0-9_-]{16,}/g, K],
    [/\bcf(?:ut|k|at)_[A-Za-z0-9]{20,}/g, K],
    [/\blin_(?:api|oauth)_[A-Za-z0-9]{30,}/g, K],
    [/\b(?:ntn|secret)_[A-Za-z0-9]{30,}/g, K],
    [/\bgsk_[A-Za-z0-9]{40,}/g, K],
    [/\bdckr_(?:pat|oat)_[A-Za-z0-9_-]{20,}/g, K],
    [/\bdo[por]_v1_[a-f0-9]{40,}/g, K],
    [/\bshp(?:at|ss|ca|pa)_[a-f0-9]{32}/g, K],
    [/\bsntry[su]_[A-Za-z0-9+/=_-]{40,}/g, K],
    [/\bPMAK-[A-Za-z0-9-]{40,}/g, K],
    [/\bNRAK-[A-Z0-9]{20,}/g, K],
    [/\bdapi[a-f0-9]{32}\b/g, K],
    [/\bSK[a-f0-9]{32}\b/g, K],
    [/\bkey-[a-f0-9]{32}\b/g, K],
    [/\bATATT3[A-Za-z0-9_=-]{40,}/g, K],
    [/(?<![0-9])\d{8,10}:[A-Za-z0-9_-]{35}(?![A-Za-z0-9_-])/g, K],
    [
      /(\bdiscord(?:app)?\.com\/api\/(?:v\d+\/)?webhooks\/)\d+\/[A-Za-z0-9_-]+/gi,
      `$1${S}`
    ],
    [/(\b(?:Set-)?Cookie\s*:\s*)(?!\[REDACTED|••••)[^\r\n"']+/gi, `$1${S}`],
    [/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g, J],
    [
      /\b(Bearer|Basic)\s+(?!\[REDACTED|••••)[A-Za-z0-9._~+/=-]{12,}/gi,
      `$1 ${S}`
    ],
    [
      /(\bAuthorization\s*[:=]\s*["']?(?:[A-Za-z]+\s+)?)(?!\[REDACTED|••••)[^\s"',;]{8,}/gi,
      `$1${S}`
    ],
    [/(\b[a-z][a-z0-9+.-]*:\/\/)[^\s/:@]+:[^\s/@]+@/gi, `$1${S}@`],
    [/(\b[a-z][a-z0-9+.-]*:\/\/)[^\s/:@]{16,}@/gi, `$1${S}@`],
    [/((?:^|\s)(?:-u|--user)(?:=|\s*))(["']?)[^\s"':]+:[^\s"']+/g, `$1$2${S}`],
    [
      /(\b(?:docker|podman|nerdctl|helm)\s+(?:registry\s+)?login\b[^\n]*?\s-p\s*)(["']?)(?!-)[^\s"']+/g,
      `$1$2${S}`
    ],
    [/(\bsshpass\s+(?:-\w+\s+)*?-p\s*)(["']?)(?!-)[^\s"']+/g, `$1$2${S}`],
    [
      /(\b(?:mysql|mysqldump|mysqladmin|mariadb|mariadb-dump)\b[^\n]*?\s-p)(["']?)(?![\s"'-])[^\s"']+/g,
      `$1$2${S}`
    ],
    [SECRET_FLAG, `$1$2${S}`],
    [QUOTED_ASSIGNMENT, `$1$2$3${S}`],
    [ENV_ASSIGNMENT, `$1$2${S}`],
    [SPACED_ENV_ASSIGNMENT, `$1$2${S}`],
    [EXPORT_ASSIGNMENT, `$1$2${S}`],
    [GLUED_KEY_ASSIGNMENT, `$1$2${S}`],
    [PASSWORD_ASSIGNMENT, `$1$2${S}`],
    [CODE_ASSIGNMENT, `$1$2${S}`]
  ];
}
function stripPrivate(text, marker = "") {
  return text.replace(/<private\s*>[\s\S]*?(?:<\/private\s*>|$)/gi, marker);
}
function anyCase(pattern) {
  let out = "";
  let inClass = false;
  for (let i = 0;i < pattern.length; i++) {
    const c = pattern[i];
    if (c === "\\") {
      out += c + (pattern[i + 1] ?? "");
      i++;
    } else if (inClass) {
      if (c === "]")
        inClass = false;
      out += c;
    } else if (c === "[") {
      inClass = true;
      out += c;
    } else if (/[a-z]/i.test(c)) {
      out += `[${c.toLowerCase()}${c.toUpperCase()}]`;
    } else {
      out += c;
    }
  }
  return out;
}
var fill = (n, c = "a") => c.repeat(n);
var join = (...parts) => parts.join("");
var token = (label, value, before = false) => ({
  label,
  text: value,
  redacted: true,
  secret: value,
  before
});
var inLine = (label, text, secret, before = false) => ({ label, text, redacted: true, secret, before });
var plain = (label, text) => ({
  label,
  text,
  redacted: false
});
var REDACT_SAMPLES = [
  token("SendGrid key", join("SG", ".", fill(22, "s"), ".", fill(43, "t"))),
  token("Vercel token", join("vc", "p_", fill(24, "v"))),
  token("Supabase access token", join("sb", "p_", "0123456789abcdef0123456789")),
  token("Supabase secret key", join("sb_", "secret_", fill(30, "s"))),
  token("Cloudflare token", join("cf", "ut_", fill(40, "c"))),
  token("Linear key", join("lin_", "api_", fill(40, "l"))),
  token("Notion token", join("sec", "ret_", fill(43, "n"))),
  token("Groq key", join("gs", "k_", fill(52, "g"))),
  token("Docker Hub token", join("dckr_", "pat_", fill(27, "d"))),
  token("DigitalOcean token", join("do", "p_v1_", fill(64, "0"))),
  token("Telegram bot token", join("123456789", ":", fill(35, "T"))),
  inLine("Discord webhook URL", join("https://discord.com/api/webhooks/", "123456789012345678", "/", fill(60, "d")), join("123456789012345678", "/", fill(60, "d"))),
  inLine("Cookie header", join("Cookie: ", "session=abc123def456ghi789", "; theme=dark"), "abc123def456ghi789"),
  inLine("DB_PWD assignment", join("DB_PWD=", "Zx9kQ2mV7pL3"), "Zx9kQ2mV7pL3"),
  token("GitHub PAT", join("gh", "p_", fill(36)), true),
  token("Anthropic key", join("sk", "-ant-", "api03-", fill(40)), true),
  token("AWS access key id", join("AK", "IA", fill(16, "A")), true),
  inLine("API_KEY assignment", join("API_KEY=", "longvalue1234"), "longvalue1234", true),
  inLine("quoted JSON secret", join('"client_secret": "', "abcdef123", '"'), "abcdef123", true),
  inLine("DB_PASSWORD assignment", join("DB_PASSWORD=", "longvalue1"), "longvalue1", true),
  inLine("a plain-word password", join("DB_PASSWORD=", "correcthorsebattery"), "correcthorsebattery", true),
  inLine("a capitalised password", join("DB_PASSWORD=", "CorrectHorse"), "CorrectHorse", true),
  inLine("a short password", join("DB_PASSWORD=", "abc123"), "abc123", true),
  inLine("a passphrase with dashes", join("SECRET=", "correct-horse-battery-staple"), "correct-horse-battery-staple", true),
  inLine("a default password", join("POSTGRES_PASSWORD=", "postgres"), "=postgres", true),
  inLine("a password with dots", join("ADMIN_PASSWORD=", "my.secret.pass99"), "my.secret.pass99", true),
  inLine("a password with dots and digits", join("DB_PASSWORD=", "Tr0ub4dor.and3x"), "Tr0ub4dor.and3x", true),
  inLine("a password starting with $", join("DB_PASSWORD=", "$ecret99pass"), "$ecret99pass", true),
  inLine("an exported password with brackets", join("export DB_PASSWORD=", "p@ss(word)1234"), "p@ss(word)1234", true),
  inLine("a letters-only API key", join("API_KEY=", "abcdefghijklmnop"), "abcdefghijklmnop", true),
  inLine("a digits-only API token", join("API_TOKEN=", "1234567890123456"), "1234567890123456", true),
  inLine("a YAML password", join("password: ", "correcthorsebattery"), "correcthorsebattery", true),
  inLine("a DB_PASS assignment", join("DB_PASS=", "hunter2secret99"), "hunter2secret99"),
  inLine("a capitalised password with digits", join("password: ", "CorrectHorse99"), "CorrectHorse99", true),
  inLine("a password like a type name", join("password: ", "Password123"), "Password123", true),
  inLine("a camelCase password with digits", join("password: ", "hunterTwo22"), "hunterTwo22", true),
  inLine("a digits-only password", join("password: ", "12345678"), "12345678", true),
  inLine("a dotted password", join("password: ", "my.secret.pass99"), "my.secret.pass99", true),
  inLine("a password starting with a dollar", join("password: ", "$", "ecret99"), join("$", "ecret99"), true),
  inLine("a glued password assignment", join("password=", "Summer2024"), "Summer2024", true),
  inLine("a spaced password assignment", join("password = ", "Summer2024"), "Summer2024", true),
  inLine("a mixed-case token", join("token=", "abcDEF123456"), "abcDEF123456", true),
  inLine("a compose DB_PASSWORD", join("DB_PASSWORD: ", "Summer2024"), "Summer2024", true),
  inLine("a compose POSTGRES_PASSWORD", join("POSTGRES_PASSWORD: ", "Postgres1"), "Postgres1", true),
  inLine("a default inside a reference", join("DB_PASSWORD=", "$", "{X:-hunter2}"), join("$", "{X:-hunter2}"), true),
  inLine("a long mixed-case key glued to =", join("apiKey=", "AbCdEfGhIjKlMnOpQrStUvWx"), "AbCdEfGhIjKlMnOpQrStUvWx", true),
  plain("token from a call", "const token = getToken();"),
  plain("a limit named maxTokens", "maxTokens: 200000,"),
  plain("a password type", "password: string;"),
  plain("a zod schema", "apiKey: z.string(),"),
  plain("a member access", "const apiKey = config.apiKey;"),
  plain("an env reference", "export TOKEN=$GITHUB_TOKEN"),
  plain("a command substitution", "SECRET=$(cat secret.txt)"),
  plain("an optional type", "token?: string | null;"),
  plain("a plain number", "tokenCount = 1048576"),
  plain("prose about a token", "the auth flow and the token refresh"),
  plain("a SKU is not a key", "SKU-12345 and key-value pairs"),
  plain("a clock is not a bot token", "at 12:34:56 on 2026-12-24"),
  plain("a typed array", "token: Uint8Array;"),
  plain("a camelCase variable", "const token = accessToken;"),
  plain("BYPASS is not PASS", "BYPASS=1 COMPASS=north PASSED=true"),
  plain("an exported reference", join("export DB_PASSWORD=", "$", "{DB_PASSWORD}")),
  plain("a generic type", "token: Promise<string>"),
  plain("a union type", "token: string | null"),
  plain("a counting call", "tokens = countTokens(x)"),
  plain("a member access named secret", "const secretName = props.name"),
  plain("a token limit", "tokenLimit=5000"),
  plain("an object type", "type Token = { id: string }"),
  plain("an array literal", "const secrets = [first, second];")
];
var RULES = buildSecretRules({
  secret: "[REDACTED]",
  key: "[REDACTED]",
  jwt: "[REDACTED jwt]",
  pemPrefix: "[REDACTED $1]"
});
var CONTROL_TOOL_LIMITS = {
  TITLE_MAX: 160,
  PROMPT_MAX: 30000,
  FILES_MAX: 64,
  WAIT_MAX_SECONDS: 25,
  AGENT_NAME_MAX: 120,
  READ_LIMIT_MAX: 5,
  READ_LIMIT_DEFAULT: 2,
  READ_CHARS_MIN: 200,
  READ_CHARS_MAX: 6000,
  READ_CHARS_DEFAULT: 1500,
  MEMORY_NOTES_MAX: 8000,
  LEAD_NAME_MAX: 60,
  ROLE_NAME_MAX: 40,
  CHAIN_STEPS_MAX: 8,
  CHAIN_ROUNDS_MAX: 3,
  CHAIN_CHECK_MAX: 500,
  LEAD_INSTRUCTIONS_MAX: 20000,
  LEAD_CONTEXT_FILES_MAX: 20,
  THREAD_READ_LIMIT_MAX: 20,
  THREAD_READ_TURN_CHARS: 4000,
  SUMMARY_MAX: 120,
  MESSAGES_PER_HOUR: 20,
  LOOP_MINUTES_MIN: 5,
  LOOP_MINUTES_MAX: 1440,
  ADOPT_NOTE_MAX: 500
};
var L = CONTROL_TOOL_LIMITS;
var SUMMARY = {
  type: "string",
  description: `A few words on what is asked, at most ${L.SUMMARY_MAX} characters: the user reads it first, the text folded under it`
};
var WORKER_TEXT = {
  type: "string",
  description: `Instructions for the worker, at most ${L.PROMPT_MAX} characters`
};
var SCOPES2 = {
  type: "string[]",
  description: `The write scope: at most ${L.FILES_MAX} project-relative paths; a directory covers what is under it, ["."] the whole checkout, [] edits no file`
};
var BOARD_ID = {
  type: "string",
  description: "Workspace id of the board, from `list_boards`."
};
var CARD = {
  type: "string",
  description: "Card id or task id, e.g. BE-07"
};
var REPO = {
  type: "string",
  description: "Output of `git remote get-url origin`, unmodified — ssh or https"
};
var PRIORITY = {
  type: "string",
  enum: ["low", "medium", "high"]
};
var ASSIGNEES = {
  type: "object",
  properties: {
    users: { type: "string[]" },
    agents: { type: "string[]" }
  }
};
var streams = (description) => ({
  type: "object[]",
  description,
  properties: {
    key: {
      type: "string",
      description: "W0, W1, … — minted for you if omitted"
    },
    title: { type: "string", description: "One line, e.g. 'MCP tools'" },
    goal: {
      type: "string",
      description: "What the sub-agent must deliver, self-contained: it starts with none of your context"
    },
    role: { type: "string", enum: ["research", "implement", "test"] },
    owns: {
      type: "string[]",
      description: "Repo-relative paths it alone writes; a directory ends in '/'. No globs. Required unless role is research"
    },
    reads: { type: "string[]", description: "Paths it should read first" },
    depends_on: {
      type: "string[]",
      description: "Stream keys that must finish before this one starts"
    },
    isolation: {
      type: "string",
      enum: ["worktree", "shared"],
      description: "worktree (default): its own git worktree. shared: the lead's checkout, for read-only research"
    }
  },
  required: ["title", "goal", "role"]
});
var BOARD_TOOLS = [
  {
    name: "list_boards",
    title: "List boards",
    description: "Every board you can see, with its workspace id and linked repo. Call this FIRST: every other tool needs a `board_id` and there is no default. Pass `repo` (your `git remote get-url origin`, as is) to get only the board(s) linked to the repo you are working in.",
    readOnly: true,
    properties: {
      repo: REPO
    }
  },
  {
    name: "create_board",
    title: "Create a board for this repo",
    description: "Create a new board and link it to the git repo in one step. ONLY after the user chose to create a new board (offered next to the existing ones when list_boards({ repo }) found none) — never on your own initiative. Suggest `owner/name` from the remote as the name. Returns board_id for every other tool.",
    readOnly: false,
    properties: {
      name: {
        type: "string",
        description: "Board name the user agreed to, e.g. `acme/widgets`"
      },
      slug: {
        type: "string",
        description: "Lower-case hyphenated key. Omit to derive it from the name."
      },
      repo: REPO
    },
    required: ["name", "repo"]
  },
  {
    name: "link_repo",
    title: "Link a board to a repo",
    description: "Link a board to a git repo so list_boards({ repo }) finds it. Only call this after the USER has confirmed which board the repo belongs to — never on a guess from the board's name. Owner only. Refuses to replace a different linked repo unless `replace` is true.",
    readOnly: false,
    properties: {
      board_id: BOARD_ID,
      repo: REPO,
      replace: {
        type: "boolean",
        description: "Move the link from the repo it has now. Only when the user asked."
      }
    },
    required: ["board_id", "repo"]
  },
  {
    name: "board_summary",
    title: "Board summary",
    description: "Lane-by-lane counts of live cards, plus the board's categories and tag policy. Read this before creating a card so its category and tags match what the board already uses. `stale` counts in-progress cards no agent has touched for over 2 hours — list_reviews flags which ones.",
    readOnly: true,
    properties: {
      board_id: BOARD_ID
    },
    required: ["board_id"]
  },
  {
    name: "lifecycle_status",
    title: "Lifecycle status",
    description: "What the board is waiting on: cards whose decisions are not all ticked (waiting), cards cleared to start (ready), cards being worked (in flight), and cards waiting for a human to review (review). Call this to pick up work rather than guessing from a list.",
    readOnly: true,
    properties: {
      board_id: BOARD_ID
    },
    required: ["board_id"]
  },
  {
    name: "list_reviews",
    title: "List cards",
    description: "Cards on a board, in the order the board draws them. By default one short row per card (id, taskId, title, columnKey, categoryKey, tags, priority, checklistProgress, stale, updatedAt): use it to find or pick a card, then get_review the one you need. Pass `include_body: true` only when you must read every card's body and checklist in one call (long). Pass `query` to search title, body and checklist (archived cards only with include_archived); each row then carries a short `match` snippet. Filter by lane, category, tag or priority. Archived cards are excluded unless asked for. Each card's `stale` is `{ since, lastAgent }` for in-progress work no agent has touched for over 2 hours, else null.",
    readOnly: true,
    properties: {
      board_id: BOARD_ID,
      column: {
        type: "string",
        description: "Lane key, e.g. todo | processing | done"
      },
      category: { type: "string", description: "Category key, e.g. backend" },
      tag: { type: "string" },
      priority: PRIORITY,
      task_id: {
        type: "string",
        description: "Exact task id such as BE-07 — matched on the field, not the title"
      },
      query: {
        type: "string",
        description: "Text to find in a card's title, body or checklist; rows then carry `match`"
      },
      include_body: {
        type: "boolean",
        description: "Return each card in full (body, checklist, streams) instead of a short row"
      },
      include_archived: { type: "boolean" },
      limit: { type: "integer", minimum: 1, maximum: 200 }
    },
    required: ["board_id"]
  },
  {
    name: "get_review",
    title: "Get a card",
    description: "One card with its checklist, tags, assignees, links and `streams`, plus the latest `checkpoint` another agent left on it (or null) and `dispatch` — the card's run plan, `{ waves, briefs }`, or null when it has no streams. With a dispatch you are the lead: run it wave by wave, handing each stream's sub-agent its brief verbatim. `item.stale` is `{ since, lastAgent }` when the card sits in progress with no agent activity for over 2 hours (or null): resume it from its checkpoint. `card` takes either the card's id or its task id (e.g. BE-07). Without `sections` and `items` the answer is the whole card: do that when you start or resume a card, so no decision, verify item or checkpoint is missed. To re-read only a part (e.g. one box's text before ticking it), pass `sections` (any of body, decisions, verify, checkpoint, dispatch) and/or `items` (checklist keys, e.g. [\"D3\"]): the answer is then `card` (id, taskId, columnKey, revision) and just those parts.",
    readOnly: true,
    properties: {
      board_id: BOARD_ID,
      card: CARD,
      sections: {
        type: "string[]",
        description: "Only these parts of the card: body | decisions | verify | checkpoint | dispatch. Omit for the whole card"
      },
      items: {
        type: "string[]",
        description: 'Only these checklist items, by key, e.g. ["D3", "V2"]. Omit for the whole card'
      }
    },
    required: ["board_id", "card"]
  },
  {
    name: "create_review",
    title: "Create a card",
    description: "Open a new card on a board. Setting `category` also mints the card's permanent task id (BE-07 and so on), so pass it unless you mean to leave the card unfiled. Split a card into `streams` only when it touches two or more independent write areas (e.g. db + mcp + desktop); a 1–2 file card has none. Shared files (types, schema, contracts) go in a W0 stream the others depend on. At most 4 streams can run in one wave, no two streams that run together may own the same path, and every stream needs at least one verify item tagged with its key (`checklist[].stream`). Untagged verify items are the lead's: gate, build, e2e. Isolation defaults to worktree. Answers with the card in one line (including its minted taskId), not the whole card: get_review has the rest.",
    readOnly: false,
    properties: {
      board_id: BOARD_ID,
      title: { type: "string" },
      body: { type: "string", description: "Markdown body of the card" },
      type: { type: "string", enum: ["epic", "issue", "task"] },
      column: {
        type: "string",
        description: "Lane key; defaults to the board's start lane"
      },
      category: {
        type: "string",
        description: "Category key — this is what mints the task id"
      },
      priority: PRIORITY,
      tags: {
        type: "string[]",
        description: "Reuse the board's existing tags"
      },
      assignees: ASSIGNEES,
      checklist: {
        type: "object[]",
        properties: {
          section: { type: "string", enum: ["decisions", "verify"] },
          text: { type: "string" },
          key: {
            type: "string",
            description: "Stable id like D1 — minted for you if omitted"
          },
          checked: { type: "boolean" },
          group: {
            type: "string",
            description: "Same value on 2+ items makes them a 'pick ONE' group"
          },
          note: { type: "string" },
          stream: {
            type: "string",
            description: "Verify items only: the stream key (W1…) this item proves. Each stream needs one"
          }
        },
        required: ["section", "text"]
      },
      streams: streams("Sub-agent jobs a lead runs in waves (BE-19). Omit for a card one agent works end to end"),
      parent_id: { type: "string" }
    },
    required: ["board_id", "title"]
  },
  {
    name: "update_review",
    title: "Update a card",
    description: "Patch a card's title, body, priority, tags, assignees, category or streams. Omitted fields are left alone; `tags`, `assignees` and `streams` replace what is there (`streams: []` clears the plan). Streams are checked against the card's checklist: each one needs a verify item tagged with its key — tag them in the same call with `checklist_streams`, or one at a time with toggle_item's `stream`. Use set_status to move a card between lanes. Split a card into `streams` only when it touches two or more independent write areas (e.g. db + mcp + desktop); a 1–2 file card has none. Shared files (types, schema, contracts) go in a W0 stream the others depend on. At most 4 streams can run in one wave, no two streams that run together may own the same path, and every stream needs at least one verify item tagged with its key (`checklist[].stream`). Untagged verify items are the lead's: gate, build, e2e. Isolation defaults to worktree. Answers with the card in one line, not the whole card: get_review has the rest.",
    readOnly: false,
    properties: {
      board_id: BOARD_ID,
      card: CARD,
      title: { type: "string" },
      body: { type: "string" },
      priority: PRIORITY,
      tags: { type: "string[]", description: "Replaces the tag list" },
      category: {
        type: "string",
        description: "Setting this on a card with no task id yet mints one"
      },
      assignees: ASSIGNEES,
      streams: streams("Replaces the whole stream list; pass expected_revision so a concurrent edit is not lost"),
      checklist_streams: {
        type: "string-map",
        description: 'Tag verify items with the stream they prove, applied with `streams` in one write: { V3: "W1", V4: null }'
      },
      expected_revision: {
        type: "integer",
        description: "Refuse the write unless the card is still at this revision — pass what get_review returned to avoid overwriting a concurrent edit."
      }
    },
    required: ["board_id", "card"]
  },
  {
    name: "set_status",
    title: "Set a card's lane",
    description: "Move a card to another lane — the board's status columns. Use list_boards then list_reviews to see the lane keys this board has. Finished, verified work goes to the review lane, not done. Review and done refuse a card while a verify item you ticked lacks passing `evidence` (toggle_item). Moving into review never blocks on unticked boxes, but the answer lists them as `unproven` (verify items still unticked, `{ key, text }`): name them in your handoff to the user. It may also return `retro` signals: propose lessons and ask the user before writing any. Answers with the card in one line (plus `unproven` and `retro` if any), not the whole card: get_review has the rest.",
    readOnly: false,
    properties: {
      board_id: BOARD_ID,
      card: CARD,
      status: {
        type: "string",
        description: "Lane key, e.g. todo | processing | review | done"
      },
      reason: {
        type: "string",
        maxLength: 2000,
        description: "What to change — required when sending a card back from review to an in-progress lane, ignored on any other move."
      }
    },
    required: ["board_id", "card", "status"]
  },
  {
    name: "toggle_item",
    title: "Toggle a checklist item",
    description: "Tick or untick one checklist box on a card, and optionally leave a note under it, or tag a verify item with the stream it proves (BE-19). `key` is the item's stable id, e.g. D1 or V3. Ticking a verify item, send `evidence`. Answers with that box and the card in one line, not the whole card: get_review has the rest.",
    readOnly: false,
    properties: {
      board_id: BOARD_ID,
      card: CARD,
      key: { type: "string", description: "Checklist item key, e.g. D1 or V3" },
      checked: { type: "boolean", description: "Omit to leave the tick alone" },
      note: {
        type: "string",
        description: "A note recorded under the item; empty string clears it"
      },
      text: {
        type: "string",
        description: "Reword the item, keeping its key and tick"
      },
      stream: {
        type: "nullable-string",
        description: "Verify items only: the stream key (W1…) this item proves; null removes the tag"
      },
      evidence: {
        type: "object",
        description: "Verify items: what you ran to prove it — required before the card can move to review or done.",
        properties: {
          command: { type: "string", maxLength: 1000 },
          ok: { type: "boolean" },
          url: {
            type: "string",
            maxLength: 2000,
            pattern: "^https?:\\/\\/\\S+$"
          }
        },
        required: ["command", "ok"]
      }
    },
    required: ["board_id", "card", "key"]
  },
  {
    name: "review_card",
    title: "Record the user's review of a card",
    description: "Write the user's review of a card's checklist in one call: every box they answered, with the tick it should end with. ONLY with picks the user just made (in the option picker, or said plainly in chat) — never tick a decision on your own judgement. Ticking one option of a pick-ONE group unticks the others; boxes not named are left as they are. Free text the user typed (\"Other\") goes in `note`. Returns `ready: true` once every decision is settled; it does not move the card. Answers with `ready`/`open`/`next` and the card in one line, not the whole card: get_review has the rest.",
    readOnly: false,
    properties: {
      board_id: BOARD_ID,
      card: CARD,
      picks: {
        type: "object[]",
        description: "Every box the user answered in this pass",
        minItems: 1,
        properties: {
          key: { type: "string", description: "Checklist item key, e.g. D1" },
          checked: { type: "boolean" },
          note: {
            type: "string",
            description: "The user's own words; empty string clears the note"
          }
        },
        required: ["key", "checked"]
      },
      revision: {
        type: "integer",
        description: "The card's `revision` from get_review; refused if it changed since"
      }
    },
    required: ["board_id", "card", "picks"]
  },
  {
    name: "checkpoint",
    title: "Record a checkpoint",
    description: "Record where you stopped on a card so another agent can resume it. Call after each checklist item you finish, and before you stop mid-task. `get_review` returns the latest checkpoint. Summarise — never paste transcripts, secrets, tokens or .env values. Refused on a finished or archived card.",
    readOnly: false,
    properties: {
      board_id: BOARD_ID,
      card: CARD,
      summary: {
        type: "string",
        description: "What is done, what is verified (and how), what is not yet done"
      },
      next_step: {
        type: "string",
        description: "The first thing the next agent should do"
      },
      request: {
        type: "string",
        description: "What the user last asked for, in their words"
      },
      files: {
        type: "string[]",
        description: "Repo-relative paths you changed"
      },
      commands: {
        type: "object[]",
        description: "Verification commands you ran and whether they passed",
        properties: {
          command: { type: "string" },
          ok: { type: "boolean" }
        },
        required: ["command"]
      },
      git: {
        type: "object",
        description: "Where the code is: branch, HEAD sha, and a pushed ref holding uncommitted work, if any",
        properties: {
          branch: { type: "string" },
          head: { type: "string" },
          wip_ref: { type: "string" },
          wip_sha: { type: "string" }
        }
      }
    },
    required: ["board_id", "card", "summary"]
  },
  {
    name: "delete_review",
    title: "Archive a card",
    description: "Take a card off the board. This ARCHIVES it — the card and its history stay in the database and can be restored. Nothing here deletes rows.",
    readOnly: false,
    properties: {
      board_id: BOARD_ID,
      card: CARD
    },
    required: ["board_id", "card"]
  }
];
var GET_REVIEW_SECTIONS = [
  "body",
  "decisions",
  "verify",
  "checkpoint",
  "dispatch"
];
var LIST_MATCH_MAX = 120;
var KIT_TOOL_LIMITS = {
  find_files: { default: 50, max: 200 },
  search_text: { default: 50, max: 200 },
  search_structural: { default: 50, max: 200 },
  list_files: { default: 1000, max: 50000 },
  search_sessions: { default: 20, max: 50 }
};
var STRUCTURAL_LANGS = [
  "ts",
  "tsx",
  "js",
  "jsx",
  "json",
  "css",
  "html",
  "python",
  "rust",
  "go"
];
var FOLDER = {
  type: "string",
  description: "The folder to search, an absolute path (e.g. the repo's root); the working directory when omitted"
};
function limit(tool, what) {
  const { default: fallback, max } = KIT_TOOL_LIMITS[tool];
  return {
    type: "integer",
    minimum: 1,
    maximum: max,
    description: `${what} returned; default ${fallback}`
  };
}
var KIT_TOOLS = [
  {
    name: "find_files",
    description: "Fuzzy-find files by path in a folder, best match first. Respects .gitignore. Returns each file's path, score and the matched character ranges.",
    readOnly: true,
    properties: {
      query: {
        type: "string",
        description: "Part of a file name or path, e.g. `mcp tools`"
      },
      folder: FOLDER,
      limit: limit("find_files", "Files")
    },
    required: ["query"]
  },
  {
    name: "search_text",
    description: "Search the contents of a folder's files with ripgrep. Respects .gitignore; skips hidden and binary files. Returns each matching file with its matching lines (1-based) and match ranges; `truncated` marks where the search stopped.",
    readOnly: true,
    properties: {
      query: {
        type: "string",
        description: "A literal string, or a regex when `regex` is true"
      },
      folder: FOLDER,
      regex: {
        type: "boolean",
        description: "Read `query` as a regex (ripgrep's syntax)"
      },
      case_sensitive: {
        type: "boolean",
        description: "Match case; ignored when omitted"
      },
      globs: {
        type: "string[]",
        description: "ripgrep globs limiting the files; a leading `!` excludes"
      },
      limit: limit("search_text", "Files")
    },
    required: ["query"]
  },
  {
    name: "search_structural",
    description: "Search a folder's code by syntax with an ast-grep pattern, e.g. `console.log($A)`. Respects .gitignore. Returns each matching file with its matching lines and match ranges, as search_text does.",
    readOnly: true,
    properties: {
      pattern: {
        type: "string",
        description: "An ast-grep pattern; `$A` matches one node"
      },
      folder: FOLDER,
      lang: {
        type: "string",
        enum: STRUCTURAL_LANGS,
        description: "The pattern's language; each file's own, from its extension, when omitted"
      },
      limit: limit("search_structural", "Files")
    },
    required: ["pattern"]
  },
  {
    name: "list_files",
    description: "Every file in a folder that ripgrep would search: .gitignore respected, hidden files skipped. Paths in no particular order; `truncated` when cut at the limit.",
    readOnly: true,
    properties: {
      folder: FOLDER,
      limit: limit("list_files", "Paths")
    }
  },
  {
    name: "search_sessions",
    description: "Search this machine's Claude Code, Codex and OpenCode conversations for a phrase in what was said (prompts, answers, tool calls and output), newest first. Returns each session's harness, id, title, last write and up to 3 matching snippets.",
    readOnly: true,
    properties: {
      query: { type: "string", description: "A literal phrase, not a regex" },
      limit: limit("search_sessions", "Sessions"),
      folder: {
        type: "string",
        description: "Only sessions run in this folder (an absolute path, e.g. the repo's root); every folder's when omitted"
      }
    },
    required: ["query"]
  }
];
var INTRO = "lanework is a Kanban board for AI-driven development. A card is a " + "review checklist: decisions to approve, then verify steps to prove. ";
var FIND_BOARD = "Every tool needs a board_id and there is no default. A conversation " + "the Lanework app started is told its board_id when it starts: use that " + "one. Otherwise run `git remote get-url origin` and call " + "list_boards({ repo }) with the output as is. Exactly one board: use it. ";
var NO_BOARD = "None: list_boards without repo and ask which board this repo belongs to, " + "offering also a new one (suggest `owner/name` from the remote); then " + "link_repo their pick, or create_board only if they asked. Linking a board " + "that has another repo MOVES the link. Several, or no remote: ask. Never " + "pick a board by its name. ";
var NEW_CARD = "Before create_review, read board_summary and reuse its categories and " + "tags (the category mints the task id; never invent one). Every " + "create_review passes category, 1-3 tags and priority (high: blockers, " + "release prerequisites; medium: planned work; low: polish). Body: context, " + "out of scope, files touched. Checklist: decisions the user approves, " + "verify steps that prove the work; a pick-ONE choice is boxes sharing a " + "`group`, the recommendation marked. ";
var REVIEW_GATE = "Behavior-changing work starts only once every decision is ticked; " + "read-only requests, obvious one-file fixes and work whose exact shape the " + "user gave need no card. toggle_item ticks boxes and notes (a verify tick " + "sends evidence: the command and whether it passed), update_review edits " + "metadata, set_status moves lanes. ";
var CHECKPOINT_FLOW = "While working a card, call checkpoint after each item you finish and " + "before you stop. To resume: get_review and read its checkpoint; if " + "checkpoint.git.wipRef is set and this is not the checkout it came from " + "(another host, a fresh clone, a sandbox), check out checkpoint.git.head " + "and `git fetch origin <wipRef> && git cherry-pick --no-commit FETCH_HEAD " + "&& git reset`. Re-run every check it claims passed, then continue from " + "nextStep. Read the whole card to resume, never a slice. ";
var STALE = "A card with `stale` set was left mid-task: resume it from its checkpoint " + "rather than opening a duplicate. ";
var HAND_OFF = "Finished, verified work goes to the review-role lane via set_status; only " + "a human moves it to done. A card sent back carries changesRequested.reason " + "in get_review: read it first. When set_status lists unproven items, name " + "them in your handoff. When it returns retro, propose at " + "most 3 lessons and ask before writing any. ";
var STREAMS_FLOW = "A card with streams comes back from get_review with `dispatch: { waves, " + "briefs }`, and you are its lead. Run it wave by wave: spawn every stream " + "of a wave at once, one sub-agent per stream, each in its own git worktree " + "from the current HEAD (in the shared checkout when its isolation is " + "shared), and hand each one `dispatch.briefs[key]` verbatim. No " + "sub-agents? Run the streams yourself, one by one, in wave order. " + "Sub-agents never call Lanework and never commit. After each wave, merge " + "each worktree into the main checkout, revert anything outside the " + "stream's `owns`, re-run the stream's checks, tick its verify items, and " + "call checkpoint once for the wave. After the last wave, run the untagged " + "verify items. On resume, re-dispatch only the streams whose verify items " + "are not all ticked. A card without streams (dispatch: null) works as " + "before: one agent, end to end.";
var WRITE_STREAMS = "Split a card into streams only when it touches two or more independent " + "write areas: each has a key (W0…), goal, role, exact `owns` paths no " + "other stream in its wave owns, and a verify item tagged with its key; " + "shared types go in a W0 the others depend on; at most 4 per wave. ";
var REVIEW_FLOW = "To review a card with the user in the CLI: get_review it, then ask the " + "user with your option picker (AskUserQuestion) if you have one. Each " + "pick-ONE group (boxes sharing a `group`) is one single-select question, " + "its options the group's boxes, the one marked (Recommended) first. Gather " + "the ungrouped decisions into multi-select questions of up to 4 boxes " + "each. At most 4 questions per turn — ask again for the rest. A group with " + "more than 4 options cannot fit: say so and send the user to the app for " + "that group. Then call review_card ONCE with exactly what the user picked: " + "a picked box checked: true, an offered but unpicked ungrouped box " + "checked: false, and anything they typed under Other as that box's note. " + "Never tick a decision the user did not pick; only a plain instruction in " + "chat (e.g. 'tick the recommended ones') stands in for the picker. " + "review_card does not move the card, and work starts only once it answers " + "ready: true.";
var RUN_STREAMS = "A card with streams comes back from get_review with dispatch { waves, " + "briefs }: you are its lead. Per wave, spawn one sub-agent per stream at " + "once (own worktree unless shared) with its brief verbatim; sub-agents " + "never call Lanework or commit. After the wave, merge, revert anything " + "outside each stream's owns, re-run its checks, tick its verify items, " + "checkpoint once. Then the untagged verify items. ";
var REVIEW_SHORT = "To review a card with the user: get_review it and ask with your option " + "picker, one single-select question per pick-ONE group (recommended " + "first) and the other decisions as multi-select, at most 4 questions a " + "turn; then call review_card ONCE with exactly what they picked (unpicked " + "offered boxes false, Other text as the note). Never tick a decision they " + "did not pick. Work starts only once it answers ready: true.";
var ASK_RULE = "When you need the user to choose or approve something, ask with your " + "harness's ask tool (Claude: AskUserQuestion; Antigravity: ask_question): " + "at most 4 questions a turn, the recommended option first and marked as " + 'recommended. Never end a reply on "see below" instead. Without an ask ' + "tool, list every option in full in your reply, the recommended one first. ";
var BOARD_INSTRUCTIONS = INTRO + FIND_BOARD + NO_BOARD + NEW_CARD + REVIEW_GATE + CHECKPOINT_FLOW + STALE + HAND_OFF + WRITE_STREAMS + RUN_STREAMS + ASK_RULE + REVIEW_SHORT;
var BOARD_WORKER_INSTRUCTIONS = INTRO + "This connection serves only the tools for working an existing card; " + "creating, linking or reviewing cards needs the full lanework server. " + FIND_BOARD + "None, several, or no git remote: ask the user. Never pick a board by " + "its name. Do not start a card still in todo with decisions unticked. " + CHECKPOINT_FLOW + HAND_OFF + RUN_STREAMS + ASK_RULE.trimEnd();
var ROLE_WORKER_TOOLS = [
  "get_review",
  "checkpoint",
  "toggle_item",
  "set_status"
];
var ROLE_WORKER_INSTRUCTIONS = "lanework is a Kanban board; you are working one card on it, with the " + "board_id and card you were given when this session started. Call " + "get_review first. A card still in todo with decisions unticked is not " + "yours to start: stop and say it needs review. A card sent back carries " + "changesRequested.reason: read it first. A checkpoint means resume: " + "re-run every check it claims passed, then continue from nextStep. " + "Read the whole card to resume, never a slice. " + "Tick boxes with toggle_item only for what you verified yourself; a " + "verify tick sends evidence (the command and whether it passed). Call " + "checkpoint after each item you finish and before you stop. Verified " + "work goes to the review-role lane via set_status, never to done: only " + "a human moves it there. When set_status lists unproven items, name them " + "in your handoff. When it returns retro, propose at most 3 lessons and " + "ask before writing any.";
var str2 = { kind: "string" };
var num = { kind: "number" };
var bool2 = { kind: "boolean" };
var any = { kind: "any" };
var nullable2 = (inner) => ({ kind: "nullable", inner });
var optional = (inner) => ({ kind: "optional", inner });
var list2 = (inner) => ({ kind: "list", inner });
var record2 = (inner) => ({ kind: "record", inner });
var obj2 = (fields) => ({
  kind: "object",
  fields
});
var anyOf = (...options) => ({ kind: "anyOf", options });
var oneOf2 = (...values) => ({ kind: "enum", values });
var PRIORITY2 = nullable2(oneOf2("low", "medium", "high"));
var COLUMN_ROLE = nullable2(oneOf2("intake", "start", "active", "review", "done", "archive"));
var BOARD_SUMMARY = obj2({
  workspaceId: str2,
  name: str2,
  role: str2,
  changeSeq: num,
  repo: nullable2(str2)
});
var CHECKLIST_ITEM = obj2({
  key: str2,
  section: oneOf2("decisions", "verify"),
  text: str2,
  checked: bool2,
  checkedAt: nullable2(str2),
  note: nullable2(str2),
  group: nullable2(str2),
  stream: nullable2(str2),
  checkedBy: optional(any),
  evidence: optional(any)
});
var STREAM = obj2({
  key: str2,
  title: str2,
  goal: str2,
  role: oneOf2("research", "implement", "test"),
  owns: list2(str2),
  reads: list2(str2),
  dependsOn: list2(str2),
  isolation: oneOf2("worktree", "shared"),
  position: num
});
var DISPATCH = obj2({ waves: list2(list2(str2)), briefs: record2(str2) });
var CARD_FIELDS = {
  id: str2,
  workspaceId: str2,
  seq: num,
  revision: num,
  type: oneOf2("epic", "issue", "task"),
  parentId: nullable2(str2),
  columnKey: str2,
  rank: str2,
  title: str2,
  body: str2,
  priority: PRIORITY2,
  estimate: nullable2(num),
  categoryKey: nullable2(str2),
  taskId: nullable2(str2),
  tags: list2(str2),
  checklistProgress: obj2({ done: num, total: num }),
  streams: list2(STREAM),
  metadata: nullable2(any),
  source: nullable2(any),
  createdAt: nullable2(str2),
  updatedAt: nullable2(str2),
  startedAt: nullable2(str2),
  completedAt: nullable2(str2),
  dueAt: nullable2(str2),
  archivedAt: nullable2(str2),
  stale: optional(nullable2(any)),
  changesRequested: optional(nullable2(any))
};
var CARD_ROW = obj2({
  id: optional(str2),
  taskId: nullable2(str2),
  title: str2,
  columnKey: str2,
  categoryKey: nullable2(str2),
  tags: list2(str2),
  priority: PRIORITY2,
  checklistProgress: obj2({ done: num, total: num }),
  stale: nullable2(any),
  updatedAt: nullable2(str2),
  archivedAt: nullable2(str2),
  changesRequested: nullable2(any),
  match: optional(str2)
});
var CARD_WITH_MATCH = obj2({ ...CARD_FIELDS, match: optional(str2) });
var DETAIL_FIELDS = {
  ...CARD_FIELDS,
  checklist: list2(CHECKLIST_ITEM),
  assignees: obj2({ users: list2(str2), agents: list2(str2) }),
  links: list2(any),
  attachments: list2(any),
  subscribers: list2(str2),
  subscribed: bool2,
  favorite: bool2,
  commentCount: num
};
var CARD_DETAIL_NO_DISPATCH = obj2(DETAIL_FIELDS);
var CHECKPOINT_FIELDS = {
  id: str2,
  agent: str2,
  userId: str2,
  machineId: nullable2(str2),
  createdAt: str2,
  request: nullable2(str2),
  summary: str2,
  nextStep: nullable2(str2),
  files: list2(str2),
  commands: list2(obj2({ command: str2, ok: nullable2(bool2) })),
  host: nullable2(str2),
  session: nullable2(str2),
  git: nullable2(obj2({
    branch: nullable2(str2),
    head: nullable2(str2),
    wipRef: nullable2(str2),
    wipSha: nullable2(str2),
    diffStat: nullable2(str2)
  }))
};
var LATEST_CHECKPOINT = obj2({
  ...CHECKPOINT_FIELDS,
  nextStepFrom: nullable2(obj2({ id: str2, agent: str2, createdAt: str2 }))
});
var CARD_REF_FIELDS = {
  id: str2,
  taskId: nullable2(str2),
  title: str2
};
var CARD_ACK = obj2({
  ...CARD_REF_FIELDS,
  columnKey: str2,
  revision: num,
  done: num,
  total: num
});
var BOARD_TOOL_OUTPUT_SHAPES = {
  list_boards: obj2({
    repo: optional(str2),
    boards: list2(BOARD_SUMMARY),
    next: optional(str2)
  }),
  create_board: obj2({ board_id: str2, name: str2, slug: str2, repo: str2 }),
  link_repo: obj2({
    repo: str2,
    previous: nullable2(str2),
    boards: list2(BOARD_SUMMARY)
  }),
  board_summary: obj2({
    workspaceId: str2,
    role: str2,
    head: num,
    lanes: list2(obj2({ key: str2, label: str2, role: COLUMN_ROLE, count: num })),
    stale: num,
    categories: list2(obj2({ key: str2, name: str2 })),
    tags: obj2({ max: num, allowed: list2(str2) }),
    labels: list2(obj2({ tag: str2, name: str2, tone: str2 }))
  }),
  list_reviews: anyOf(obj2({
    items: list2(CARD_ROW),
    head: num,
    columns: list2(obj2({ key: str2, name: str2, role: COLUMN_ROLE }))
  }), obj2({
    items: list2(CARD_WITH_MATCH),
    head: num,
    columns: list2(obj2({ key: str2, name: str2, role: COLUMN_ROLE }))
  })),
  get_review: anyOf(obj2({
    item: CARD_DETAIL_NO_DISPATCH,
    checkpoint: nullable2(LATEST_CHECKPOINT),
    dispatch: nullable2(DISPATCH)
  }), obj2({
    card: obj2({
      id: str2,
      taskId: nullable2(str2),
      columnKey: str2,
      revision: num
    }),
    body: optional(str2),
    decisions: optional(list2(CHECKLIST_ITEM)),
    verify: optional(list2(CHECKLIST_ITEM)),
    checkpoint: optional(nullable2(LATEST_CHECKPOINT)),
    dispatch: optional(nullable2(DISPATCH)),
    items: optional(list2(CHECKLIST_ITEM)),
    missing: optional(list2(str2))
  })),
  create_review: obj2({ card: CARD_ACK }),
  update_review: obj2({ card: CARD_ACK }),
  toggle_item: obj2({
    checklistItem: CHECKLIST_ITEM,
    card: CARD_ACK,
    ready: bool2,
    open: optional(list2(str2))
  }),
  review_card: obj2({
    ready: bool2,
    next: optional(str2),
    open: optional(list2(str2)),
    card: CARD_ACK
  }),
  set_status: obj2({
    card: CARD_ACK,
    unproven: optional(list2(obj2({ key: str2, text: str2 }))),
    retro: optional(obj2({ signals: list2(any), ask: str2 }))
  }),
  delete_review: obj2({ archived: str2, seq: nullable2(num) }),
  checkpoint: obj2({ checkpoint: obj2(CHECKPOINT_FIELDS) }),
  lifecycle_status: obj2({
    waiting: list2(obj2({ ...CARD_REF_FIELDS, done: num, total: num })),
    ready: list2(obj2(CARD_REF_FIELDS)),
    inFlight: list2(obj2({ ...CARD_REF_FIELDS, columnKey: str2 })),
    review: list2(obj2({ ...CARD_REF_FIELDS, columnKey: str2 }))
  })
};
function paramSchema(param) {
  const described = (schema) => param.description ? { ...schema, description: param.description } : schema;
  switch (param.type) {
    case "string":
      return described({
        type: "string",
        ...param.enum ? { enum: [...param.enum] } : {},
        ...param.maxLength !== undefined ? { maxLength: param.maxLength } : {},
        ...param.pattern !== undefined ? { pattern: param.pattern } : {}
      });
    case "boolean":
      return described({ type: "boolean" });
    case "integer":
      return described({
        type: "integer",
        ...param.minimum !== undefined ? { minimum: param.minimum } : {},
        ...param.maximum !== undefined ? { maximum: param.maximum } : {}
      });
    case "string[]":
      return described({ type: "array", items: { type: "string" } });
    case "nullable-string":
      return described({ type: ["string", "null"] });
    case "string-map":
      return described({
        type: "object",
        additionalProperties: { type: ["string", "null"] }
      });
    case "object":
      return described(toolInputSchema(param));
    case "object[]":
      return described({
        type: "array",
        items: toolInputSchema(param),
        ...param.minItems ? { minItems: param.minItems } : {}
      });
  }
}
function toolInputSchema(shape) {
  const properties = {};
  for (const [name, param] of Object.entries(shape.properties))
    properties[name] = paramSchema(param);
  return {
    type: "object",
    properties,
    ...shape.required?.length ? { required: [...shape.required] } : {},
    additionalProperties: false
  };
}

// apps/desktop/shared/dash.ts
var DASH_MACHINES_URL = "https://dash.lanework.dev/machines";

// apps/desktop/shared/secret-files.ts
var SECRET_FILES = [
  /^\.env(?!\.(?:example|sample|template|dist|defaults)$)(?:\..*)?$/,
  /\.(?:pem|key|p12|pfx|jks|keystore|kdbx|ppk|asc|gpg)$/,
  /^id_(?:rsa|dsa|ecdsa|ed25519)(?:[._-].*)?$/,
  /\.tfstate(?:\..*)?$/,
  /\.tfvars(?:\.json)?$/,
  /^service[-_]?account.*\.json$/,
  /^credentials.*\.json$/,
  /^client_secret.*\.json$/,
  /^(?:\.envrc|\.npmrc|\.pypirc|\.netrc|_netrc|\.git-credentials|\.htpasswd|\.pgpass|\.dockercfg|\.s3cfg|\.boto)$/
];
function isSecretFile(path) {
  const name = (path.split("/").at(-1) ?? path).toLowerCase();
  return SECRET_FILES.some((pattern) => pattern.test(name));
}

// apps/desktop/electron/main/git/runner.ts
var import_node_child_process3 = require("node:child_process");

// apps/desktop/shared/worktree.ts
var MAX_TEXT_FILE_BYTES = 2 * 1024 * 1024;
var DOCUMENT_TYPES = new Set([
  "txt",
  "md",
  "markdown",
  "rtf",
  "pdf",
  "csv",
  "tsv",
  "json",
  "yaml",
  "yml",
  "toml",
  "log",
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "bmp",
  "tiff",
  "heic",
  "ico",
  "mp3",
  "wav",
  "m4a",
  "aac",
  "flac",
  "ogg",
  "mp4",
  "mov",
  "m4v",
  "webm",
  "mkv",
  "avi",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "odt",
  "ods",
  "odp",
  "pages",
  "numbers",
  "key",
  "epub"
]);

// apps/desktop/electron/main/harness/shell.ts
var import_node_child_process2 = require("node:child_process");
var import_node_os = require("node:os");

// apps/desktop/electron/main/terminal/shell-env.ts
var import_node_child_process = require("node:child_process");
function defaultShell(env = process.env) {
  if (process.platform === "win32")
    return { file: env.COMSPEC || "powershell.exe", args: [] };
  const file = env.LANEWORK_TERMINAL_SHELL || env.SHELL || (process.platform === "darwin" ? "/bin/zsh" : "/bin/bash");
  return { file, args: ["-l"] };
}
var CLAUDE_HOST_SESSION_VARIABLES = [
  "CLAUDECODE",
  "CLAUDE_CODE_SESSION_ID",
  "CLAUDE_CODE_HOST_SESSION_ID",
  "CLAUDE_CODE_CHILD_SESSION",
  "CLAUDE_CODE_SESSION_ATTENDED",
  "CLAUDE_CODE_MESSAGING_SOCKET",
  "CLAUDE_CODE_MESSAGING_TOKEN",
  "CLAUDE_CODE_EXECPATH",
  "CLAUDE_CODE_DESKTOP_APP_VERSION",
  "CLAUDE_EFFORT",
  "CLAUDE_PID",
  "CLAUDE_AGENT_SDK_VERSION"
];
var CLAUDE_HOST = new Set(CLAUDE_HOST_SESSION_VARIABLES);
function shellEnv(env) {
  const out = {};
  for (const [key, value] of Object.entries(env)) {
    if (value === undefined)
      continue;
    if (key.startsWith("LANEWORK_") || key.startsWith("ELECTRON_"))
      continue;
    if (CLAUDE_HOST.has(key))
      continue;
    out[key] = value;
  }
  out.TERM = "xterm-256color";
  out.COLORTERM = "truecolor";
  out.TERM_PROGRAM = "Lanework";
  if (!out.LANG && process.platform === "darwin")
    out.LANG = "en_US.UTF-8";
  return out;
}
var shellGroups = new Set;
var killsOnExit = false;
function groupsUnder(leaders) {
  const groups = new Set(leaders);
  try {
    const rows = import_node_child_process.execFileSync("ps", ["-A", "-o", "pid=,ppid=,pgid="], {
      encoding: "utf8",
      timeout: 2000
    }).trim().split(`
`).map((line) => line.trim().split(/\s+/).map(Number));
    const under = new Set(leaders);
    for (let grew = true;grew; ) {
      grew = false;
      for (const [pid, ppid, pgid] of rows)
        if (!under.has(pid) && under.has(ppid)) {
          under.add(pid);
          groups.add(pgid);
          grew = true;
        }
    }
  } catch {}
  return groups;
}
function killShellTree(...pids) {
  if (process.platform === "win32" || pids.length === 0)
    return;
  for (const group of groupsUnder(new Set(pids))) {
    try {
      process.kill(-group, "SIGKILL");
    } catch {}
  }
}
function killGroupOnExit(pid) {
  if (!pid || process.platform === "win32")
    return () => {};
  shellGroups.add(pid);
  if (!killsOnExit) {
    killsOnExit = true;
    process.once("exit", () => killShellTree(...shellGroups));
  }
  return () => {
    shellGroups.delete(pid);
  };
}

// apps/desktop/electron/main/harness/shell.ts
var MAX_BYTES = 256 * 1024;
function runInLoginShell(script, options) {
  const env = options.env ?? process.env;
  const shell = options.shell ?? defaultShell(env);
  return new Promise((resolve) => {
    let stdout = "";
    let stderr = "";
    let settled = false;
    const keep = (text) => text.length > MAX_BYTES ? text.slice(-MAX_BYTES) : text;
    const child = import_node_child_process2.spawn(shell.file, [...shell.args, "-i", "-c", script], {
      cwd: import_node_os.homedir(),
      env: shellEnv(env),
      stdio: ["ignore", "pipe", "pipe"],
      detached: true
    });
    const exited = killGroupOnExit(child.pid);
    const kill = () => {
      if (child.pid)
        killShellTree(child.pid);
    };
    const settle = (code) => {
      if (settled)
        return;
      settled = true;
      exited();
      clearTimeout(timer);
      options.signal?.removeEventListener("abort", abort);
      resolve({ stdout, stderr, code, started: child.pid !== undefined });
    };
    const timer = setTimeout(() => {
      kill();
      settle(null);
    }, options.timeoutMs);
    const abort = () => {
      kill();
      settle(null);
    };
    if (options.signal?.aborted)
      abort();
    else
      options.signal?.addEventListener("abort", abort, { once: true });
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      stdout = keep(stdout + chunk);
      options.onStdout?.(chunk);
    });
    child.stderr.on("data", (chunk) => {
      stderr = keep(stderr + chunk);
    });
    child.once("error", () => settle(null));
    child.once("close", (code) => settle(code));
  });
}
function afterMarker(output, marker) {
  const at = output.lastIndexOf(marker);
  return at < 0 ? null : output.slice(at + marker.length);
}

// apps/desktop/electron/main/git/login-path.ts
var MARK = "__lanework_git_path__";
var found = null;
function loginPath() {
  if (process.platform === "win32")
    return Promise.resolve(null);
  found ??= runInLoginShell(`printf '\\n%s\\n' '${MARK}'; printf '%s\\n' "$PATH"`, { timeoutMs: 1e4 }).then(({ stdout }) => {
    const line = afterMarker(stdout, MARK)?.trim().split(`
`)[0]?.trim();
    return line || null;
  }).catch(() => null);
  return found;
}
async function withLoginPath(env) {
  const shell = await loginPath();
  if (!shell)
    return env;
  const dirs = [...shell.split(":"), ...(env.PATH ?? "").split(":")];
  return { ...env, PATH: [...new Set(dirs.filter(Boolean))].join(":") };
}

// apps/desktop/electron/main/git/runner.ts
var MAX_OUTPUT = 32 * 1024 * 1024;
var DEFAULT_TIMEOUT = 15000;
var BASE_FLAGS = [
  "-c",
  "core.quotepath=false",
  "-c",
  "color.ui=never",
  "-c",
  "core.fsmonitor=false",
  "-c",
  "log.showSignature=false",
  "--no-pager",
  "--literal-pathspecs"
];
var READ_FLAGS = [
  ...BASE_FLAGS,
  "--no-optional-locks",
  "-c",
  "core.hooksPath=/dev/null"
];
var READ_ENV = {
  GIT_NO_LAZY_FETCH: "1"
};
var PARTIAL_CLONE_MESSAGE = "This is a partial clone: some files are not downloaded. Fetch them in a terminal to see this.";
function missesObjects(stderr) {
  return /lazy fetching disabled|from promisor remote/i.test(stderr);
}

class GitMissingError extends Error {
}
function silentFailure(args, error, options) {
  const verb = args[0] ?? "git";
  const seconds = Math.round((options.timeout ?? DEFAULT_TIMEOUT) / 1000);
  const after = seconds >= 60 && seconds % 60 === 0 ? `${seconds / 60} minute${seconds === 60 ? "" : "s"}` : `${seconds} seconds`;
  const remote = verb === "push" || verb === "pull" || verb === "fetch";
  if (error.killed || error.signal)
    return remote ? `git ${verb} did not finish in ${after} and was stopped. The network may be slow, or a hook may take long: run it once in a terminal to see where it waits.` : `git ${verb} did not finish in ${after} and was stopped.`;
  const code = typeof error.code === "number" ? ` (exit code ${error.code})` : "";
  return `git ${verb} failed without saying why${code}. Run it in a terminal to see the reason.`;
}
async function exec(flags, cwd, args, options) {
  const ok = options.ok ?? [0];
  const env = await withLoginPath(options.env ?? process.env);
  return new Promise((resolve, reject) => {
    import_node_child_process3.execFile("git", [...flags, ...args], {
      cwd,
      timeout: options.timeout ?? DEFAULT_TIMEOUT,
      maxBuffer: options.maxBuffer ?? MAX_OUTPUT,
      windowsHide: true,
      encoding: options.encoding ?? "utf8",
      env
    }, (error, stdout, stderr) => {
      if (!error)
        return resolve({ stdout, code: 0 });
      const code = typeof error.code === "number" ? error.code : null;
      if (error.code === "ENOENT")
        return reject(new GitMissingError("git is not installed."));
      if (code !== null && ok.includes(code))
        return resolve({ stdout, code });
      const message = options.encoding === "base64" ? Buffer.from(stderr, "base64").toString("utf8") : stderr || stdout;
      if (missesObjects(message))
        return reject(new Error(PARTIAL_CLONE_MESSAGE));
      const said = message.trim() || silentFailure(args, error, options);
      reject(new Error(said.split(`
`).slice(-6).join(`
`).slice(0, 800)));
    });
  });
}
function gitRead(cwd, args, options = {}) {
  const env = { ...options.env ?? process.env, ...READ_ENV };
  return exec(READ_FLAGS, cwd, args, { ...options, env });
}
async function gitReadOut(cwd, args, options = {}) {
  return (await gitRead(cwd, args, options)).stdout;
}
var KEPT_ERROR = 16 * 1024;

// apps/desktop/electron/main/git/trust-gate.ts
var import_promises2 = require("node:fs/promises");
var import_node_path3 = require("node:path");

// apps/desktop/electron/main/paths.ts
var import_node_os2 = require("node:os");
var import_node_path = require("node:path");

// apps/desktop/shared/project-avatar.ts
var PROJECT_AVATAR_SOLIDS = PROJECT_AVATAR_COLORS.slice(0, 10);
var PROJECT_AVATAR_GRADIENTS = PROJECT_AVATAR_COLORS.slice(10);

// apps/desktop/shared/conversation.ts
var CLAUDE_MODELS = [
  { id: "claude-opus-5-5", label: "Opus 5.5", agent: "claude" },
  { id: "claude-fable-5-2", label: "Fable 5.2", agent: "claude" },
  { id: "claude-sonnet-5-5", label: "Sonnet 5.5", agent: "claude" },
  { id: "claude-haiku-5-5", label: "Haiku 5.5", agent: "claude" },
  { id: "claude-fable-5-1", label: "Fable 5.1", agent: "claude", legacy: true },
  { id: "claude-haiku-4-5", label: "Haiku 4.5", agent: "claude", legacy: true },
  { id: "claude-sonnet-5", label: "Sonnet 5", agent: "claude", legacy: true },
  { id: "claude-opus-5", label: "Opus 5", agent: "claude", legacy: true },
  { id: "claude-fable-5", label: "Fable 5", agent: "claude", legacy: true },
  { id: "claude-opus-4-8", label: "Opus 4.8", agent: "claude", legacy: true },
  { id: "claude-opus-4-7", label: "Opus 4.7", agent: "claude", legacy: true },
  { id: "claude-opus-4-6", label: "Opus 4.6", agent: "claude", legacy: true },
  {
    id: "claude-sonnet-4-6",
    label: "Sonnet 4.6",
    agent: "claude",
    legacy: true
  }
];
var CODEX_MODELS = [
  { id: "gpt-6.1-sol", label: "GPT-6.1-Sol", agent: "codex" },
  { id: "gpt-6-astra", label: "GPT-6-Astra", agent: "codex" },
  { id: "gpt-6-sol", label: "GPT-6-Sol", agent: "codex" },
  { id: "gpt-6-luna", label: "GPT-6-Luna", agent: "codex" },
  { id: "gpt-5.6-sol", label: "GPT-5.6-Sol", agent: "codex", legacy: true },
  { id: "gpt-5.6-terra", label: "GPT-5.6-Terra", agent: "codex", legacy: true },
  { id: "gpt-5.6-luna", label: "GPT-5.6-Luna", agent: "codex", legacy: true }
];
var OPENCODE_MODELS = [];
var claudeList = CLAUDE_MODELS;
var codexList = CODEX_MODELS;
var opencodeList = OPENCODE_MODELS;
var antigravityList = [];
var everyModel = [
  ...claudeList,
  ...codexList,
  ...opencodeList,
  ...antigravityList
];
var listeners = new Set;
var TOOL_TEXT_MAX = 16 * 1024;
var TOOL_OUTPUT_FULL_MAX = 2 * 1024 * 1024;
var CONVERSATION_READ_MAX = 32 * 1024 * 1024;
var CONVERSATION_WINDOW_BYTES = 1024 * 1024;
var PASTE_MAX = 5 * 1024 * 1024;
var ACRONYMS = new Set([
  "ai",
  "api",
  "ci",
  "cli",
  "css",
  "html",
  "json",
  "mcp",
  "pr",
  "sdk",
  "ui",
  "url",
  "ux"
]);
var PREVIEW_HOSTS = new Set([
  "github.com",
  "www.github.com",
  "gist.github.com",
  "x.com",
  "claude.dev"
]);
var WEB_SEARCH_TOOLS = new Set([
  "WebSearch",
  "web_search",
  "websearch"
]);
var WEB_FETCH_TOOLS = new Set([
  "WebFetch",
  "webfetch",
  "fetch"
]);

// apps/desktop/shared/orchestration.ts
var CONTROL_INPUT_MAX = 256 * 1024;
var LEAD_AGENTS = ["claude", "codex", "antigravity"];
var CONDUCTOR_AGENTS = [...LEAD_AGENTS, "opencode"];
var LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

// apps/desktop/electron/main/paths.ts
var APP_HOME_NAME = ".lanew";
var homeName = APP_HOME_NAME;
function appHomeDir() {
  return process.env.LANEWORK_HOME || import_node_path.join(import_node_os2.homedir(), homeName);
}

// apps/desktop/electron/main/git/repo-trust.ts
var import_node_crypto = require("node:crypto");
var import_promises = require("node:fs/promises");
var import_node_path2 = require("node:path");
var OFF = new Set(["false", "no", "off", "0", ""]);
var REMOTE_KEYS = new Set(["core.gitproxy", "core.alternaterefscommand"]);
var REMOTE_VARIABLES = [".uploadpack", ".receivepack", ".vcs"];
function riskyRemote(lower, value) {
  if (REMOTE_KEYS.has(lower) || lower.startsWith("protocol."))
    return true;
  if (lower.startsWith("remote."))
    return REMOTE_VARIABLES.some((name) => lower.endsWith(name)) || lower.endsWith("url") && runsHelper(value);
  if (lower.startsWith("credential."))
    return lower.endsWith("helper");
  if (lower.startsWith("url."))
    return runsHelper(lower.slice("url.".length));
  return false;
}
var runsHelper = (address) => /^\s*ext::/i.test(address);
function risky(key, value) {
  const lower = key.toLowerCase();
  if (lower.startsWith("filter."))
    return true;
  if (lower === "core.fsmonitor")
    return !OFF.has(value.trim().toLowerCase());
  if (lower === "core.hookspath")
    return true;
  if (lower === "core.sshcommand")
    return true;
  if (lower.startsWith("gpg."))
    return true;
  if (lower === "diff.external")
    return true;
  if (lower.startsWith("diff.") && (lower.endsWith(".command") || lower.endsWith(".textconv")))
    return true;
  return riskyRemote(lower, value);
}
async function commonDir(folder) {
  try {
    const raw = await gitReadOut(folder, ["rev-parse", "--git-common-dir"], {
      timeout: 5000
    });
    const dir = raw.trim();
    return dir ? import_node_path2.resolve(folder, dir) : null;
  } catch {
    return null;
  }
}
async function configFindings(folder) {
  const raw = await gitReadOut(folder, ["config", "--list", "--show-scope", "-z"], {
    timeout: 5000
  });
  const found = [];
  const parts = raw.split("\x00");
  for (let i = 0;i + 1 < parts.length; i += 2) {
    const scope = parts[i];
    if (scope !== "local" && scope !== "worktree")
      continue;
    const entry = parts[i + 1];
    const cut = entry.indexOf(`
`);
    const key = cut < 0 ? entry : entry.slice(0, cut);
    const value = cut < 0 ? "true" : entry.slice(cut + 1);
    if (risky(key, value))
      found.push({ kind: "config", key, value });
  }
  return found;
}
var SUBMODULES_AT_ONCE = 8;
async function submoduleFindings(folder, prefix = "") {
  const top = await gitReadOut(folder, ["rev-parse", "--show-toplevel"], {
    timeout: 5000
  }).then((out) => out.replace(/\r?\n$/, ""), () => null);
  if (!top)
    return [];
  const index = await gitReadOut(top, ["ls-files", "--stage", "-z"], {
    timeout: 15000,
    maxBuffer: 256 * 1024 * 1024
  });
  const paths = new Set;
  for (const entry of index.split("\x00"))
    if (entry.startsWith("160000 "))
      paths.add(entry.slice(entry.indexOf("\t") + 1));
  const waiting = [...paths];
  const found = [];
  const work = async () => {
    for (let path = waiting.pop();path; path = waiting.pop()) {
      const dir = import_node_path2.join(top, path);
      if (!await import_promises.stat(import_node_path2.join(dir, ".git")).catch(() => null))
        continue;
      const submodule = `${prefix}${path}`;
      const own = await configFindings(dir).catch(() => []);
      for (const finding of own)
        if (finding.kind === "config")
          found.push({ ...finding, submodule });
      found.push(...await submoduleFindings(dir, `${submodule}/`));
    }
  };
  await Promise.all(Array.from({ length: SUBMODULES_AT_ONCE }, work));
  return found;
}
async function hookFindings(dir) {
  const hooks = import_node_path2.join(dir, "hooks");
  const names = await import_promises.readdir(hooks).catch(() => []);
  const found = [];
  for (const name of names.sort()) {
    if (name.endsWith(".sample"))
      continue;
    const info = await import_promises.stat(import_node_path2.join(hooks, name)).catch(() => null);
    if (!info?.isFile())
      continue;
    if (process.platform !== "win32" && (info.mode & 73) === 0)
      continue;
    found.push({ kind: "hook", name });
  }
  return found;
}
async function scanRepoTrust(folder) {
  const dir = await commonDir(folder);
  if (!dir)
    return { risky: false, findings: [], gitDir: null };
  const [config, submodules, hooks] = await Promise.all([
    configFindings(folder).catch(() => []),
    submoduleFindings(folder),
    hookFindings(dir)
  ]);
  const findings = [...config, ...submodules, ...hooks];
  return { risky: findings.length > 0, findings, gitDir: dir };
}
function trustFingerprint(findings) {
  return findings.map((f) => f.kind === "hook" ? `hook:${f.name}` : `config:${f.submodule ? `${f.submodule}:` : ""}${f.key}=${f.value}`).sort().join(`
`);
}

class TrustStore {
  onChange;
  answers = new Map;
  constructor(initial = {}, onChange) {
    this.onChange = onChange;
    for (const [key, value] of Object.entries(initial))
      this.answers.set(key.startsWith(REPO_PREFIX) ? key : import_node_path2.resolve(key), value);
  }
  repoKey(scan) {
    if (!scan.gitDir)
      return null;
    const hash = import_node_crypto.createHash("sha1").update(trustFingerprint(scan.findings)).digest("hex").slice(0, 16);
    return `${REPO_PREFIX}${import_node_path2.resolve(scan.gitDir)}#${hash}`;
  }
  legacyKeys(folder, scan) {
    const keys = [import_node_path2.resolve(folder)];
    if (scan.gitDir && import_node_path2.basename(scan.gitDir) === ".git")
      keys.push(import_node_path2.resolve(import_node_path2.dirname(scan.gitDir)));
    return [...new Set(keys)];
  }
  lookup(folder, scan) {
    const key = this.repoKey(scan);
    const fingerprint = trustFingerprint(scan.findings);
    if (key) {
      const known = this.answers.get(key);
      if (known)
        return known;
    }
    for (const legacy of this.legacyKeys(folder, scan)) {
      const known = this.answers.get(legacy);
      if (known && known.fingerprint === fingerprint) {
        if (key) {
          this.answers.set(key, known);
          this.onChange?.(this.toJSON());
        }
        return known;
      }
    }
    return;
  }
  set(folder, answer, scan) {
    const key = this.repoKey(scan) ?? import_node_path2.resolve(folder);
    this.answers.set(key, {
      answer,
      fingerprint: trustFingerprint(scan.findings)
    });
    this.onChange?.(this.toJSON());
  }
  forget(folder, scan) {
    let changed = false;
    const drop = (key) => {
      if (key && this.answers.delete(key))
        changed = true;
    };
    if (!scan)
      drop(import_node_path2.resolve(folder));
    else {
      drop(this.repoKey(scan));
      for (const legacy of this.legacyKeys(folder, scan))
        drop(legacy);
    }
    if (changed)
      this.onChange?.(this.toJSON());
  }
  async decide(folder) {
    const scan = await scanRepoTrust(folder);
    if (!scan.risky)
      return { kind: "run" };
    const known = this.lookup(folder, scan);
    if (known)
      return known.answer === "trusted" ? { kind: "run" } : { kind: "restricted" };
    return { kind: "ask", scan };
  }
  toJSON() {
    return Object.fromEntries(this.answers);
  }
}
var REPO_PREFIX = "repo:";

// apps/desktop/electron/main/git/trust-gate.ts
var FRESH_MS = 60000;
var asker = null;
var store = null;
var fresh = new Map;
var pending = new Map;
function storeFile() {
  return import_node_path3.join(appHomeDir(), "repo-trust.json");
}
async function save(all) {
  const file = storeFile();
  await import_promises2.mkdir(import_node_path3.dirname(file), { recursive: true, mode: 448 });
  const temp = `${file}.${process.pid}.tmp`;
  await import_promises2.writeFile(temp, `${JSON.stringify(all, null, 2)}
`, { mode: 384 });
  await import_promises2.rename(temp, file);
}
function load() {
  store ??= import_promises2.readFile(storeFile(), "utf8").then((text) => JSON.parse(text)).catch(() => ({})).then((initial) => new TrustStore(initial, (all) => {
    save(all).catch(() => {});
  }));
  return store;
}
async function readsAllowed(folder) {
  return await readsVerdict(folder) === "run";
}
function readsVerdict(folder) {
  const key = import_node_path3.resolve(folder);
  const until = fresh.get(key);
  if (until !== undefined && until > Date.now())
    return Promise.resolve("run");
  const running = pending.get(key);
  if (running)
    return running;
  const decided = decide(key).catch(() => "unchecked").finally(() => pending.delete(key));
  pending.set(key, decided);
  return decided;
}
async function decide(folder) {
  const trust = await load();
  const verdict = await trust.decide(folder);
  if (verdict.kind === "run") {
    fresh.set(folder, Date.now() + FRESH_MS);
    return "run";
  }
  if (verdict.kind === "restricted")
    return "refused";
  if (!asker)
    return "unchecked";
  const answer = await asker(folder, verdict.scan);
  trust.set(folder, answer, verdict.scan);
  if (answer !== "trusted")
    return "refused";
  fresh.set(folder, Date.now() + FRESH_MS);
  return "run";
}

// apps/desktop/electron/hook/cli.ts
var import_node_child_process5 = require("node:child_process");
var import_node_fs4 = require("node:fs");
var import_node_os6 = require("node:os");
var import_node_path8 = require("node:path");

// apps/desktop/electron/main/auth/client.ts
var import_node_os3 = require("node:os");

// apps/desktop/electron/main/http-body.ts
var JSON_BODY_CAP = 8 * 1024 * 1024;
var ICON_BODY_CAP = 1024 * 1024;
var AUTH_BODY_CAP = 64 * 1024;
var PROBE_BODY_CAP = 64 * 1024;

class BodyTooLargeError extends Error {
  maxBytes;
  constructor(maxBytes) {
    super(`The response was larger than ${maxBytes} bytes.`);
    this.maxBytes = maxBytes;
    this.name = "BodyTooLargeError";
  }
}
async function readCappedBytes(response, maxBytes) {
  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) {
    await response.body?.cancel().catch(() => {});
    throw new BodyTooLargeError(maxBytes);
  }
  if (!response.body)
    return new Uint8Array(0);
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  for (;; ) {
    const { done, value } = await reader.read();
    if (done)
      break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => {});
      throw new BodyTooLargeError(maxBytes);
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}
async function readCapped(response, maxBytes) {
  return new TextDecoder().decode(await readCappedBytes(response, maxBytes));
}
async function readCappedJson(response, maxBytes = JSON_BODY_CAP) {
  return JSON.parse(await readCapped(response, maxBytes));
}

// apps/desktop/electron/main/auth/redirect.ts
var CALLBACK_PATH = LOOPBACK_CALLBACK_PATH;
function externalUrlOn(raw, origin) {
  if (typeof raw !== "string" || raw.length > 2048)
    return null;
  let url;
  let base;
  try {
    url = new URL(raw);
    base = new URL(origin);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:")
    return null;
  if (url.username || url.password)
    return null;
  if (url.origin !== base.origin)
    return null;
  return url.toString();
}
var USER_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function looksLikeUserCode(value) {
  if (typeof value !== "string" || value.length !== 9)
    return false;
  if (value[4] !== "-")
    return false;
  return [...value.replace("-", "")].every((c) => USER_CODE_ALPHABET.includes(c));
}

// apps/desktop/electron/main/auth/client.ts
var LOOPBACK_HOSTS2 = new Set(["127.0.0.1", "[::1]", "localhost"]);
var refusedApis = new Set;
function machineFacts(name) {
  const host = import_node_os3.hostname();
  return {
    name: (name || host || "desktop").slice(0, 120),
    hostname: host,
    os: process.platform,
    arch: process.arch
  };
}

class UnreachableError extends Error {
  constructor(api, cause) {
    super(`Could not reach the control plane at ${api} — check the network, or LANEWORK_API_URL. (${cause instanceof Error ? cause.message : String(cause)})`);
    this.name = "UnreachableError";
  }
}
function refused(api, status, detail) {
  if (status === 404)
    return new Error(`${api} has no CLI login endpoint (HTTP 404) — it is older than this app, or LANEWORK_API_URL points somewhere else.`);
  if (status === 429)
    return new Error(`${api} is rate limiting this machine (HTTP 429). Wait a minute and try again.`);
  if (status >= 500)
    return new Error(`${api} could not handle the request (HTTP ${status}). That is a fault on the control plane; nothing was changed here.`);
  return new Error(`${api} refused the request (HTTP ${status})${detail ? `: ${detail}` : ""}.`);
}
async function postJson(api, path, body, signal) {
  let res;
  try {
    res = await fetch(`${api}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(15000)]) : AbortSignal.timeout(15000)
    });
  } catch (cause) {
    if (signal?.aborted)
      throw cause;
    throw new UnreachableError(api, cause);
  }
  const data = await readCappedJson(res, AUTH_BODY_CAP).catch(() => ({}));
  return {
    status: res.status,
    ok: res.ok,
    data
  };
}
function str3(value, max = 2048) {
  return typeof value === "string" && value && value.length <= max ? value : null;
}
async function startLoopback(api, input, signal) {
  const { status, ok, data } = await postJson(api, paths.cliAuth(), {
    mode: "loopback",
    code_challenge: input.challenge,
    code_challenge_method: "S256",
    redirect_uri: input.redirectUri,
    state: input.state,
    ...input.facts
  }, signal);
  if (!ok)
    throw refused(api, status, str3(data.error, 200) ?? "");
  const id = str3(data.id, 64);
  const authorizeUrl = externalUrlOn(data.authorize_url, api);
  if (!id || !authorizeUrl)
    throw new Error(`${api} returned a login it did not describe (no id, or an authorize URL off its own origin).`);
  return { id, authorizeUrl };
}
async function startDevice(api, input, signal) {
  const { status, ok, data } = await postJson(api, paths.cliAuth(), {
    mode: "device",
    code_challenge: input.challenge,
    code_challenge_method: "S256",
    ...input.facts
  }, signal);
  if (!ok)
    throw refused(api, status, str3(data.error, 200) ?? "");
  const id = str3(data.id, 64);
  const deviceCode = str3(data.device_code, 200);
  const verificationUri = externalUrlOn(data.verification_uri, api);
  if (!id || !deviceCode || !verificationUri || !looksLikeUserCode(data.user_code))
    throw new Error(`${api} returned a device login it did not describe (missing code, or a verification URL off its own origin).`);
  const complete = externalUrlOn(data.verification_uri_complete, api) ?? verificationUri;
  const interval = Number(data.interval);
  return {
    id,
    deviceCode,
    userCode: data.user_code,
    verificationUri,
    verificationUriComplete: complete,
    interval: Number.isFinite(interval) && interval > 0 ? interval : 5
  };
}
async function redeem(api, grant, verifier, signal) {
  const { status, ok, data } = await postJson(api, paths.cliToken(), {
    ...grant.code ? { code: grant.code } : {},
    ...grant.deviceCode ? { device_code: grant.deviceCode } : {},
    code_verifier: verifier
  }, signal);
  const machineId = str3(data.machineId, 64);
  const secret = isMachineSecret(data.secret) ? data.secret : null;
  if (ok && machineId && secret)
    return { state: "issued", machineId, secret };
  if (ok && machineId && data.secret !== undefined && !secret)
    throw new Error(`${api} issued a credential this app does not recognise. Nothing was stored; try signing in again.`);
  switch (data.error) {
    case "authorization_pending":
      return { state: "pending" };
    case "slow_down":
      return { state: "slow_down" };
    case "access_denied":
      return { state: "denied" };
    case "expired_token":
      return { state: "expired" };
  }
  if (status === 401)
    throw new Error(`${api} rejected this sign-in — it expired, was already used, or was never approved. Try signing in again.`);
  throw refused(api, status, str3(data.error, 200) ?? "");
}

// apps/desktop/electron/main/auth/loopback.ts
var import_node_http = require("node:http");
var PORT_FROM = 8976;
var PORT_TO = 8986;
var WAIT_MS = 10 * 60 * 1000;
function page(heading, body) {
  return `<!doctype html><meta charset="utf-8">
<title>${heading}</title>
<style>body{font:15px/1.6 ui-sans-serif,system-ui,-apple-system,sans-serif;
color-scheme:light dark;display:grid;place-items:center;height:100vh;margin:0;text-align:center}
h1{font-size:1.2rem;margin:0 0 .3rem}p{margin:0;opacity:.65}</style>
<div><h1>${heading}</h1><p>${body}</p></div>`;
}
function bindFirstFree(server) {
  return (async () => {
    for (let port = PORT_FROM;port <= PORT_TO; port++) {
      const bound = await new Promise((resolve, reject) => {
        const onError = (error) => {
          server.removeListener("listening", onListening);
          if (error.code === "EADDRINUSE")
            resolve(false);
          else
            reject(error);
        };
        const onListening = () => {
          server.removeListener("error", onError);
          resolve(true);
        };
        server.once("error", onError);
        server.once("listening", onListening);
        server.listen(port, "127.0.0.1");
      });
      if (bound)
        return port;
    }
    throw new Error(`No free port between ${PORT_FROM} and ${PORT_TO} to receive the sign-in. Close whatever is using them, or use device sign-in.`);
  })();
}
async function listenForCallback(input) {
  let resolveHit = () => {};
  let rejectHit = () => {};
  const hit = new Promise((resolve, reject) => {
    resolveHit = resolve;
    rejectHit = reject;
  });
  const sockets = new Set;
  const server = import_node_http.createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method !== "GET" || url.pathname !== CALLBACK_PATH) {
      res.writeHead(404, { "Content-Type": "text/plain" }).end("not found");
      return;
    }
    if (url.searchParams.get("state") !== input.state) {
      res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" }).end(page("Ignored", "That callback did not come from this sign-in."));
      return;
    }
    const error = url.searchParams.get("error");
    if (error) {
      const denied = error === "access_denied";
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(denied ? page("Sign-in denied", "Nothing was connected. You can close this tab.") : page("Something went wrong", "The sign-in did not finish."));
      rejectHit(new Error(denied ? "The sign-in was denied in the browser. Nothing was connected." : `The sign-in failed (${error.slice(0, 64)}).`));
      return;
    }
    const code = url.searchParams.get("code");
    res.writeHead(code ? 200 : 400, {
      "Content-Type": "text/html; charset=utf-8"
    }).end(code ? page("Signed in", "You can close this tab and return to the app.") : page("Something went wrong", "No authorization code was returned."));
    if (code)
      resolveHit(code);
    else
      rejectHit(new Error("The control plane returned no authorization code."));
  });
  server.on("connection", (socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
  });
  const port = await bindFirstFree(server);
  const timer = new AbortController;
  try {
    await input.onPort(port);
    const expiry = new Promise((_resolve, reject) => {
      const id = setTimeout(() => reject(new Error("Timed out waiting for the browser. Nothing was changed.")), WAIT_MS);
      timer.signal.addEventListener("abort", () => clearTimeout(id));
    });
    const cancelled = new Promise((_resolve, reject) => {
      if (!input.signal)
        return;
      if (input.signal.aborted)
        reject(new Error("Sign-in cancelled."));
      input.signal.addEventListener("abort", () => reject(new Error("Sign-in cancelled.")));
    });
    return await Promise.race([hit, expiry, cancelled]);
  } finally {
    timer.abort();
    for (const socket of sockets)
      socket.destroy();
    server.closeAllConnections?.();
    server.close();
  }
}

// apps/desktop/electron/main/auth/pkce.ts
var import_node_crypto2 = require("node:crypto");
function pkcePair() {
  const verifier = import_node_crypto2.randomBytes(32).toString("base64url");
  const challenge = import_node_crypto2.createHash("sha256").update(verifier).digest().toString("base64url");
  return { verifier, challenge };
}
function newState() {
  return import_node_crypto2.randomBytes(16).toString("base64url");
}

// apps/desktop/electron/mcp-local/server.ts
var import_node_os4 = require("node:os");

// apps/desktop/shared/mcp-role.ts
var MCP_ROLE_ENV = "LANEWORK_MCP_ROLE";
var MCP_ROLE_WORKER = "worker";

// apps/desktop/electron/local-store/driver.ts
var import_node_module = require("node:module");
var import_node_path4 = require("node:path");
function sqliteDriverName() {
  return "Bun" in globalThis ? "bun:sqlite" : "node:sqlite";
}
function openRaw(path) {
  if (sqliteDriverName() === "bun:sqlite") {
    const load = import_node_module.createRequire(import_node_path4.join(process.cwd(), "noop.js"));
    const { Database } = load("bun:sqlite");
    return new Database(path, { create: true });
  }
  const sqlite = process.getBuiltinModule("node:sqlite");
  if (!sqlite)
    throw new Error("node:sqlite is not available in this runtime (needs Node 22.5 or later)");
  return new sqlite.DatabaseSync(path);
}
function openDatabase(path) {
  const raw = openRaw(path);
  const cache = new Map;
  return {
    exec(sql) {
      raw.exec(sql);
    },
    prepare(sql) {
      const cached = cache.get(sql);
      if (cached)
        return cached;
      const statement = raw.prepare(sql);
      const wrapped = {
        run: (...params) => statement.run(...params),
        get: (...params) => statement.get(...params) ?? undefined,
        all: (...params) => statement.all(...params)
      };
      cache.set(sql, wrapped);
      return wrapped;
    },
    close() {
      cache.clear();
      raw.close();
    }
  };
}
// apps/desktop/electron/local-store/ids.ts
var import_node_crypto3 = require("node:crypto");
function uuidv7(now = Date.now()) {
  const bytes = import_node_crypto3.randomBytes(16);
  let ms = BigInt(now);
  for (let index = 5;index >= 0; index -= 1) {
    bytes[index] = Number(ms & 0xffn);
    ms >>= 8n;
  }
  bytes[6] = bytes[6] & 15 | 112;
  bytes[8] = bytes[8] & 63 | 128;
  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
var UUID2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function isUuid(value) {
  return UUID2.test(value);
}
var RANK_WIDTH = 16;
var RANK_STEP = 1e6;
function rankString(value) {
  return String(value).padStart(RANK_WIDTH, "0");
}
function rankValue(rank) {
  const value = Number(rank);
  return Number.isFinite(value) ? value : 0;
}
function slugify(name) {
  const slug = name.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  return slug || "board";
}
function normalizeRepo(remote) {
  const value = remote.trim();
  if (!value)
    return null;
  let host;
  let path;
  const scp = value.match(/^(?:[^@/\s]+@)?([^:/\s]+):(?!\/\/)(.+)$/);
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) {
    let url;
    try {
      url = new URL(value);
    } catch {
      return null;
    }
    host = url.hostname;
    path = url.pathname;
  } else if (scp?.[1] && scp[2]) {
    host = scp[1];
    path = scp[2];
  } else {
    return null;
  }
  const parts = path.replace(/\.git\/?$/i, "").split("/").filter(Boolean);
  if (!host || parts.length < 2)
    return null;
  return [host.toLowerCase(), ...parts].join("/").toLowerCase();
}
function formatTaskId(category, seq) {
  return category.format.replace("{prefix}", category.prefix).replace("{seq}", String(seq).padStart(category.pad, "0"));
}
// apps/desktop/electron/local-store/backup.ts
var import_node_fs = require("node:fs");
var import_node_path5 = require("node:path");
var BACKUPS_KEPT = 2;

class DatabaseDamagedError extends Error {
  file;
  detail;
  backup;
  constructor(file, detail, backup) {
    super(`${file} is damaged (${detail}). Lanework left it as it is and did not start on an empty database in its place. ${backup ? `The newest backup is ${backup}: quit Lanework, move the damaged file away, along with its ${file}-wal and ${file}-shm if they are there, and copy the backup in its place.` : "There is no backup of it."}`);
    this.file = file;
    this.detail = detail;
    this.backup = backup;
    this.name = "DatabaseDamagedError";
  }
}
var pad = (value, width = 2) => String(value).padStart(width, "0");
function stamp(now) {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}-${pad(now.getMilliseconds(), 3)}`;
}
function fileOf(db) {
  const rows = db.prepare("PRAGMA database_list").all();
  const main = rows.find((row) => row.name === "main");
  const file = typeof main?.file === "string" ? main.file : "";
  return file || null;
}
function backupsOf(file) {
  const dir = import_node_path5.dirname(file);
  const prefix = `${import_node_path5.basename(file)}.backup-`;
  let names;
  try {
    names = import_node_fs.readdirSync(dir);
  } catch {
    return [];
  }
  return names.filter((name) => name.startsWith(prefix)).sort().reverse().map((name) => import_node_path5.join(dir, name));
}
function problems(db) {
  const rows = db.prepare("PRAGMA quick_check").all();
  const lines = rows.map((row) => String(Object.values(row)[0] ?? "")).filter((line) => line && line !== "ok");
  return lines.slice(0, 3);
}
function guardMigration(db, from, now = new Date) {
  if (from <= 0)
    return;
  const file = fileOf(db);
  if (!file)
    return;
  let found;
  try {
    found = problems(db);
  } catch (error) {
    found = [error instanceof Error ? error.message : String(error)];
  }
  if (found.length)
    throw new DatabaseDamagedError(file, `quick_check: ${found.join("; ")}`, backupsOf(file)[0] ?? null);
  let target = `${file}.backup-${stamp(now)}-v${from}`;
  for (let n = 2;import_node_fs.existsSync(target); n += 1)
    target = `${file}.backup-${stamp(now)}-v${from}-${n}`;
  try {
    db.prepare("VACUUM INTO ?").run(target);
    import_node_fs.chmodSync(target, 384);
  } catch (error) {
    throw new Error(`Could not back up ${file} before updating it (${error instanceof Error ? error.message : String(error)}). Nothing was changed.`);
  }
  for (const old of backupsOf(file).slice(BACKUPS_KEPT)) {
    try {
      import_node_fs.unlinkSync(old);
    } catch {}
  }
}
function explainOpenError(file, error) {
  if (error instanceof DatabaseDamagedError || file === ":memory:")
    return error;
  const message = error instanceof Error ? error.message : String(error);
  if (/not a database|malformed|corrupt|disk image/i.test(message))
    return new DatabaseDamagedError(file, message, backupsOf(file)[0] ?? null);
  return error;
}

// apps/desktop/electron/local-store/schema.ts
var MIGRATIONS = [
  `
  CREATE TABLE workspace (
    id          TEXT PRIMARY KEY,
    slug        TEXT NOT NULL,
    name        TEXT NOT NULL,
    repo_url    TEXT,
    config      TEXT NOT NULL DEFAULT '{}',
    task_heads  TEXT NOT NULL DEFAULT '{}',
    cloud_id    TEXT,
    synced_at   TEXT,
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL,
    deleted_at  TEXT
  );
  CREATE UNIQUE INDEX workspace_slug_live ON workspace(slug) WHERE deleted_at IS NULL;
  CREATE INDEX workspace_repo ON workspace(repo_url) WHERE deleted_at IS NULL;

  CREATE TABLE work_item (
    id            TEXT PRIMARY KEY,
    workspace_id  TEXT NOT NULL REFERENCES workspace(id),
    parent_id     TEXT REFERENCES work_item(id),
    task_id       TEXT,
    task_seq      INTEGER,
    category      TEXT,
    type          TEXT NOT NULL DEFAULT 'issue',
    title         TEXT NOT NULL,
    body          TEXT NOT NULL DEFAULT '',
    status        TEXT NOT NULL,
    priority      TEXT,
    tags          TEXT NOT NULL DEFAULT '[]',
    checklist     TEXT NOT NULL DEFAULT '[]',
    streams       TEXT NOT NULL DEFAULT '[]',
    checkpoint    TEXT,
    sort_key      TEXT NOT NULL,
    revision      INTEGER NOT NULL DEFAULT 1,
    change_seq    INTEGER NOT NULL DEFAULT 0,
    created_at    TEXT NOT NULL,
    updated_at    TEXT NOT NULL,
    deleted_at    TEXT,
    cloud_id      TEXT
  );
  CREATE UNIQUE INDEX work_item_task_id ON work_item(workspace_id, task_id) WHERE task_id IS NOT NULL;
  CREATE INDEX work_item_lane ON work_item(workspace_id, status, sort_key);
  CREATE INDEX work_item_changes ON work_item(workspace_id, change_seq);
  CREATE INDEX work_item_parent ON work_item(parent_id);

  CREATE TABLE meta (
    key   TEXT PRIMARY KEY,
    value TEXT
  );
  INSERT INTO meta(key, value) VALUES ('change_seq', '0');
  `,
  `
  ALTER TABLE workspace RENAME TO projects;
  ALTER TABLE work_item RENAME TO project_issues;
  ALTER TABLE project_issues RENAME COLUMN workspace_id TO project_id;

  DROP INDEX workspace_slug_live;
  DROP INDEX workspace_repo;
  CREATE UNIQUE INDEX projects_slug_live ON projects(slug) WHERE deleted_at IS NULL;
  CREATE INDEX projects_repo ON projects(repo_url) WHERE deleted_at IS NULL;

  DROP INDEX work_item_task_id;
  DROP INDEX work_item_lane;
  DROP INDEX work_item_changes;
  DROP INDEX work_item_parent;
  CREATE UNIQUE INDEX project_issues_task_id ON project_issues(project_id, task_id) WHERE task_id IS NOT NULL;
  CREATE INDEX project_issues_lane ON project_issues(project_id, status, sort_key);
  CREATE INDEX project_issues_changes ON project_issues(project_id, change_seq);
  CREATE INDEX project_issues_parent ON project_issues(parent_id);
  `
];
var ADDITIVE_COLUMNS = [
  { table: "project_issues", column: "started_at", type: "TEXT" },
  { table: "project_issues", column: "completed_at", type: "TEXT" },
  { table: "projects", column: "avatar", type: "TEXT" },
  { table: "projects", column: "move_lock", type: "TEXT" }
];
function hasColumns(db) {
  return ADDITIVE_COLUMNS.every(({ table, column }) => db.prepare(`PRAGMA table_info(${table})`).all().some((row) => row.name === column));
}
function addColumns(db) {
  for (const { table, column, type } of ADDITIVE_COLUMNS) {
    const has = db.prepare(`PRAGMA table_info(${table})`).all().some((row) => row.name === column);
    if (!has)
      db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${type}`);
  }
}
var SCHEMA_VERSION = MIGRATIONS.length;
function userVersion(db) {
  const row = db.prepare("PRAGMA user_version").get();
  return Number(row?.user_version ?? 0);
}
function migrate(db) {
  if (userVersion(db) === SCHEMA_VERSION && hasColumns(db))
    return SCHEMA_VERSION;
  const before = userVersion(db);
  if (before > 0 && before < SCHEMA_VERSION)
    guardMigration(db, before);
  db.exec("BEGIN IMMEDIATE");
  try {
    const from = userVersion(db);
    if (from > SCHEMA_VERSION)
      throw new Error(`local store is at schema ${from}, newer than this build (${SCHEMA_VERSION})`);
    for (let version = from;version < SCHEMA_VERSION; version += 1) {
      db.exec(MIGRATIONS[version]);
    }
    db.exec(`PRAGMA user_version = ${SCHEMA_VERSION}`);
    addColumns(db);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  return SCHEMA_VERSION;
}
// apps/desktop/electron/local-store/store.ts
var import_node_fs2 = require("node:fs");
var import_node_path6 = require("node:path");

// apps/desktop/electron/main/projects/review-defaults.ts
var DEFAULT_COLUMNS = [
  {
    key: "backlog",
    name: "Backlog",
    role: "intake",
    icon: "idea",
    tone: "violet"
  },
  {
    key: "todo",
    name: "To-Do",
    role: "start",
    icon: "circle-dashed",
    tone: "amber"
  },
  {
    key: "processing",
    name: "In Progress",
    role: "active",
    icon: "progress",
    tone: "blue"
  },
  {
    key: "review",
    name: "Review",
    role: "review",
    icon: "progress",
    tone: "teal"
  },
  { key: "done", name: "Done", role: "done", icon: "check", tone: "emerald" },
  {
    key: "dropped",
    name: "Archived",
    role: "archive",
    icon: "archive",
    tone: "neutral"
  }
];
var TASK_ID_FORMAT = "{prefix}-{seq}";
var TASK_ID_PAD = 2;
var DEFAULT_CATEGORIES = [
  {
    key: "product-design",
    name: "Product Design",
    prefix: "PD",
    tone: "violet"
  },
  { key: "frontend", name: "Frontend", prefix: "FE", tone: "sky" },
  { key: "backend", name: "Backend", prefix: "BE", tone: "emerald" },
  {
    key: "infrastructure",
    name: "Infrastructure",
    prefix: "INF",
    tone: "amber"
  },
  { key: "documentation", name: "Documentation", prefix: "DOC", tone: "teal" }
].map((category) => ({
  ...category,
  format: TASK_ID_FORMAT,
  pad: TASK_ID_PAD
}));
var TAG_MAX = 3;
// apps/desktop/shared/projects.ts
function countChecklist(items) {
  const groups = new Map;
  let done = 0;
  let total = 0;
  for (const item of items) {
    if (item.group) {
      groups.set(item.group, (groups.get(item.group) ?? false) || item.checked);
      continue;
    }
    total += 1;
    if (item.checked)
      done += 1;
  }
  for (const picked of groups.values()) {
    total += 1;
    if (picked)
      done += 1;
  }
  return { done, total };
}

// apps/desktop/electron/local-store/types.ts
var MOVING_MESSAGE = "This board is moving to the cloud; try again in a moment.";
var MOVED_MESSAGE = "This board moved to the cloud. Open the cloud copy to change it.";

class LocalStoreError extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.name = "LocalStoreError";
    this.code = code;
  }
}

// apps/desktop/electron/local-store/cards.ts
function invalid(message) {
  throw new LocalStoreError("invalid", message);
}
function parseJson(value, fallback) {
  if (typeof value !== "string" || !value)
    return fallback;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}
function checkTitle(title) {
  const value = typeof title === "string" ? title.trim() : "";
  if (!value || value.length > 300)
    invalid("title must be 1-300 characters");
  return value;
}
function checkType(type) {
  if (!WORK_ITEM_TYPES.includes(type))
    invalid(`type must be one of ${WORK_ITEM_TYPES.join(", ")}`);
  return type;
}
function checkPriority(priority) {
  if (priority === null || priority === undefined)
    return null;
  if (!PRIORITIES.includes(priority))
    invalid(`priority must be one of ${PRIORITIES.join(", ")}`);
  return priority;
}
function checkCategory(config, key) {
  if (key === null || key === undefined || key === "")
    return null;
  if (!config.categories.some((category) => category.key === key))
    invalid(`unknown category "${key}"`);
  return key;
}
function checkColumn(config, key) {
  if (!config.columns.some((column) => column.key === key))
    invalid(`unknown column "${key}"`);
  return key;
}
function intakeColumn(config) {
  const column = config.columns.find((entry) => entry.role === "intake") ?? [...config.columns].sort((a, b) => a.position - b.position)[0];
  if (!column)
    invalid("the board has no columns");
  return column.key;
}
function columnRoleOf(config, key) {
  return config.columns.find((column) => column.key === key)?.role ?? null;
}
function isClosedColumn(config, key) {
  const role = config.columns.find((column) => column.key === key)?.role;
  return role === "done" || role === "archive";
}
function normalizeTags(config, tags) {
  if (tags === undefined || tags === null)
    return [];
  if (!Array.isArray(tags))
    invalid("tags must be a list");
  const out = [];
  for (const tag of tags) {
    if (typeof tag !== "string")
      invalid("a tag must be text");
    const key = tag.trim().toLowerCase().replace(/\s+/g, "-").slice(0, 40);
    if (key && !out.includes(key))
      out.push(key);
  }
  if (config.tags.max > 0 && out.length > config.tags.max)
    invalid(`a card carries at most ${config.tags.max} tags`);
  if (config.tags.allowed.length > 0) {
    const stray = out.filter((tag) => !config.tags.allowed.includes(tag));
    if (stray.length > 0)
      invalid(`tags not allowed here: ${stray.join(", ")}`);
  }
  return out;
}
function normalizeStreams(input) {
  if (input === undefined || input === null)
    return [];
  if (!Array.isArray(input))
    invalid("streams must be a list");
  const list = input;
  const taken = new Set(list.map((entry) => entry?.key).filter((key) => !!key));
  let next = 0;
  const mint = () => {
    while (taken.has(`W${next}`))
      next += 1;
    const key = `W${next}`;
    taken.add(key);
    return key;
  };
  const streams = list.map((entry, position) => {
    if (!entry || typeof entry !== "object")
      invalid("a stream must be an object");
    const key = entry.key || mint();
    if (!/^W\d{1,3}$/.test(key))
      invalid(`stream key "${key}" must be W0…W999`);
    if (!entry.title?.trim())
      invalid(`stream ${key} needs a title`);
    if (!entry.goal?.trim())
      invalid(`stream ${key} needs a goal`);
    if (!STREAM_ROLES.includes(entry.role))
      invalid(`stream ${key} role must be one of ${STREAM_ROLES.join(", ")}`);
    const isolation = entry.isolation ?? "worktree";
    if (!STREAM_ISOLATIONS.includes(isolation))
      invalid(`stream ${key} isolation must be worktree or shared`);
    if (!Array.isArray(entry.owns) || entry.owns.length === 0)
      invalid(`stream ${key} must own at least one path`);
    for (const path of entry.owns)
      if (typeof path !== "string" || !path || /[*?[\]]/.test(path))
        invalid(`stream ${key} owns "${path}": exact paths only, no globs`);
    return {
      key,
      title: entry.title.trim(),
      goal: entry.goal.trim(),
      role: entry.role,
      owns: [...entry.owns],
      reads: [...entry.reads ?? []],
      dependsOn: [...entry.depends_on ?? []],
      isolation,
      position
    };
  });
  const keys = streams.map((stream) => stream.key);
  if (new Set(keys).size !== keys.length)
    invalid("two streams share a key");
  const owner = new Map;
  for (const stream of streams) {
    for (const path of stream.owns) {
      const other = owner.get(path);
      if (other)
        invalid(`streams ${other} and ${stream.key} both own ${path}`);
      owner.set(path, stream.key);
    }
    for (const dep of stream.dependsOn)
      if (!keys.includes(dep) || dep === stream.key)
        invalid(`stream ${stream.key} depends on unknown stream ${dep}`);
  }
  streamWaves(streams);
  return streams;
}
function streamWaves(streams) {
  const done = new Set;
  const waves = [];
  const left = [...streams].sort((a, b) => a.position - b.position);
  while (left.length > 0) {
    const wave = left.filter((stream) => stream.dependsOn.every((dep) => done.has(dep)));
    if (wave.length === 0)
      invalid("stream dependencies form a cycle");
    for (const stream of wave) {
      done.add(stream.key);
      left.splice(left.indexOf(stream), 1);
    }
    waves.push(wave.map((stream) => stream.key));
  }
  return waves;
}
function list3(paths) {
  return paths.map((path) => `- \`${path}\``).join(`
`);
}
var MAX_DECISIONS_CHARS = 3000;
function extractOutOfScope(body) {
  if (!body)
    return null;
  const lines = body.split(/\r?\n/);
  let inFence = false;
  let start = -1;
  for (let i = 0;i < lines.length; i++) {
    const line = lines[i];
    if (/^```/.test(line.trim()))
      inFence = !inFence;
    if (inFence)
      continue;
    if (/^##\s+out\s+of\s+scope\s*$/i.test(line.trim())) {
      start = i + 1;
      break;
    }
  }
  if (start === -1)
    return null;
  const collected = [];
  inFence = false;
  for (let i = start;i < lines.length; i++) {
    const line = lines[i];
    if (/^```/.test(line.trim()))
      inFence = !inFence;
    if (!inFence && /^#{1,2}\s+/.test(line))
      break;
    collected.push(line);
  }
  const text = collected.join(`
`).trim();
  return text.length > 0 ? text : null;
}
function formatDecisionsSection(checklist) {
  const approved = checklist.filter((item) => item.section === "decisions" && item.checked === true);
  if (!approved.length)
    return null;
  const header = [
    "## Decisions the user approved",
    "These decisions are binding. If your goal conflicts with any of them, stop and report instead of overriding them."
  ].join(`
`);
  const entries = approved.map((item) => `- ${item.key ? `${item.key}: ` : ""}${item.text}${item.note ? `
  Note: ${item.note}` : ""}`);
  const full = [header, ...entries].join(`
`);
  if (full.length <= MAX_DECISIONS_CHARS)
    return full;
  const keys = approved.map((item) => item.key ?? "(unkeyed)");
  const omittedLine = (omitted) => `Omitted (over 3,000-char limit): ${omitted.join(", ")}. Ask the lead to paste the parts that matter.`;
  const accepted = [];
  for (let i = 0;i < entries.length; i++) {
    const omitted = keys.slice(i + 1);
    const candidate = [
      header,
      ...accepted,
      entries[i],
      ...omitted.length ? [omittedLine(omitted)] : []
    ].join(`
`);
    if (candidate.length <= MAX_DECISIONS_CHARS)
      accepted.push(entries[i]);
    else
      break;
  }
  const remaining = keys.slice(accepted.length);
  return [
    header,
    ...accepted,
    ...remaining.length ? [omittedLine(remaining)] : []
  ].join(`
`);
}
function streamBrief(card, stream, checklist) {
  const id = card.taskId ? `${card.taskId} ` : "";
  const verify = checklist.filter((item) => item.section === "verify" && item.stream === stream.key);
  const decisionsSection = formatDecisionsSection(checklist);
  const outOfScope = extractOutOfScope(card.body);
  const readOnly = stream.role === "research";
  const lines = [
    `You are sub-agent for stream **${stream.key} (${stream.title})** of card **${id}"${card.title}"**.`,
    "",
    "## Goal",
    stream.goal
  ];
  if (decisionsSection)
    lines.push("", decisionsSection);
  if (outOfScope)
    lines.push("", "## Out of scope", outOfScope);
  lines.push("", "## Where you work", stream.isolation === "worktree" ? "In your own git worktree, which the lead created for this stream. Do not touch any other checkout." : "In the shared checkout the lead is using. Other streams may be working there too.");
  if (readOnly) {
    lines.push("", "Read only: change no files. Your output is your report.");
  } else {
    lines.push("", "## You own", "Write ONLY inside these paths (a path ending in `/` is a directory):", list3(stream.owns), "", "If another file must change, do not change it: say so in your report.");
  }
  if (stream.reads.length)
    lines.push("", "## Read first", list3(stream.reads));
  if (stream.dependsOn.length) {
    lines.push("", `Streams ${stream.dependsOn.join(", ")} finished before you started; their work is already in your checkout.`);
  }
  if (verify.length) {
    lines.push("", "## Done means", ...verify.map((item) => `- ${item.key ? `${item.key}: ` : ""}${item.text}`));
  }
  lines.push("", "## Rules", "- Do not commit, push, or rewrite git history; the lead merges.", "- Do not tick checklist boxes; report what you verified and how.", "- Do not call the Lanework MCP.", stream.isolation === "worktree" ? "- You may run typecheck, build and the tests of your stream inside your worktree; the lead runs the gate and e2e after merging." : "- Do not run build, Playwright or the gate.", "", "## Report", "Files changed, commands run with pass/fail, what was skipped or not checked, and anything the next stream must know.");
  return lines.join(`
`);
}
function buildDispatch(card, streams, checklist) {
  if (streams.length === 0)
    return null;
  const briefs = {};
  for (const stream of streams)
    briefs[stream.key] = streamBrief(card, stream, checklist);
  return { waves: streamWaves(streams), briefs };
}
var CHECKLIST_TEXT_MAX = 2000;
function normalizeChecklist(input, options) {
  if (input === undefined || input === null)
    return [];
  if (!Array.isArray(input))
    invalid("checklist must be a list");
  const rows = input;
  const before = new Map((options.previous ?? []).map((item) => [item.key, item]));
  const taken = new Set(rows.map((row) => row?.key).filter((key) => !!key));
  const seen = { decisions: 0, verify: 0 };
  const mint = (section) => {
    const prefix = section === "verify" ? "V" : "D";
    let key;
    do {
      seen[section] += 1;
      key = `${prefix}${seen[section]}`;
    } while (taken.has(key));
    taken.add(key);
    return key;
  };
  const streamKeys = new Set(options.streams.map((stream) => stream.key));
  const items = rows.map((row) => {
    if (!row || typeof row !== "object")
      invalid("a checklist item must be an object");
    const prev = row.key ? before.get(row.key) : undefined;
    const section = row.section ?? prev?.section ?? "decisions";
    if (!CHECKLIST_SECTIONS.includes(section))
      invalid(`section must be decisions or verify`);
    const text = typeof row.text === "string" ? row.text.trim() : "";
    if (!text || text.length > CHECKLIST_TEXT_MAX)
      invalid(`checklist text must be 1-${CHECKLIST_TEXT_MAX} characters`);
    const checked = row.checked ?? prev?.checked ?? false;
    const checkedAt = checked ? row.checkedAt ?? (prev?.checked ? prev.checkedAt : null) ?? options.now : null;
    const stream = row.stream === undefined ? prev?.stream ?? null : row.stream ?? null;
    if (stream !== null) {
      if (section !== "verify")
        invalid("only a verify item can carry a stream");
      if (!streamKeys.has(stream))
        invalid(`unknown stream ${stream}`);
    }
    return {
      key: row.key || mint(section),
      section,
      text,
      checked,
      checkedAt,
      note: row.note === undefined ? prev?.note ?? null : row.note ?? null,
      group: row.group === undefined ? prev?.group ?? null : row.group ?? null,
      stream
    };
  });
  const keys = items.map((item) => item.key);
  if (new Set(keys).size !== keys.length)
    invalid("two checklist items share a key");
  return items;
}
function checkChecklistStreams(checklist, streams) {
  const keys = new Set(streams.map((stream) => stream.key));
  for (const item of checklist)
    if (item.stream && !keys.has(item.stream))
      invalid(`checklist item ${item.key} names unknown stream ${item.stream}`);
}
function clip(value, max) {
  if (typeof value !== "string")
    return null;
  const text = value.trim();
  return text ? text.slice(0, max) : null;
}
function normalizeCheckpoint(request) {
  const summary = clip(request?.summary, 6000);
  if (!summary)
    invalid("a checkpoint needs a summary");
  const git = request.git ? {
    branch: clip(request.git.branch, 200),
    head: clip(request.git.head, 100),
    wipRef: clip(request.git.wipRef, 300),
    wipSha: clip(request.git.wipSha, 100),
    diffStat: clip(request.git.diffStat, 4000)
  } : null;
  const content = {
    request: clip(request.request, 2000),
    summary,
    nextStep: clip(request.nextStep, 1000),
    files: (request.files ?? []).filter((file) => typeof file === "string" && !!file).slice(-100),
    commands: (request.commands ?? []).filter((entry) => entry && typeof entry.command === "string").slice(-30).map((entry) => ({
      command: entry.command.slice(0, 500),
      ok: typeof entry.ok === "boolean" ? entry.ok : null
    })),
    host: clip(request.host, 200),
    session: clip(request.session, 200),
    git
  };
  if (Buffer.byteLength(JSON.stringify(content)) > CHECKPOINT_MAX_BYTES)
    invalid(`a checkpoint weighs at most ${CHECKPOINT_MAX_BYTES} bytes`);
  return content;
}
function keepCheckpoints(list) {
  const recent = list.slice(0, CHECKPOINTS_KEPT);
  if (recent.some((entry) => entry.nextStep))
    return recent;
  const withStep = list.slice(CHECKPOINTS_KEPT).find((entry) => entry.nextStep);
  return withStep ? [...recent, withStep] : recent;
}
function latestCheckpoint(list) {
  const newest = list[0];
  if (!newest)
    return null;
  if (newest.nextStep)
    return { ...newest, nextStepFrom: null };
  const older = list.slice(1).find((entry) => entry.nextStep);
  if (!older)
    return { ...newest, nextStepFrom: null };
  return {
    ...newest,
    nextStep: older.nextStep,
    nextStepFrom: {
      id: older.id,
      agent: older.agent,
      createdAt: older.createdAt
    }
  };
}
var MAX_QUERY_TERMS = 5;
function queryTerms(query) {
  return (query ?? "").trim().split(/\s+/).filter(Boolean).slice(0, MAX_QUERY_TERMS);
}
function snippetAround(text, term, max, prefix = "") {
  const flat = text.replace(/\s+/g, " ").trim();
  const at = flat.toLowerCase().indexOf(term.toLowerCase());
  if (at < 0)
    return null;
  const room = Math.max(1, max - prefix.length);
  if (flat.length <= room)
    return prefix + flat;
  const span = Math.max(1, room - 2);
  let start = Math.max(0, at - Math.floor((span - term.length) / 4));
  if (start + span > flat.length)
    start = Math.max(0, flat.length - span);
  const end = Math.min(flat.length, start + span);
  const out = `${prefix}${start > 0 ? "…" : ""}${flat.slice(start, end)}${end < flat.length ? "…" : ""}`;
  return out.slice(0, max);
}
function matchOf(card, checklist, terms, max) {
  const has = (text, term) => text.toLowerCase().includes(term.toLowerCase());
  const everywhere = terms.every((term) => has(card.title, term) || has(card.body, term) || checklist.some((item) => has(item.text, term)));
  if (!everywhere)
    return null;
  for (const term of terms) {
    const hit = snippetAround(card.title, term, max);
    if (hit)
      return { match: hit };
  }
  if (card.body)
    for (const term of terms) {
      const hit = snippetAround(card.body, term, max);
      if (hit)
        return { match: hit };
    }
  for (const item of checklist)
    for (const term of terms) {
      const hit = snippetAround(item.text, term, max, `${item.key}: `);
      if (hit)
        return { match: hit };
    }
  return { match: undefined };
}
function toCard(row) {
  const checklist = parseJson(row.checklist, []);
  return {
    id: row.id,
    workspaceId: row.project_id,
    seq: Number(row.change_seq),
    revision: Number(row.revision),
    type: row.type,
    parentId: row.parent_id,
    columnKey: row.status,
    rank: row.sort_key,
    title: row.title,
    body: row.body,
    priority: row.priority ?? null,
    estimate: null,
    categoryKey: row.category,
    taskId: row.task_id,
    tags: parseJson(row.tags, []),
    checklistProgress: countChecklist(checklist),
    streams: parseJson(row.streams, []),
    metadata: null,
    source: null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    startedAt: row.started_at ?? null,
    completedAt: row.completed_at ?? null,
    dueAt: null,
    archivedAt: row.deleted_at
  };
}
function toCardDetail(row) {
  const card = toCard(row);
  const checklist = parseJson(row.checklist, []);
  return {
    ...card,
    checklist,
    dispatch: buildDispatch(card, card.streams, checklist),
    assignees: { users: [], agents: [] },
    links: [],
    attachments: [],
    subscribers: [],
    subscribed: false,
    favorite: false,
    commentCount: 0
  };
}

// apps/desktop/electron/local-store/db.ts
class SqlStore {
  path;
  #db;
  #depth = 0;
  constructor(db, path) {
    this.#db = db;
    this.path = path;
  }
  get db() {
    if (!this.#db)
      throw this.closedError();
    return this.#db;
  }
  close() {
    this.#db?.close();
    this.#db = null;
  }
  get(sql, ...params) {
    return this.db.prepare(sql).get(...params);
  }
  all(sql, ...params) {
    return this.db.prepare(sql).all(...params);
  }
  run(sql, ...params) {
    return Number(this.db.prepare(sql).run(...params).changes);
  }
  write(fn) {
    if (this.#depth > 0)
      return fn();
    const db = this.db;
    db.exec("BEGIN IMMEDIATE");
    this.#depth += 1;
    try {
      this.begin();
      const result = fn();
      db.exec("COMMIT");
      return result;
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    } finally {
      this.#depth -= 1;
    }
  }
  begin() {}
}

// apps/desktop/electron/local-store/store.ts
var DATA_FILE_NAME = "data.sqlite";
function localStorePath() {
  return import_node_path6.join(appHomeDir(), DATA_FILE_NAME);
}
function defaultBoardConfig() {
  return {
    columns: DEFAULT_COLUMNS.map((column, position) => ({
      ...column,
      position
    })),
    categories: DEFAULT_CATEGORIES.map((category, position) => ({
      ...category,
      position
    })),
    labels: [],
    tags: { max: TAG_MAX, allowed: [] }
  };
}
function toProject(row) {
  const stored = parseJson(row.config, {});
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    repo: row.repo_url,
    config: { ...defaultBoardConfig(), ...stored },
    taskHeads: parseJson(row.task_heads, {}),
    cloudId: row.cloud_id,
    syncedAt: row.synced_at,
    avatar: row.avatar ? parseProjectAvatar(parseJson(row.avatar, null)) : null,
    moveLock: row.move_lock ? parseMoveLock(row.move_lock) : null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at
  };
}
function parseMoveLock(raw) {
  const value = parseJson(raw, null);
  return {
    id: typeof value?.id === "string" && value.id ? value.id : raw,
    startedAt: typeof value?.startedAt === "string" ? value.startedAt : "",
    repo: typeof value?.repo === "string" ? value.repo : null
  };
}
function checkWritable(project, asMove, options = {}) {
  if (project.moveLock && project.moveLock.id !== asMove)
    throw new LocalStoreError("locked", MOVING_MESSAGE);
  if (options.moved !== false && project.syncedAt)
    throw new LocalStoreError("locked", MOVED_MESSAGE);
}
function notFound(what) {
  throw new LocalStoreError("not_found", `${what} not found`);
}
function invalid2(message) {
  throw new LocalStoreError("invalid", message);
}

class LocalStore extends SqlStore {
  #seq = 0;
  closedError() {
    return new LocalStoreError("closed", "local store is closed");
  }
  begin() {
    const row = this.get("UPDATE meta SET value = CAST(CAST(value AS INTEGER) + 1 AS TEXT) WHERE key = 'change_seq' RETURNING value");
    this.#seq = Number(row?.value ?? 0);
  }
  transaction(fn) {
    return this.write(fn);
  }
  dataVersion() {
    const row = this.get("SELECT value FROM meta WHERE key = 'change_seq'");
    return Number(row?.value ?? 0);
  }
  #now() {
    return new Date().toISOString();
  }
  listProjects(options = {}) {
    const rows = this.all(options.includeDeleted ? "SELECT * FROM projects ORDER BY created_at, id" : "SELECT * FROM projects WHERE deleted_at IS NULL ORDER BY created_at, id");
    return rows.map(toProject);
  }
  getProject(ref) {
    const row = this.get("SELECT * FROM projects WHERE (id = ? OR slug = ?) AND deleted_at IS NULL", ref, ref);
    return row ? toProject(row) : null;
  }
  #project(ref) {
    return this.getProject(ref) ?? notFound(`project ${ref}`);
  }
  #uniqueSlug(base, except) {
    let slug = base;
    for (let n = 2;; n += 1) {
      const clash = this.get("SELECT id FROM projects WHERE slug = ? AND deleted_at IS NULL", slug);
      if (!clash || clash.id === except)
        return slug;
      slug = `${base}-${n}`;
    }
  }
  createProject(input) {
    const name = input.name?.trim();
    if (!name)
      invalid2("a project needs a name");
    const repo = input.repo ? normalizeRepo(input.repo) : null;
    if (input.repo && !repo)
      invalid2(`not a git remote: ${input.repo}`);
    const config = { ...defaultBoardConfig(), ...input.config };
    checkConfig(config);
    return this.write(() => {
      const id = uuidv7();
      const now = this.#now();
      const slug = this.#uniqueSlug(slugify(input.slug || name));
      if (repo)
        this.#releaseRepo(repo, now);
      this.run(`INSERT INTO projects (id, slug, name, repo_url, config, task_heads, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, '{}', ?, ?)`, id, slug, name, repo, JSON.stringify(config), now, now);
      return this.#project(id);
    });
  }
  updateProject(ref, input, options = {}) {
    return this.write(() => {
      const current = this.#project(ref);
      checkWritable(current, options.asMove, { moved: false });
      const name = input.name === undefined ? current.name : input.name.trim();
      if (!name)
        invalid2("a project needs a name");
      const slug = input.slug === undefined ? current.slug : this.#uniqueSlug(slugify(input.slug), current.id);
      const config = input.config ? { ...current.config, ...input.config } : current.config;
      checkConfig(config);
      let avatar = current.avatar;
      if (input.avatar !== undefined) {
        avatar = input.avatar === null ? null : parseProjectAvatar(input.avatar);
        if (input.avatar !== null && !avatar)
          invalid2("that avatar is not one");
      }
      this.run(`UPDATE projects SET name = ?, slug = ?, config = ?, avatar = ?, cloud_id = ?, synced_at = ?, updated_at = ?
         WHERE id = ?`, name, slug, JSON.stringify(config), avatar ? JSON.stringify(avatar) : null, input.cloudId === undefined ? current.cloudId : input.cloudId, input.syncedAt === undefined ? current.syncedAt : input.syncedAt, this.#now(), current.id);
      return this.#project(current.id);
    });
  }
  deleteProject(ref) {
    this.write(() => {
      const current = this.#project(ref);
      checkWritable(current, undefined, { moved: false });
      const now = this.#now();
      this.run("UPDATE projects SET deleted_at = ?, updated_at = ? WHERE id = ?", now, now, current.id);
    });
  }
  #releaseRepo(repo, now) {
    this.run("UPDATE projects SET repo_url = NULL, updated_at = ? WHERE repo_url = ? AND deleted_at IS NULL", now, repo);
  }
  linkRepo(ref, remote) {
    const repo = remote === null ? null : normalizeRepo(remote);
    if (remote !== null && !repo)
      invalid2(`not a git remote: ${remote}`);
    return this.write(() => {
      const current = this.#project(ref);
      checkWritable(current, undefined, { moved: false });
      const now = this.#now();
      if (repo)
        this.#releaseRepo(repo, now);
      this.run("UPDATE projects SET repo_url = ?, updated_at = ? WHERE id = ?", repo, now, current.id);
      return this.#project(current.id);
    });
  }
  lockForMove(ref, lock) {
    return this.write(() => {
      const current = this.#project(ref);
      if (current.syncedAt)
        throw new LocalStoreError("locked", MOVED_MESSAGE);
      if (current.moveLock && current.moveLock.id !== lock.id)
        throw new LocalStoreError("locked", MOVING_MESSAGE);
      const held = {
        id: lock.id,
        startedAt: current.moveLock?.startedAt || this.#now(),
        repo: lock.repo
      };
      this.run("UPDATE projects SET move_lock = ? WHERE id = ?", JSON.stringify(held), current.id);
      return held;
    });
  }
  releaseMoveLock(ref, id) {
    return this.write(() => {
      const current = this.getProject(ref);
      if (!current?.moveLock)
        return false;
      if (id !== undefined && current.moveLock.id !== id)
        return false;
      this.run("UPDATE projects SET move_lock = NULL WHERE id = ?", current.id);
      return true;
    });
  }
  findProjectsByRepo(remote) {
    const repo = normalizeRepo(remote);
    if (!repo)
      return [];
    return this.all("SELECT * FROM projects WHERE repo_url = ? AND deleted_at IS NULL ORDER BY created_at, id", repo).map(toProject);
  }
  boardSummaries(remote) {
    const list = remote === undefined ? this.listProjects() : this.findProjectsByRepo(remote);
    const head = this.dataVersion();
    return list.map((project) => ({
      workspaceId: project.id,
      name: project.name,
      role: "owner",
      changeSeq: head,
      repo: project.repo
    }));
  }
  boardConfig(ref) {
    const project = this.#project(ref);
    return {
      workspaceId: project.id,
      role: "owner",
      changeSeq: this.dataVersion(),
      migratedAt: null,
      tags: project.config.tags,
      columns: project.config.columns,
      categories: project.config.categories,
      labels: project.config.labels,
      members: []
    };
  }
  #taskIdTaken(projectId, taskId) {
    return !!this.get("SELECT 1 AS hit FROM project_issues WHERE project_id = ? AND task_id = ?", projectId, taskId);
  }
  #setHead(project, category, seq) {
    const heads = { ...project.taskHeads };
    if ((heads[category] ?? 0) >= seq)
      return;
    heads[category] = seq;
    project.taskHeads = heads;
    this.run("UPDATE projects SET task_heads = ? WHERE id = ?", JSON.stringify(heads), project.id);
  }
  #mintTaskId(project, categoryKey) {
    const category = project.config.categories.find((entry) => entry.key === categoryKey);
    if (!category)
      invalid2(`unknown category "${categoryKey}"`);
    let seq = (project.taskHeads[categoryKey] ?? 0) + 1;
    while (this.#taskIdTaken(project.id, formatTaskId(category, seq)))
      seq += 1;
    this.#setHead(project, categoryKey, seq);
    return { taskId: formatTaskId(category, seq), taskSeq: seq };
  }
  #lane(projectId, status, except) {
    return this.all(`SELECT * FROM project_issues WHERE project_id = ? AND status = ? AND deleted_at IS NULL AND id != ?
       ORDER BY sort_key, id`, projectId, status, except ?? "");
  }
  #rankFor(projectId, status, placement, self) {
    for (let attempt = 0;attempt < 2; attempt += 1) {
      const lane = this.#lane(projectId, status, self);
      const values = lane.map((row) => rankValue(row.sort_key));
      let low;
      let high;
      const anchor = placement?.after ?? placement?.before ?? null;
      if (anchor) {
        const index = lane.findIndex((row) => row.id === anchor);
        if (index < 0)
          invalid2(`placement card ${anchor} is not in lane ${status}`);
        if (placement?.after) {
          low = values[index];
          high = values[index + 1] ?? null;
        } else {
          low = index > 0 ? values[index - 1] : null;
          high = values[index];
        }
      } else {
        low = values.at(-1) ?? null;
        high = null;
      }
      if (high === null)
        return rankString((low ?? 0) + RANK_STEP);
      const from = low ?? 0;
      if (high - from > 1)
        return rankString(Math.floor((from + high) / 2));
      lane.forEach((row, index) => {
        this.run("UPDATE project_issues SET sort_key = ?, change_seq = ? WHERE id = ?", rankString((index + 1) * RANK_STEP), this.#seq, row.id);
      });
    }
    return invalid2("could not place the card");
  }
  #row(id) {
    return this.get("SELECT * FROM project_issues WHERE id = ?", id);
  }
  #resolve(ref, options = {}) {
    let row;
    if (isUuid(ref))
      row = this.#row(ref);
    else {
      if (!options.project)
        invalid2(`task id ${ref} needs a project`);
      const project = this.#project(options.project);
      row = this.get("SELECT * FROM project_issues WHERE project_id = ? AND task_id = ?", project.id, ref.toUpperCase());
    }
    if (!row || row.deleted_at && !options.includeDeleted)
      return notFound(`card ${ref}`);
    if (options.project) {
      const project = this.#project(options.project);
      if (row.project_id !== project.id)
        return notFound(`card ${ref}`);
    } else if (!this.getProject(row.project_id)) {
      return notFound(`card ${ref}`);
    }
    return row;
  }
  getWorkItem(ref, options = {}) {
    try {
      return toCardDetail(this.#resolve(ref, options));
    } catch (error) {
      if (error instanceof LocalStoreError && error.code === "not_found")
        return null;
      throw error;
    }
  }
  listWorkItems(projectRef, query = {}) {
    const project = this.#project(projectRef);
    const where = ["project_id = ?"];
    const params = [project.id];
    if (!query.includeDeleted)
      where.push("deleted_at IS NULL");
    if (query.column) {
      where.push("status = ?");
      params.push(query.column);
    }
    if (query.category === "none")
      where.push("category IS NULL");
    else if (query.category) {
      where.push("category = ?");
      params.push(query.category);
    }
    if (query.parent === "none")
      where.push("parent_id IS NULL");
    else if (query.parent) {
      where.push("parent_id = ?");
      params.push(query.parent);
    }
    if (query.priority === "none")
      where.push("priority IS NULL");
    else if (query.priority) {
      where.push("priority = ?");
      params.push(query.priority);
    }
    if (query.tag) {
      where.push("EXISTS (SELECT 1 FROM json_each(tags) WHERE json_each.value = ?)");
      params.push(query.tag.toLowerCase());
    }
    return this.all(`SELECT * FROM project_issues WHERE ${where.join(" AND ")} ORDER BY status, sort_key, id`, ...params).map(toCard);
  }
  listChanges(projectRef, since) {
    const project = this.#project(projectRef);
    const head = this.dataVersion();
    const items = this.all("SELECT * FROM project_issues WHERE project_id = ? AND change_seq > ? ORDER BY change_seq, id", project.id, since).map(toCard);
    return { head, items };
  }
  #checkParent(projectId, parentId, self) {
    if (!parentId)
      return null;
    let cursor = parentId;
    for (let depth = 0;cursor; depth += 1) {
      if (cursor === self || depth > 100)
        invalid2("a card cannot hang under itself");
      const row = this.#row(cursor);
      if (!row || row.deleted_at || row.project_id !== projectId)
        notFound(`parent card ${cursor}`);
      cursor = row.parent_id;
    }
    return parentId;
  }
  createWorkItem(projectRef, input, options = {}) {
    return this.write(() => {
      const project = this.#project(projectRef);
      checkWritable(project, options.asMove);
      const { config } = project;
      const now = this.#now();
      const title = checkTitle(input.title);
      const type = checkType(input.type ?? "issue");
      const priority = checkPriority(input.priority);
      const category = checkCategory(config, input.categoryKey);
      const status = input.columnKey ? checkColumn(config, input.columnKey) : intakeColumn(config);
      const tags = normalizeTags(config, input.tags);
      const streams = normalizeStreams(input.streams);
      const restore = input.restore ?? null;
      const checklist = normalizeChecklist(restore?.checklist ?? input.checklist, {
        now,
        streams
      });
      const parentId = this.#checkParent(project.id, input.parentId ?? null);
      let taskId = null;
      let taskSeq = null;
      if (restore && (restore.taskId || restore.taskSeq)) {
        if (!restore.taskId || !restore.taskSeq)
          invalid2("restore.taskId and restore.taskSeq come together");
        if (!category)
          invalid2("restoring a task id needs a category");
        if (!Number.isInteger(restore.taskSeq) || restore.taskSeq < 1)
          invalid2("restore.taskSeq must be a positive integer");
        taskId = restore.taskId.toUpperCase();
        taskSeq = restore.taskSeq;
        if (this.#taskIdTaken(project.id, taskId))
          throw new LocalStoreError("conflict", `task id ${taskId} is taken`);
        this.#setHead(project, category, taskSeq);
      } else if (category) {
        ({ taskId, taskSeq } = this.#mintTaskId(project, category));
      }
      const id = uuidv7();
      const rank = this.#rankFor(project.id, status, input.placement);
      this.run(`INSERT INTO project_issues (id, project_id, parent_id, task_id, task_seq, category, type, title, body,
           status, priority, tags, checklist, streams, checkpoint, sort_key, revision, change_seq,
           created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, 1, ?, ?, ?)`, id, project.id, parentId, taskId, taskSeq, category, type, title, input.body ?? "", status, priority, JSON.stringify(tags), JSON.stringify(checklist), JSON.stringify(streams), rank, this.#seq, restore?.createdAt ?? now, restore?.updatedAt ?? now);
      return toCardDetail(this.#row(id));
    });
  }
  #checkRevision(row, options) {
    if (options?.ifRevision !== undefined && options.ifRevision !== Number(row.revision))
      throw new LocalStoreError("conflict", `card is at revision ${row.revision}, not ${options.ifRevision}`);
  }
  #touch(id, sets, params) {
    this.run(`UPDATE project_issues SET ${[...sets, "revision = revision + 1", "change_seq = ?", "updated_at = ?"].join(", ")}
       WHERE id = ?`, ...params, this.#seq, this.#now(), id);
    return toCardDetail(this.#row(id));
  }
  updateWorkItem(ref, input, options = {}) {
    return this.write(() => {
      const row = this.#resolve(ref, options);
      const project = this.#project(row.project_id);
      checkWritable(project, options.asMove);
      this.#checkRevision(row, options);
      const { config } = project;
      const sets = [];
      const params = [];
      const set = (column, value) => {
        sets.push(`${column} = ?`);
        params.push(value);
      };
      if (input.title !== undefined)
        set("title", checkTitle(input.title));
      if (input.type !== undefined)
        set("type", checkType(input.type));
      if (input.body !== undefined)
        set("body", input.body ?? "");
      if (input.priority !== undefined)
        set("priority", checkPriority(input.priority));
      if (input.tags !== undefined)
        set("tags", JSON.stringify(normalizeTags(config, input.tags)));
      if (input.parentId !== undefined)
        set("parent_id", this.#checkParent(project.id, input.parentId, row.id));
      if (input.cloudId !== undefined)
        set("cloud_id", input.cloudId);
      if (input.categoryKey !== undefined) {
        const category = checkCategory(config, input.categoryKey);
        set("category", category);
        if (category && !row.task_id) {
          const minted = this.#mintTaskId(project, category);
          set("task_id", minted.taskId);
          set("task_seq", minted.taskSeq);
        }
      }
      const streams = input.streams !== undefined ? normalizeStreams(input.streams) : parseJson(row.streams, []);
      if (input.streams !== undefined)
        set("streams", JSON.stringify(streams));
      const previous = parseJson(row.checklist, []);
      const checklist = input.checklist !== undefined ? normalizeChecklist(input.checklist, {
        now: this.#now(),
        previous,
        streams
      }) : previous;
      checkChecklistStreams(checklist, streams);
      if (input.checklist !== undefined)
        set("checklist", JSON.stringify(checklist));
      return this.#touch(row.id, sets, params);
    });
  }
  deleteWorkItem(ref, options = {}) {
    return this.write(() => {
      const row = this.#resolve(ref, options);
      checkWritable(this.#project(row.project_id), options.asMove);
      this.#checkRevision(row, options);
      return this.#touch(row.id, ["deleted_at = ?", "checkpoint = NULL"], [this.#now()]);
    });
  }
  restoreWorkItem(ref, options = {}) {
    return this.write(() => {
      const row = this.#resolve(ref, { ...options, includeDeleted: true });
      checkWritable(this.#project(row.project_id), undefined);
      if (!row.deleted_at)
        return toCardDetail(row);
      const rank = this.#rankFor(row.project_id, row.status, null, row.id);
      return this.#touch(row.id, ["deleted_at = NULL", "sort_key = ?"], [rank]);
    });
  }
  setStatus(ref, columnKey, options = {}) {
    return this.write(() => {
      const row = this.#resolve(ref, options);
      const project = this.#project(row.project_id);
      checkWritable(project, options.asMove);
      this.#checkRevision(row, options);
      const { config } = project;
      const status = columnKey ? checkColumn(config, columnKey) : row.status;
      if (status === row.status && !options.placement)
        return toCardDetail(row);
      const rank = this.#rankFor(row.project_id, status, options.placement, row.id);
      const sets = ["status = ?", "sort_key = ?"];
      const values = [status, rank];
      if (isClosedColumn(config, status))
        sets.push("checkpoint = NULL");
      const role = columnRoleOf(config, status);
      if (role === "active" && !row.started_at) {
        sets.push("started_at = ?");
        values.push(this.#now());
      } else if (role === "done" && !row.completed_at) {
        sets.push("completed_at = ?");
        values.push(this.#now());
      }
      return this.#touch(row.id, sets, values);
    });
  }
  toggleChecklistItem(ref, key, patch, options = {}) {
    return this.write(() => {
      const row = this.#resolve(ref, options);
      checkWritable(this.#project(row.project_id), options.asMove);
      this.#checkRevision(row, options);
      const checklist = parseJson(row.checklist, []);
      const item = checklist.find((entry) => entry.key === key);
      if (!item)
        notFound(`checklist item ${key}`);
      if (patch.checked !== undefined && patch.checked !== item.checked) {
        item.checked = patch.checked;
        item.checkedAt = patch.checked ? this.#now() : null;
      }
      if (patch.note !== undefined)
        item.note = patch.note || null;
      if (patch.text !== undefined) {
        const text = patch.text.trim();
        if (!text || text.length > CHECKLIST_TEXT_MAX)
          invalid2(`checklist text must be 1-${CHECKLIST_TEXT_MAX} characters`);
        item.text = text;
      }
      if (patch.stream !== undefined) {
        if (patch.stream !== null && item.section !== "verify")
          invalid2("only a verify item can carry a stream");
        item.stream = patch.stream;
        checkChecklistStreams(checklist, parseJson(row.streams, []));
      }
      return this.#touch(row.id, ["checklist = ?"], [JSON.stringify(checklist)]);
    });
  }
  addCheckpoint(ref, request, writer = {}) {
    const content = normalizeCheckpoint(request);
    return this.write(() => {
      const row = this.#resolve(ref, { project: writer.project });
      const project = this.#project(row.project_id);
      checkWritable(project, undefined);
      const { config } = project;
      if (isClosedColumn(config, row.status))
        throw new LocalStoreError("conflict", "a finished or archived card takes no checkpoints");
      const checkpoint = {
        ...content,
        id: uuidv7(),
        agent: writer.agent || "agent",
        userId: writer.userId || "local",
        machineId: writer.machineId ?? null,
        createdAt: this.#now()
      };
      const list = keepCheckpoints([
        checkpoint,
        ...parseJson(row.checkpoint, [])
      ]);
      this.run("UPDATE project_issues SET checkpoint = ?, change_seq = ? WHERE id = ?", JSON.stringify(list), this.#seq, row.id);
      return checkpoint;
    });
  }
  listCheckpoints(ref, options = {}) {
    const row = this.#resolve(ref, options);
    const checkpoints = parseJson(row.checkpoint, []);
    return { checkpoints, latest: latestCheckpoint(checkpoints) };
  }
}
function checkConfig(config) {
  if (!Array.isArray(config.columns) || config.columns.length === 0)
    invalid2("a board needs at least one column");
  const columnKeys = config.columns.map((column) => column.key);
  if (new Set(columnKeys).size !== columnKeys.length)
    invalid2("two columns share a key");
  const categoryKeys = config.categories.map((category) => category.key);
  if (new Set(categoryKeys).size !== categoryKeys.length)
    invalid2("two categories share a key");
  const prefixes = config.categories.map((category) => category.prefix);
  if (new Set(prefixes).size !== prefixes.length)
    invalid2("two categories share a task-id prefix");
}
function openLocalStore(options = {}) {
  const path = options.path ?? localStorePath();
  if (path !== ":memory:") {
    import_node_fs2.mkdirSync(import_node_path6.dirname(path), { recursive: true, mode: 448 });
    if (!import_node_fs2.existsSync(path))
      import_node_fs2.closeSync(import_node_fs2.openSync(path, "a", 384));
  }
  const db = openDatabase(path);
  try {
    db.exec(`PRAGMA busy_timeout = ${Math.max(0, options.busyTimeoutMs ?? 5000)}`);
    db.exec("PRAGMA journal_mode = WAL");
    db.exec("PRAGMA synchronous = NORMAL");
    db.exec("PRAGMA foreign_keys = ON");
    migrate(db);
  } catch (error) {
    db.close();
    throw explainOpenError(path, error);
  }
  return new LocalStore(db, path);
}
// apps/desktop/electron/mcp-shared/json-rpc.ts
var PARSE_ERROR = -32700;
var INVALID_REQUEST = -32600;
var METHOD_NOT_FOUND = -32601;
var INVALID_PARAMS = -32602;

class RpcError extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
var LATEST_PROTOCOL_VERSION = "2025-06-18";
var KNOWN_PROTOCOL_VERSIONS = [
  "2024-11-05",
  "2025-03-26",
  "2025-06-18",
  "2025-11-25"
];
function text(value, isError = false) {
  return {
    content: [{ type: "text", text: JSON.stringify(value) }],
    ...isError ? { isError: true } : {}
  };
}
function toolEntry(tool, destructiveHint) {
  return {
    name: tool.name,
    description: tool.description,
    inputSchema: toolInputSchema(tool),
    annotations: {
      readOnlyHint: tool.readOnly,
      destructiveHint,
      openWorldHint: false
    }
  };
}

class McpRpcSession {
  handle(message) {
    if (typeof message !== "object" || message === null || Array.isArray(message))
      return this.#error(null, INVALID_REQUEST, "not a JSON-RPC request");
    const { id, method, params } = message;
    const isNotification = id === undefined;
    if (typeof method !== "string")
      return isNotification ? null : this.#error(id ?? null, INVALID_REQUEST, "missing method");
    if (isNotification)
      return null;
    try {
      const result = this.#dispatch(method, params);
      if (result instanceof Promise)
        return result.then((value) => ({ jsonrpc: "2.0", id, result: value }));
      return { jsonrpc: "2.0", id, result };
    } catch (error) {
      if (error instanceof RpcError)
        return this.#error(id, error.code, error.message);
      throw error;
    }
  }
  #error(id, code, message) {
    return { jsonrpc: "2.0", id, error: { code, message } };
  }
  #dispatch(method, params) {
    const args = params ?? {};
    switch (method) {
      case "initialize": {
        const asked = typeof args.protocolVersion === "string" ? args.protocolVersion : "";
        return {
          protocolVersion: KNOWN_PROTOCOL_VERSIONS.includes(asked) ? asked : LATEST_PROTOCOL_VERSION,
          capabilities: { tools: { listChanged: false } },
          serverInfo: this.serverInfo(),
          instructions: this.instructions(args.clientInfo)
        };
      }
      case "ping":
        return {};
      case "tools/list":
        return { tools: this.toolList() };
      case "tools/call":
        return this.callTool(args);
      case "resources/list":
        return { resources: [] };
      case "prompts/list":
        return { prompts: [] };
      default:
        throw new RpcError(METHOD_NOT_FOUND, `unknown method ${method}`);
    }
  }
}
function handleLine(session, line) {
  if (!line.trim())
    return [];
  let parsed;
  try {
    parsed = JSON.parse(line);
  } catch {
    return [
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: PARSE_ERROR, message: "parse error" }
      })
    ];
  }
  if (Array.isArray(parsed)) {
    const pending = parsed.map((message) => session.handle(message));
    const lines = (all) => {
      const answers = all.filter((answer) => answer !== null);
      return answers.length > 0 ? [JSON.stringify(answers)] : [];
    };
    return pending.some((answer) => answer instanceof Promise) ? Promise.all(pending).then(lines) : lines(pending);
  }
  const answer = session.handle(parsed);
  if (answer instanceof Promise)
    return answer.then((value) => [JSON.stringify(value)]);
  return answer ? [JSON.stringify(answer)] : [];
}
function serveStdioMcp(options) {
  const input = options.input ?? process.stdin;
  const output = options.output ?? process.stdout;
  return new Promise((resolve) => {
    let buffer = "";
    const flush = (final) => {
      let index = buffer.indexOf(`
`);
      while (index !== -1) {
        const line = buffer.slice(0, index).replace(/\r$/, "");
        buffer = buffer.slice(index + 1);
        respond(line);
        index = buffer.indexOf(`
`);
      }
      if (final && buffer.trim()) {
        respond(buffer);
        buffer = "";
      }
    };
    const inFlight = new Set;
    const report = (error) => {
      process.stderr.write(`${options.logPrefix}: ${error instanceof Error ? error.stack : String(error)}
`);
    };
    const write = (lines) => {
      for (const out of lines)
        output.write(`${out}
`);
    };
    const respond = (line) => {
      try {
        const lines = handleLine(options.session, line);
        if (!(lines instanceof Promise))
          return write(lines);
        const later = lines.then(write, report).finally(() => {
          inFlight.delete(later);
        });
        inFlight.add(later);
      } catch (error) {
        report(error);
      }
    };
    let done = false;
    const finish = () => {
      if (done)
        return;
      done = true;
      flush(true);
      Promise.allSettled([...inFlight]).then(() => {
        options.onSettled?.();
        resolve();
      });
    };
    input.setEncoding?.("utf8");
    input.on("data", (chunk) => {
      buffer += typeof chunk === "string" ? chunk : chunk.toString("utf8");
      flush(false);
    });
    input.once("end", finish);
    input.once("close", finish);
  });
}

// apps/desktop/electron/mcp-local/schema.ts
class InvalidParams extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidParams";
  }
}
var isObject2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
function checkParam(path, param, value) {
  const fail = (expected) => {
    throw new InvalidParams(`${path} must be ${expected}`);
  };
  switch (param.type) {
    case "string":
      if (typeof value !== "string")
        fail("a string");
      if (param.enum && !param.enum.includes(value))
        fail(`one of ${param.enum.join(", ")}`);
      return value;
    case "boolean":
      if (typeof value !== "boolean")
        fail("true or false");
      return value;
    case "integer":
      if (typeof value !== "number" || !Number.isInteger(value))
        fail("an integer");
      if (param.minimum !== undefined && value < param.minimum)
        fail(`at least ${param.minimum}`);
      if (param.maximum !== undefined && value > param.maximum)
        fail(`at most ${param.maximum}`);
      return value;
    case "string[]":
      if (!Array.isArray(value) || value.some((v) => typeof v !== "string"))
        fail("a list of strings");
      return value;
    case "nullable-string":
      if (value !== null && typeof value !== "string")
        fail("a string or null");
      return value;
    case "string-map":
      if (!isObject2(value) || Object.values(value).some((v) => v !== null && typeof v !== "string"))
        fail("an object of strings (or null)");
      return value;
    case "object":
      if (!isObject2(value))
        fail("an object");
      return checkShape(param, value, `${path}.`);
    case "object[]": {
      if (!Array.isArray(value))
        fail("a list");
      const list = value;
      if (param.minItems && list.length < param.minItems)
        fail(`a list of at least ${param.minItems}`);
      return list.map((entry, index) => {
        if (!isObject2(entry))
          fail(`a list of objects (item ${index})`);
        return checkShape(param, entry, `${path}[${index}].`);
      });
    }
  }
}
function checkShape(shape, args, prefix = "") {
  const input = args === undefined || args === null ? {} : args;
  if (!isObject2(input))
    throw new InvalidParams("arguments must be an object");
  const out = {};
  for (const name of shape.required ?? [])
    if (input[name] === undefined || input[name] === null)
      throw new InvalidParams(`${prefix}${name} is required`);
  for (const [name, param] of Object.entries(shape.properties)) {
    const value = input[name];
    if (value === undefined)
      continue;
    if (value === null && param.type !== "nullable-string")
      continue;
    out[name] = checkParam(`${prefix}${name}`, param, value);
  }
  return out;
}

// apps/desktop/electron/mcp-local/tools.ts
function fail(code, message) {
  throw new LocalStoreError(code, message);
}
function boardOf(store, boardId) {
  const project = store.getProject(String(boardId));
  if (!project)
    fail("not_found", `board ${String(boardId)} not found; call list_boards for its id`);
  return project;
}
function cardOf(store, board, card) {
  const detail = store.getWorkItem(String(card), { project: board.id });
  if (!detail)
    fail("not_found", `card ${String(card)} not found on this board`);
  return detail;
}
var str4 = (value) => typeof value === "string" ? value : undefined;
function startColumn(board) {
  return board.config.columns.find((column) => column.role === "start")?.key;
}
function columnOrder(board) {
  return new Map(board.config.columns.map((column) => [column.key, column]));
}
function checkStreamPlan(streams, checklist) {
  if (!streams || streams.length === 0)
    return;
  const normalized = normalizeStreams(streams);
  for (const wave of streamWaves(normalized))
    if (wave.length > 4)
      fail("invalid", `a wave runs at most 4 streams; ${wave.join(", ")} would run at once`);
  const proved = new Set(checklist.filter((item) => item.section === "verify" && item.stream).map((item) => item.stream));
  const unproved = normalized.map((stream) => stream.key).filter((key) => !proved.has(key));
  if (unproved.length > 0)
    fail("invalid", `every stream needs at least one verify item tagged with its key; untagged: ${unproved.join(", ")}`);
}
function asInput(checklist) {
  return checklist.map((item) => ({
    key: item.key,
    section: item.section,
    text: item.text,
    checked: item.checked,
    note: item.note,
    group: item.group,
    stream: item.stream
  }));
}
function openDecisions(checklist) {
  const open = [];
  const groups = new Map;
  for (const item of checklist) {
    if (item.section !== "decisions")
      continue;
    if (!item.group) {
      if (!item.checked)
        open.push(item.key);
      continue;
    }
    const group = groups.get(item.group) ?? { keys: [], settled: false };
    group.keys.push(item.key);
    group.settled ||= item.checked;
    groups.set(item.group, group);
  }
  for (const [name, group] of groups)
    if (!group.settled)
      open.push(`${name} (${group.keys.join("/")})`);
  return open;
}
function ref(card) {
  return { id: card.id, taskId: card.taskId, title: card.title };
}
function cardAck(card) {
  return {
    ...ref(card),
    columnKey: card.columnKey,
    revision: card.revision,
    done: card.checklistProgress.done,
    total: card.checklistProgress.total
  };
}
var NOTES = new WeakMap;
function notesOf(answer) {
  return typeof answer === "object" && answer !== null ? NOTES.get(answer) ?? [] : [];
}
var CHECKPOINT_NOTE = "a record from another session; re-run its checks before relying on them";
function formatAge(iso, now = Date.now()) {
  const ms = Math.max(0, now - Date.parse(iso));
  const s = Math.floor(ms / 1000);
  if (Number.isNaN(s) || s < 60)
    return "just now";
  if (s < 3600)
    return `${Math.floor(s / 60)} min ago`;
  if (s < 86400)
    return `${Math.floor(s / 3600)} h ago`;
  if (s < 7 * 86400)
    return `${Math.floor(s / 86400)} d ago`;
  return `${Math.floor(s / (7 * 86400))} w ago`;
}
function escapeClosingTags(text) {
  return text.replace(/<\//g, "&lt;/");
}
function formatCheckpointLabel(checkpoint, now = Date.now()) {
  const who = checkpoint.host ? `${checkpoint.agent} (${checkpoint.host})` : checkpoint.agent;
  const age = formatAge(checkpoint.createdAt, now);
  const body = escapeClosingTags(`Written by ${who}, ${age} — ${CHECKPOINT_NOTE}.`);
  return `<checkpoint>${body}</checkpoint>`;
}
function labelled(answer, checkpoint) {
  if (checkpoint)
    NOTES.set(answer, [formatCheckpointLabel(checkpoint)]);
  return answer;
}
function rowOf(card, match) {
  return {
    ...card.taskId === null ? { id: card.id } : {},
    taskId: card.taskId,
    title: card.title,
    columnKey: card.columnKey,
    categoryKey: card.categoryKey,
    tags: card.tags,
    priority: card.priority,
    checklistProgress: card.checklistProgress,
    stale: card.stale ?? null,
    updatedAt: card.updatedAt ?? null,
    archivedAt: card.archivedAt ?? null,
    changesRequested: card.changesRequested ?? null,
    ...match === undefined ? {} : { match }
  };
}
var RETRO_ASK = "Propose at most 3 durable lessons from these signals. For each, prefer a " + "test or lint rule when one could catch it; otherwise one line in the " + "repo's AGENTS.md; nothing when the code already says it. If the lesson " + "was written down before and the mistake came back, propose a check " + "instead of more prose. Ask the user with a picker before writing any, " + "and write only what they pick.";
function unprovenOf(checklist) {
  return checklist.filter((box) => box.section === "verify" && !box.checkedAt).map(({ key, text }) => ({ key, text }));
}
var RUNS = {
  list_boards(args, { store }) {
    const remote = str4(args.repo);
    if (remote === undefined)
      return { boards: store.boardSummaries() };
    const repo = normalizeRepo(remote);
    if (!repo)
      fail("invalid", `not a git remote: ${remote}`);
    const boards = store.boardSummaries(remote);
    return {
      repo,
      boards,
      next: boards.length === 1 ? "Use this board." : boards.length === 0 ? "No board is linked to this repo. Call list_boards without repo and ask the user which board it belongs to, or whether to create a new one; then link_repo or create_board." : "Several boards are linked to this repo. Ask the user which one."
    };
  },
  create_board(args, { store }) {
    const project = store.createProject({
      name: String(args.name),
      slug: str4(args.slug),
      repo: String(args.repo)
    });
    return {
      board_id: project.id,
      name: project.name,
      slug: project.slug,
      repo: project.repo ?? normalizeRepo(String(args.repo)) ?? ""
    };
  },
  link_repo(args, { store }) {
    const board = boardOf(store, args.board_id);
    const repo = normalizeRepo(String(args.repo));
    if (!repo)
      fail("invalid", `not a git remote: ${String(args.repo)}`);
    if (board.repo && board.repo !== repo && args.replace !== true)
      fail("conflict", `board is linked to ${board.repo}; pass replace: true only if the user asked to move it`);
    store.linkRepo(board.id, String(args.repo));
    return {
      repo,
      previous: board.repo ?? null,
      boards: store.boardSummaries(repo)
    };
  },
  board_summary(args, { store }) {
    const board = boardOf(store, args.board_id);
    const counts = new Map;
    for (const card of store.listWorkItems(board.id))
      counts.set(card.columnKey, (counts.get(card.columnKey) ?? 0) + 1);
    const columns = [...board.config.columns].sort((a, b) => a.position - b.position);
    return {
      workspaceId: board.id,
      role: "owner",
      head: store.dataVersion(),
      lanes: columns.map((column) => ({
        key: column.key,
        label: column.name,
        role: column.role,
        count: counts.get(column.key) ?? 0
      })),
      stale: 0,
      categories: board.config.categories.map((category) => ({
        key: category.key,
        name: category.name
      })),
      tags: board.config.tags,
      labels: board.config.labels.map((label) => ({
        tag: label.key,
        name: label.name,
        tone: label.tone
      }))
    };
  },
  list_reviews(args, { store }) {
    const board = boardOf(store, args.board_id);
    const order = columnOrder(board);
    const taskId = str4(args.task_id)?.toUpperCase();
    const terms = queryTerms(str4(args.query));
    const listed = store.listWorkItems(board.id, {
      column: str4(args.column),
      category: str4(args.category),
      priority: str4(args.priority),
      tag: str4(args.tag),
      includeDeleted: args.include_archived === true
    }).filter((card) => !taskId || card.taskId === taskId).sort((a, b) => (order.get(a.columnKey)?.position ?? 999) - (order.get(b.columnKey)?.position ?? 999) || a.rank.localeCompare(b.rank) || a.id.localeCompare(b.id));
    const matches = new Map;
    const cards = terms.length ? listed.filter((card) => {
      const checklist = store.getWorkItem(card.id, { project: board.id })?.checklist ?? [];
      const hit = matchOf(card, checklist, terms, LIST_MATCH_MAX);
      if (hit)
        matches.set(card.id, hit.match);
      return hit !== null;
    }) : listed;
    const limit = typeof args.limit === "number" ? args.limit : 50;
    const page = cards.slice(0, limit);
    return {
      items: args.include_body === true ? page.map((card) => {
        const match = matches.get(card.id);
        return match === undefined ? card : { ...card, match };
      }) : page.map((card) => rowOf(card, matches.get(card.id))),
      head: store.dataVersion(),
      columns: board.config.columns.map((column) => ({
        key: column.key,
        name: column.name,
        role: column.role
      }))
    };
  },
  get_review(args, { store }) {
    const board = boardOf(store, args.board_id);
    const sections = args.sections ?? [];
    const wanted = args.items ?? [];
    const unknown = sections.filter((name) => !GET_REVIEW_SECTIONS.includes(name));
    if (unknown.length)
      fail("invalid", `unknown section ${unknown.join(", ")}. Sections are ${GET_REVIEW_SECTIONS.join(", ")}.`);
    const item = cardOf(store, board, args.card);
    const { latest } = store.listCheckpoints(item.id, {
      project: board.id
    });
    const { dispatch, ...card } = item;
    if (sections.length === 0 && wanted.length === 0)
      return labelled({ item: card, checkpoint: latest, dispatch }, latest);
    const asked = new Set(sections);
    const part = {
      card: {
        id: item.id,
        taskId: item.taskId,
        columnKey: item.columnKey,
        revision: item.revision
      }
    };
    if (asked.has("body"))
      part.body = item.body ?? "";
    if (asked.has("decisions"))
      part.decisions = item.checklist.filter((box) => box.section === "decisions");
    if (asked.has("verify"))
      part.verify = item.checklist.filter((box) => box.section === "verify");
    if (asked.has("checkpoint"))
      part.checkpoint = latest;
    if (asked.has("dispatch"))
      part.dispatch = dispatch;
    if (wanted.length > 0) {
      const byKey = new Map(item.checklist.map((box) => [box.key, box]));
      const unique = [...new Set(wanted)];
      part.items = unique.flatMap((key) => byKey.get(key) ?? []);
      const missing = unique.filter((key) => !byKey.has(key));
      if (missing.length > 0)
        part.missing = missing;
    }
    return labelled(part, part.checkpoint);
  },
  create_review(args, { store }) {
    const board = boardOf(store, args.board_id);
    const checklist = args.checklist ?? [];
    const streams = args.streams;
    checkStreamPlan(streams, checklist);
    let parentId = str4(args.parent_id);
    if (parentId)
      parentId = cardOf(store, board, parentId).id;
    const item = store.createWorkItem(board.id, {
      title: String(args.title),
      body: str4(args.body),
      categoryKey: str4(args.category),
      checklist,
      columnKey: str4(args.column) ?? startColumn(board),
      parentId,
      priority: str4(args.priority),
      streams,
      tags: args.tags,
      type: str4(args.type)
    });
    return { card: cardAck(item) };
  },
  update_review(args, { store }) {
    const board = boardOf(store, args.board_id);
    const current = cardOf(store, board, args.card);
    if (typeof args.expected_revision === "number" && args.expected_revision !== current.revision)
      fail("conflict", `card is at revision ${current.revision}, not ${args.expected_revision}`);
    const retag = args.checklist_streams;
    let checklist;
    if (retag && Object.keys(retag).length > 0) {
      const keys = new Set(current.checklist.map((item) => item.key));
      const unknown = Object.keys(retag).filter((key) => !keys.has(key));
      if (unknown.length > 0)
        fail("not_found", `checklist item ${unknown.join(", ")} not found`);
      checklist = asInput(current.checklist).map((item) => item.key && (item.key in retag) ? { ...item, stream: retag[item.key] ?? null } : item);
    }
    const streams = args.streams;
    if (streams)
      checkStreamPlan(streams, checklist ?? asInput(current.checklist));
    const item = store.updateWorkItem(current.id, {
      title: str4(args.title),
      body: str4(args.body),
      categoryKey: str4(args.category),
      priority: str4(args.priority),
      tags: args.tags,
      streams,
      checklist
    }, { project: board.id, ifRevision: current.revision });
    return { card: cardAck(item) };
  },
  toggle_item(args, { store }) {
    const board = boardOf(store, args.board_id);
    const patch = {};
    if (typeof args.checked === "boolean")
      patch.checked = args.checked;
    if (typeof args.note === "string")
      patch.note = args.note;
    if (typeof args.text === "string")
      patch.text = args.text;
    if (args.stream !== undefined)
      patch.stream = args.stream;
    const item = store.toggleChecklistItem(String(args.card), String(args.key), patch, { project: board.id });
    const changed = item.checklist.find((box) => box.key === String(args.key));
    if (!changed)
      fail("not_found", `checklist item ${String(args.key)} not found on this card`);
    const open = openDecisions(item.checklist);
    return {
      checklistItem: changed,
      card: cardAck(item),
      ready: open.length === 0,
      ...open.length === 0 ? {} : { open }
    };
  },
  review_card(args, { store }) {
    const board = boardOf(store, args.board_id);
    const current = cardOf(store, board, args.card);
    const picks = args.picks;
    const items = asInput(current.checklist);
    const byKey = new Map(items.map((item) => [item.key, item]));
    const missing = picks.filter((pick) => !byKey.has(pick.key));
    if (missing.length > 0)
      fail("not_found", `checklist item ${missing.map((pick) => pick.key).join(", ")} not found`);
    const tickedGroups = new Map;
    for (const pick of picks) {
      const item = byKey.get(pick.key);
      item.checked = pick.checked;
      if (pick.note !== undefined)
        item.note = pick.note || null;
      if (pick.checked && item.group) {
        const other = tickedGroups.get(item.group);
        if (other)
          fail("invalid", `${other} and ${pick.key} are options of the same pick-ONE group "${item.group}"; pick one`);
        tickedGroups.set(item.group, pick.key);
      }
    }
    for (const [group, key] of tickedGroups)
      for (const item of items)
        if (item.group === group && item.key !== key)
          item.checked = false;
    const item = store.updateWorkItem(current.id, { checklist: items }, {
      project: board.id,
      ifRevision: typeof args.revision === "number" ? args.revision : current.revision
    });
    const open = openDecisions(item.checklist);
    return {
      ready: open.length === 0,
      ...open.length === 0 ? { next: readyNext(board.config.columns, item.columnKey) } : { open },
      card: cardAck(item)
    };
  },
  set_status(args, { store }) {
    const board = boardOf(store, args.board_id);
    const before = cardOf(store, board, args.card);
    const item = store.setStatus(String(args.card), String(args.status), {
      project: board.id
    });
    const intoReview = columnOrder(board).get(item.columnKey)?.role === "review" && before.columnKey !== item.columnKey;
    const unproven = intoReview ? unprovenOf(item.checklist) : [];
    return {
      card: cardAck(item),
      ...unproven.length > 0 ? { unproven } : {}
    };
  },
  delete_review(args, { store }) {
    const board = boardOf(store, args.board_id);
    const item = store.deleteWorkItem(String(args.card), {
      project: board.id
    });
    return { archived: item.id, seq: item.seq };
  },
  checkpoint(args, { store, agent, host }) {
    const board = boardOf(store, args.board_id);
    const git = args.git;
    const request = {
      summary: String(args.summary),
      request: str4(args.request) ?? null,
      nextStep: str4(args.next_step) ?? null,
      files: args.files,
      commands: args.commands,
      host,
      git: git ? {
        branch: git.branch ?? null,
        head: git.head ?? null,
        wipRef: git.wip_ref ?? null,
        wipSha: git.wip_sha ?? null
      } : null
    };
    const checkpoint = store.addCheckpoint(String(args.card), request, {
      project: board.id,
      agent
    });
    return { checkpoint };
  },
  lifecycle_status(args, { store }) {
    const board = boardOf(store, args.board_id);
    const order = columnOrder(board);
    const out = {
      waiting: [],
      ready: [],
      inFlight: [],
      review: []
    };
    const { waiting, ready, inFlight, review } = out;
    const start = startColumn(board);
    for (const card of store.listWorkItems(board.id)) {
      const role = order.get(card.columnKey)?.role ?? null;
      if (role === "active") {
        inFlight.push({ ...ref(card), columnKey: card.columnKey });
        continue;
      }
      if (role === "review") {
        review.push({ ...ref(card), columnKey: card.columnKey });
        continue;
      }
      if (!start || card.columnKey !== start)
        continue;
      const detail = store.getWorkItem(card.id);
      const decisions = detail.checklist.filter((item) => item.section === "decisions");
      if (openDecisions(decisions).length > 0)
        waiting.push({
          ...ref(card),
          done: decisions.filter((item) => item.checked).length,
          total: decisions.length
        });
      else
        ready.push(ref(card));
    }
    return out;
  }
};
function readyNext(columns, columnKey) {
  const role = columns.find((column) => column.key === columnKey)?.role;
  if (role === "active")
    return "Every decision is settled, and the card is already in progress: carry on, and move it to the review lane with set_status once it is built and verified.";
  if (role === "review" || role === "done")
    return "Every decision is settled. The card is past implementation already; nothing to start.";
  return "Every decision is settled — ready to implement. Move the card with set_status when work starts.";
}
var TOOLS = BOARD_TOOLS.map((contract) => ({
  ...contract,
  run: RUNS[contract.name]
}));

// apps/desktop/electron/mcp-local/server.ts
var SERVER_NAME = "lanework";
var SERVER_VERSION = "0.1.0";
var INSTRUCTIONS = BOARD_INSTRUCTIONS;
function mcpRoleOf(value) {
  return value === MCP_ROLE_WORKER ? "worker" : "full";
}
var WORKER_TOOLS = ROLE_WORKER_TOOLS.flatMap((name) => TOOLS.filter((tool) => tool.name === name));
function agentSlug(clientName) {
  const name = typeof clientName === "string" ? clientName.toLowerCase() : "";
  if (name.includes("codex"))
    return "codex";
  if (name.includes("claude"))
    return "claude-code";
  const slug = name.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return slug.slice(0, 40) || "agent";
}
function toolsFor(role) {
  return role === "worker" ? WORKER_TOOLS : TOOLS;
}

class LocalMcpSession extends McpRpcSession {
  store;
  role;
  #agent = "agent";
  #host = import_node_os4.hostname();
  constructor(store, role = "full") {
    super();
    this.store = store;
    this.role = role;
  }
  serverInfo() {
    return { name: SERVER_NAME, version: SERVER_VERSION };
  }
  instructions(clientInfo) {
    const client = clientInfo;
    this.#agent = agentSlug(client?.name);
    return this.role === "worker" ? ROLE_WORKER_INSTRUCTIONS : INSTRUCTIONS;
  }
  toolList() {
    return toolsFor(this.role).map((tool) => toolEntry(tool, tool.name === "delete_review"));
  }
  callTool(params) {
    const tool = toolsFor(this.role).find((entry) => entry.name === params.name);
    if (!tool)
      throw new RpcError(INVALID_PARAMS, `unknown tool ${String(params.name)}`);
    const ctx = {
      store: this.store,
      agent: this.#agent,
      host: this.#host
    };
    const failed = (error) => {
      if (error instanceof LocalStoreError)
        return text({ error: error.code, message: error.message }, true);
      if (error instanceof InvalidParams)
        return text({ error: "invalid", message: error.message }, true);
      const message = error instanceof Error ? error.message : String(error);
      process.stderr.write(`lanework mcp: ${tool.name} failed: ${message}
`);
      return text({ error: "internal", message }, true);
    };
    try {
      const result = tool.run(checkShape(tool, params.arguments), ctx);
      if (result instanceof Promise)
        return result.then((value) => answer(value), failed);
      return answer(result);
    } catch (error) {
      return failed(error);
    }
  }
}
function answer(value) {
  const reply = text(value);
  const notes = notesOf(value);
  if (notes.length === 0)
    return reply;
  return {
    ...reply,
    content: [
      ...reply.content,
      ...notes.map((note) => ({ type: "text", text: note }))
    ]
  };
}
async function runLocalMcpServer(options = {}) {
  const store = openLocalStore({
    path: options.path,
    busyTimeoutMs: options.busyTimeoutMs
  });
  return serveStdioMcp({
    session: new LocalMcpSession(store, options.role ?? mcpRoleOf(process.env[MCP_ROLE_ENV])),
    logPrefix: "lanework mcp",
    onSettled: () => store.close(),
    input: options.input,
    output: options.output
  });
}
// apps/desktop/electron/hook/credential.ts
var import_node_child_process4 = require("node:child_process");
var import_node_crypto4 = require("node:crypto");
var import_node_fs3 = require("node:fs");
var import_node_os5 = require("node:os");
var import_node_path7 = require("node:path");
var KEYCHAIN_SERVICE = "dev.lanework.checkpoint-hook";
var SECURITY = "/usr/bin/security";
function configDir() {
  return import_node_path7.join(process.env.XDG_CONFIG_HOME || import_node_path7.join(import_node_os5.homedir(), ".config"), "lanework");
}
function originOf(api) {
  try {
    return new URL(api).origin;
  } catch {
    return api;
  }
}
function secretFile(api) {
  if (process.env.LANEWORK_HOOK_SECRET_FILE)
    return process.env.LANEWORK_HOOK_SECRET_FILE;
  if (process.platform === "darwin")
    return null;
  const origin = originOf(api);
  if (origin === DEFAULT_API_ORIGIN)
    return import_node_path7.join(configDir(), "credential");
  const key = import_node_crypto4.createHash("sha256").update(origin).digest("hex").slice(0, 16);
  return import_node_path7.join(configDir(), `credential-${key}`);
}
function credentialLocation(api) {
  return secretFile(api) ?? `macOS Keychain (${KEYCHAIN_SERVICE})`;
}
function unsafe(value) {
  for (const char of value) {
    const code = char.charCodeAt(0);
    if (char === '"' || char === "\\" || code < 32 || code === 127)
      return true;
  }
  return false;
}
function assertSafe(what, value) {
  if (!value || unsafe(value))
    throw new Error(`Refusing to store a ${what} with unsafe characters.`);
}
function readSecret(api) {
  const file = secretFile(api);
  if (file) {
    try {
      return import_node_fs3.readFileSync(file, "utf8").trim() || null;
    } catch {
      return null;
    }
  }
  try {
    return import_node_child_process4.execFileSync(SECURITY, ["find-generic-password", "-s", KEYCHAIN_SERVICE, "-a", api, "-w"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || null;
  } catch {
    return null;
  }
}
function writeSecret(api, secret) {
  assertSafe("credential", secret);
  const file = secretFile(api);
  if (file) {
    import_node_fs3.mkdirSync(import_node_path7.dirname(file), { recursive: true, mode: 448 });
    import_node_fs3.writeFileSync(file, `${secret}
`, { mode: 384 });
    import_node_fs3.chmodSync(file, 384);
    return;
  }
  assertSafe("API address", api);
  import_node_child_process4.execFileSync(SECURITY, ["-i"], {
    input: `add-generic-password -U -s "${KEYCHAIN_SERVICE}" -a "${api}" -w "${secret}"
`,
    stdio: ["pipe", "ignore", "inherit"]
  });
}
function deleteSecret(api) {
  const file = secretFile(api);
  if (file) {
    import_node_fs3.rmSync(file, { force: true });
    return;
  }
  try {
    import_node_child_process4.execFileSync(SECURITY, ["delete-generic-password", "-s", KEYCHAIN_SERVICE, "-a", api], { stdio: "ignore" });
  } catch {}
}

// apps/desktop/electron/hook/cli.ts
var pluginConfigPath = () => import_node_path8.join(configDir(), "hook.json");
function readConfig() {
  try {
    return JSON.parse(import_node_fs4.readFileSync(pluginConfigPath(), "utf8"));
  } catch {
    return {};
  }
}
function openBrowser(url) {
  const opener = process.platform === "darwin" ? "open" : process.platform === "linux" ? "xdg-open" : null;
  if (!opener)
    return false;
  try {
    import_node_child_process5.spawn(opener, [url], { stdio: "ignore", detached: true }).unref();
    return true;
  } catch {
    return false;
  }
}
var headless = () => process.platform === "linux" && !process.env.DISPLAY && !process.env.WAYLAND_DISPLAY;
async function loginLoopback(api) {
  const { verifier, challenge } = pkcePair();
  const state = newState();
  const code = await listenForCallback({
    state,
    onPort: async (port) => {
      const started = await startLoopback(api, {
        challenge,
        state,
        redirectUri: `http://127.0.0.1:${port}${CALLBACK_PATH}`,
        facts: machineFacts()
      });
      const opened = openBrowser(started.authorizeUrl);
      console.log(opened ? "Opened your browser — approve this machine there." : `Open this link and approve this machine:
  ${started.authorizeUrl}`);
    }
  });
  const outcome = await redeem(api, { code }, verifier);
  if (outcome.state !== "issued")
    throw new Error(`Sign-in was not completed (${outcome.state}).`);
  return outcome;
}
var DEVICE_TTL_MS = 10 * 60 * 1000;
function outcome() {
  return desktopHookInstalled() ? "The desktop app's hook is the one that runs on this machine, so this plugin's hook stays quiet and keeps not using this credential." : process.env.LANEWORK_HOOK_SECRET_FILE ? "The hook uses this credential only if LANEWORK_HOOK_SECRET_FILE is also set where Claude Code runs; otherwise it keeps using its usual one." : "Claude Code will now leave a checkpoint on the card after every turn.";
}
function save2(api, issued) {
  writeSecret(api, issued.secret);
  if (readSecret(api) !== issued.secret)
    throw new Error("Signed in, but the credential could not be read back.");
  return `Signed in as machine ${issued.machineId}. Saved to ${credentialLocation(api)}.
${outcome()}`;
}
async function startDeviceLogin(api, stateDir) {
  const { verifier, challenge } = pkcePair();
  const started = await startDevice(api, { challenge, facts: machineFacts() });
  import_node_fs4.mkdirSync(stateDir, { recursive: true, mode: 448 });
  const file = import_node_path8.join(stateDir, `device-${process.pid}-${Date.now()}.json`);
  const pending = {
    api,
    deviceCode: started.deviceCode,
    verifier,
    interval: started.interval,
    deadline: Date.now() + DEVICE_TTL_MS
  };
  import_node_fs4.writeFileSync(file, JSON.stringify(pending), { mode: 384 });
  import_node_child_process5.spawn(process.execPath, [process.argv[1] ?? "", "--plugin", "login-wait", file], { detached: true, stdio: "ignore" }).unref();
  console.log([
    `On any device, open ${started.verificationUri} and enter the code:`,
    "",
    `    ${started.userCode}`,
    "",
    "Signing in finishes by itself once you approve (the code lasts 10 minutes).",
    "Then check with: lanework status"
  ].join(`
`));
}
async function waitForDeviceLogin(file, stateDir) {
  const note = (line) => {
    try {
      import_node_fs4.mkdirSync(stateDir, { recursive: true, mode: 448 });
      import_node_fs4.appendFileSync(import_node_path8.join(stateDir, "hook.log"), `${new Date().toISOString()} device sign-in: ${line}
`, { mode: 384 });
    } catch {}
  };
  let pending;
  try {
    pending = JSON.parse(import_node_fs4.readFileSync(file, "utf8"));
  } finally {
    import_node_fs4.rmSync(file, { force: true });
  }
  let interval = pending.interval;
  while (Date.now() < pending.deadline) {
    await new Promise((resolve) => setTimeout(resolve, interval * 1000));
    const result = await redeem(pending.api, { deviceCode: pending.deviceCode }, pending.verifier).catch((error) => {
      note(`failed: ${error instanceof Error ? error.message : String(error)}`);
      return null;
    });
    if (!result)
      return;
    if (result.state === "issued") {
      note(save2(pending.api, result).split(`
`)[0] ?? "signed in");
      return;
    }
    if (result.state === "slow_down")
      interval += 5;
    else if (result.state === "denied")
      return note("denied");
    else if (result.state === "expired")
      return note("the code expired");
  }
  note("the code expired before it was approved");
}
async function login(api, device, force, stateDir) {
  if (!force && desktopHookInstalled()) {
    console.log("The Lanework desktop app already signed this machine in and runs the hook (Settings → Harness). Nothing to do.\nUse `lanework login --force` to sign in separately anyway.");
    return;
  }
  if (device || headless())
    return startDeviceLogin(api, stateDir);
  console.log(save2(api, await loginLoopback(api)));
}
async function logout(api) {
  const secret = readSecret(api);
  if (!secret) {
    console.log("Not signed in.");
    return;
  }
  const revoked = await fetch(`${api}${paths.machinesMe()}`, {
    method: "DELETE",
    headers: { authorization: `Bearer ${secret}` },
    signal: AbortSignal.timeout(5000)
  }).then((res) => res.ok).catch(() => false);
  deleteSecret(api);
  console.log(revoked ? "Signed out and revoked this machine." : `Signed out here. The control plane could not be reached — revoke this machine at ${DASH_MACHINES_URL}.`);
}
async function status(api, stateDir, desktopHook) {
  const secret = readSecret(api);
  let signedIn = "no — run `lanework login`";
  if (secret) {
    const res = await fetch(`${api}${paths.machinesMe()}`, {
      headers: { authorization: `Bearer ${secret}` },
      signal: AbortSignal.timeout(5000)
    }).catch(() => null);
    signedIn = !res ? "yes (control plane unreachable, not verified)" : res.ok ? "yes" : res.status === 401 ? "no — this machine was revoked; run `lanework login`" : `unknown (HTTP ${res.status})`;
  }
  let last = "none yet";
  try {
    let best = null;
    for (const name of import_node_fs4.readdirSync(stateDir)) {
      if (!name.startsWith("session-"))
        continue;
      const s = JSON.parse(import_node_fs4.readFileSync(import_node_path8.join(stateDir, name), "utf8"));
      if (typeof s.at === "number" && s.taskId && (!best || s.at > best.at))
        best = { at: s.at, taskId: s.taskId };
    }
    if (best)
      last = `${best.taskId} at ${new Date(best.at).toLocaleString()}`;
  } catch {}
  console.log([
    `API:              ${api}`,
    `Signed in:        ${signedIn}`,
    `Credential:       ${credentialLocation(api)}`,
    `Push unfinished:  ${readConfig().pushWip ? "on" : "off"} (lanework config push-wip on|off)`,
    `  with new files: ${readConfig().pushWipUntracked ? "on" : "off"} (lanework config push-wip-untracked on|off)`,
    `Last checkpoint:  ${last}`,
    ...desktopHook ? [
      "Desktop app:      its hook is installed, so this plugin's hook stays quiet (one checkpoint per turn)"
    ] : [],
    `Log:              ${import_node_path8.join(stateDir, "hook.log")}`
  ].join(`
`));
}
var CONFIG_KEYS = {
  "push-wip": {
    field: "pushWip",
    on: "The hook will also push uncommitted changes to tracked files to refs/lanework/wip/<task id>. New files go too only with `lanework config push-wip-untracked on`. Anyone who can read the remote can fetch that ref.",
    off: "The hook will not push code."
  },
  "push-wip-untracked": {
    field: "pushWipUntracked",
    on: "When it pushes unfinished work, the hook will also include new files that are not ignored. Anyone who can read the remote can fetch that ref. A snapshot that looks like it holds a secret (an .env or key file, or a token in an added line) is never pushed.",
    off: "When it pushes unfinished work, the hook will include changes to tracked files only."
  }
};
function config(key, value) {
  const entry = key && Object.hasOwn(CONFIG_KEYS, key) ? CONFIG_KEYS[key] : null;
  if (!entry || value !== "on" && value !== "off") {
    console.error(`usage: lanework config push-wip on|off
       lanework config push-wip-untracked on|off`);
    process.exitCode = 1;
    return;
  }
  const next = { ...readConfig(), [entry.field]: value === "on" };
  import_node_fs4.mkdirSync(configDir(), { recursive: true, mode: 448 });
  import_node_fs4.writeFileSync(pluginConfigPath(), `${JSON.stringify(next, null, 2)}
`, {
    mode: 384
  });
  const said = value === "on" ? entry.on : entry.off;
  console.log(entry.field === "pushWipUntracked" && value === "on" && !next.pushWip ? `${said}
Nothing is pushed until \`lanework config push-wip on\`.` : said);
}
function shellWords(line) {
  const words = [];
  let word = null;
  let quoted = false;
  for (let i = 0;i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === "'")
        quoted = false;
      else
        word += c;
    } else if (c === "'") {
      quoted = true;
      word ??= "";
    } else if (c === "\\" && i + 1 < line.length) {
      word = (word ?? "") + line[++i];
    } else if (/\s/.test(c)) {
      if (word !== null)
        words.push(word);
      word = null;
    } else {
      word = (word ?? "") + c;
    }
  }
  if (word !== null)
    words.push(word);
  return words;
}
var isRunnable = (path) => {
  try {
    import_node_fs4.accessSync(path, import_node_fs4.constants.X_OK);
    return import_node_fs4.statSync(path).isFile();
  } catch {
    return false;
  }
};
function commandRuns(command) {
  const words = shellWords(command);
  const program = words.find((word) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(word));
  if (!program || !isRunnable(program))
    return false;
  let text;
  try {
    text = import_node_fs4.readFileSync(program, "utf8");
  } catch {
    return true;
  }
  if (!text.startsWith("#!/bin/sh"))
    return true;
  const exec = text.split(`
`).find((line) => line.startsWith("exec "));
  if (!exec)
    return true;
  const [, bin, hook] = shellWords(exec);
  return Boolean(bin && hook && isRunnable(bin) && import_node_fs4.existsSync(hook));
}
function hookCommands(settings) {
  const hooks = settings?.hooks;
  if (!hooks || typeof hooks !== "object")
    return [];
  const commands = [];
  for (const groups of Object.values(hooks)) {
    if (!Array.isArray(groups))
      continue;
    for (const group of groups) {
      const entries = group?.hooks;
      if (!Array.isArray(entries))
        continue;
      for (const entry of entries) {
        const command = entry?.command;
        if (typeof command === "string")
          commands.push(command);
      }
    }
  }
  return commands;
}
function desktopHookInstalled() {
  const settings = import_node_path8.join(process.env.CLAUDE_CONFIG_DIR || import_node_path8.join(import_node_os6.homedir(), ".claude"), "settings.json");
  if (!import_node_fs4.existsSync(settings))
    return false;
  try {
    return hookCommands(JSON.parse(import_node_fs4.readFileSync(settings, "utf8"))).filter((command) => command.includes("lanework-checkpoint")).some(commandRuns);
  } catch {
    return false;
  }
}
function mcp() {
  return runLocalMcpServer();
}

// apps/desktop/electron/hook/compaction.ts
var import_node_crypto5 = require("node:crypto");
var import_node_fs5 = require("node:fs");
var import_node_path9 = require("node:path");
var COMPACT_WINDOW_MS = 15 * 60 * 1000;
var REMINDABLE_ID = /^[A-Z][A-Z0-9]{0,9}-\d{1,6}$/;
function isRemindableTaskId(taskId) {
  return REMINDABLE_ID.test(taskId);
}
var REMINDABLE_BOARD_ID = /^[A-Za-z0-9_-]{1,64}$/;
var REMINDABLE_BOARD_NAME = /^[\p{L}\p{N} ._/-]{1,60}$/u;
function remindableBoard(board) {
  if (!board || !REMINDABLE_BOARD_ID.test(board.id))
    return null;
  const name = board.name?.trim();
  return name && REMINDABLE_BOARD_NAME.test(name) ? { id: board.id, name } : { id: board.id };
}
var PRECOMPACT_INSTRUCTION = 'When you write the summary, do not list every user message. Keep the exact words of only the last 15; from older ones, earlier summaries included, keep only the decisions, rules and questions still in force. Always keep every standing "do not" rule, every open question, and the last tool result, saying whether it finished. Mark each check result (a build, typecheck, lint or test run) as "before compaction", so it is not taken as current.';
function compactReminder(taskId, board) {
  const on = remindableBoard(board);
  const boardText = on ? ` on board ${on.name ? `${on.name} (${on.id})` : on.id}` : "";
  return `Lanework: the context was just compacted while you were working ${taskId}${boardText}. Before continuing, call the lanework \`checkpoint\` tool for card ${taskId} with \`next_step\` (and a \`summary\` of where the work stands). Re-run a check before you report its result: any result from before the compaction may be out of date.`;
}
function sessionStartOutput(context) {
  return JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext: context
    }
  });
}
function markerFile(stateDir, sessionId) {
  const id = import_node_crypto5.createHash("sha256").update(sessionId).digest("hex");
  return import_node_path9.join(stateDir, `compact-${id}.json`);
}
function writeMarker(file, marker) {
  import_node_fs5.writeFileSync(file, JSON.stringify(marker), { mode: 384 });
}
function markCompaction(stateDir, sessionId) {
  import_node_fs5.mkdirSync(stateDir, { recursive: true, mode: 448 });
  writeMarker(markerFile(stateDir, sessionId), { at: Date.now() });
}
function noteCompactionCard(stateDir, sessionId, taskId) {
  const file = markerFile(stateDir, sessionId);
  let marker;
  try {
    marker = JSON.parse(import_node_fs5.readFileSync(file, "utf8"));
  } catch {
    return;
  }
  writeMarker(file, { ...marker, taskId });
}
function noteCompactionBoard(stateDir, sessionId, board) {
  const file = markerFile(stateDir, sessionId);
  let marker;
  try {
    marker = JSON.parse(import_node_fs5.readFileSync(file, "utf8"));
  } catch {
    return;
  }
  writeMarker(file, { ...marker, board });
}
function takeCompactionMarker(stateDir, sessionId) {
  const file = markerFile(stateDir, sessionId);
  const taken = `${file}.${process.pid}.taken`;
  try {
    import_node_fs5.renameSync(file, taken);
  } catch {
    return null;
  }
  try {
    const marker = JSON.parse(import_node_fs5.readFileSync(taken, "utf8"));
    if (typeof marker.at !== "number")
      return null;
    if (Date.now() - marker.at > COMPACT_WINDOW_MS)
      return null;
    return marker;
  } catch {
    return null;
  } finally {
    import_node_fs5.rmSync(taken, { force: true });
  }
}

// apps/desktop/electron/hook/local-board.ts
var import_node_fs6 = require("node:fs");
function localBoardFor(remote, path = localStorePath()) {
  if (!import_node_fs6.existsSync(path))
    return null;
  const store = openLocalStore({ path });
  try {
    const boards = store.findProjectsByRepo(remote).filter((project) => !project.cloudId);
    const board = boards.length === 1 ? boards[0] : undefined;
    if (!board) {
      store.close();
      return null;
    }
    return { store, projectId: board.id };
  } catch (error) {
    store.close();
    throw error;
  }
}
function localBoardById(boardId, path = localStorePath()) {
  if (!import_node_fs6.existsSync(path))
    return null;
  const store = openLocalStore({ path });
  try {
    const project = store.getProject(boardId);
    if (!project || project.cloudId) {
      store.close();
      return null;
    }
    return { store, projectId: project.id };
  } catch (error) {
    store.close();
    throw error;
  }
}
function movedBoardId(boardId, path = localStorePath()) {
  if (!import_node_fs6.existsSync(path))
    return null;
  const store = openLocalStore({ path });
  try {
    const project = store.getProject(boardId);
    return project?.cloudId ?? null;
  } finally {
    store.close();
  }
}
function localBoardOnRepo(board, remote) {
  return board.store.findProjectsByRepo(remote).some((project) => project.id === board.projectId);
}
function localBoardName(board) {
  return board.store.getProject(board.projectId)?.name;
}
function writeLocalCheckpoint(board, taskId, body, agent) {
  return board.store.addCheckpoint(taskId, body, {
    project: board.projectId,
    agent
  }).id;
}

// apps/desktop/electron/hook/redact.ts
var RULES2 = buildSecretRules({
  secret: "[REDACTED]",
  key: "[REDACTED]",
  jwt: "[REDACTED jwt]",
  pemPrefix: "[REDACTED $1]"
});
function redact(input) {
  return redactSecrets(stripPrivate(input, "[private]"));
}
function redactSecrets(input) {
  let out = input;
  for (const [pattern, replacement] of RULES2)
    out = out.replace(pattern, replacement);
  return out;
}

// apps/desktop/electron/hook/lanework-checkpoint.ts
function parseArgs(argv) {
  const flags = new Map;
  const positional = [];
  for (let i = 0;i < argv.length; i++) {
    const arg = argv[i] ?? "";
    if (!arg.startsWith("--")) {
      positional.push(arg);
    } else if (arg === "--api" || arg === "--agent") {
      flags.set(arg.slice(2), argv[++i] ?? "");
    } else {
      flags.set(arg.slice(2), true);
    }
  }
  return { flags, positional };
}
var ARGS = parseArgs(process.argv.slice(2));
var LOOPBACK = new Set(["127.0.0.1", "[::1]", "localhost"]);
function checkedApi(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  const ok = url.protocol === "https:" || url.protocol === "http:" && LOOPBACK.has(url.hostname);
  if (!ok)
    return null;
  return `${url.origin}${url.pathname}`.replace(/\/+$/, "");
}
var API_ASKED = (typeof ARGS.flags.get("api") === "string" ? ARGS.flags.get("api") : "") || process.env.LANEWORK_API_URL || DEFAULT_API_ORIGIN;
var API_REFUSED = checkedApi(API_ASKED) === null;
var API = checkedApi(API_ASKED) ?? DEFAULT_API_ORIGIN;
function hookConfig() {
  const file = process.env.LANEWORK_HOOK_CONFIG || (ARGS.flags.has("plugin") ? pluginConfigPath() : null);
  if (!file)
    return {};
  try {
    return JSON.parse(import_node_fs7.readFileSync(file, "utf8"));
  } catch {
    return {};
  }
}
var HOOK_CONFIG = hookConfig();
var PUSH_WIP = ARGS.flags.has("push-wip") || HOOK_CONFIG.pushWip === true;
var PUSH_WIP_UNTRACKED = ARGS.flags.has("push-wip-untracked") || HOOK_CONFIG.pushWipUntracked === true;
var AGENT = ARGS.flags.get("agent") === "codex" ? "codex" : ARGS.flags.get("agent") === "opencode" ? "opencode" : "claude-code";
var AGENT_NAME = AGENT === "codex" ? "Codex" : AGENT === "opencode" ? "OpenCode" : "Claude Code";
var STATE_DIR = import_node_path10.join(import_node_os7.homedir(), ".cache", "lanework", "checkpoint");
var LOG = import_node_path10.join(STATE_DIR, "hook.log");
var THIN_MS = 60000;
var PUSH_TIMEOUT_MS = 30000;
var HTTP_TIMEOUT_MS = 1e4;
function log(message) {
  try {
    import_node_fs7.mkdirSync(STATE_DIR, { recursive: true, mode: 448 });
    if (import_node_fs7.existsSync(LOG)) {
      const { size, mode } = import_node_fs7.statSync(LOG);
      if (size > 512 * 1024)
        import_node_fs7.rmSync(LOG);
      else if (mode & 63)
        import_node_fs7.chmodSync(LOG, 384);
    }
    import_node_fs7.appendFileSync(LOG, `${new Date().toISOString()} ${redact(message)}
`, {
      mode: 384
    });
  } catch {}
}
function git(cwd, args, env) {
  const safe = args[0] === "diff" ? ["diff", "--no-ext-diff", "--no-textconv", ...args.slice(1)] : args;
  return import_node_child_process6.execFileSync("git", [...READ_FLAGS, ...safe], {
    cwd,
    env: { ...process.env, ...env, ...READ_ENV },
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    timeout: PUSH_TIMEOUT_MS
  }).trim();
}
function tryGit(cwd, args) {
  try {
    return git(cwd, args);
  } catch {
    return null;
  }
}
var sha256 = (s) => import_node_crypto6.createHash("sha256").update(s).digest("hex");
function clip2(s, max) {
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}
function clipTail(s, max) {
  if (s.length <= max)
    return s;
  const from = s.length - (max - 1);
  const nl = s.indexOf(`
`, from);
  const cut = nl !== -1 && nl - from < 200 ? nl + 1 : from;
  return `…${s.slice(cut)}`;
}
function readJson(file, fallback) {
  try {
    return JSON.parse(import_node_fs7.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}
function writeJson(file, value) {
  import_node_fs7.mkdirSync(STATE_DIR, { recursive: true, mode: 448 });
  import_node_fs7.writeFileSync(file, JSON.stringify(value), { mode: 384 });
}
function repoPath(path, root) {
  const trimmed = path.trim();
  if (!trimmed)
    return null;
  const rel = import_node_path10.isAbsolute(trimmed) ? import_node_path10.relative(root, trimmed) : trimmed;
  if (!rel || import_node_path10.isAbsolute(rel) || rel.startsWith("..") || rel.startsWith("~"))
    return null;
  return rel;
}
function userText(content) {
  const raw = typeof content === "string" ? content : Array.isArray(content) ? content.filter((b) => b.type === "text" && typeof b.text === "string").map((b) => b.text).join(`
`) : "";
  return raw.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, "").trim();
}
var CONDUCTOR_OPEN = "<lanework_conductor";
var USER_REQUEST_OPEN = `<user_request>
`;
var USER_REQUEST_CLOSE = `
</user_request>`;
var HANDOFF_OPEN = "<lanework-handoff";
var HANDOFF_MESSAGE = "User message:";
function turnOf(content) {
  const text = userText(content);
  if (!text)
    return null;
  if (text.startsWith(CONDUCTOR_OPEN)) {
    const start = text.lastIndexOf(USER_REQUEST_OPEN);
    const end = text.lastIndexOf(USER_REQUEST_CLOSE);
    if (start !== -1 && end > start) {
      const request = text.slice(start + USER_REQUEST_OPEN.length, end).trim();
      if (request)
        return { request };
    }
    return { request: null };
  }
  if (text.startsWith(HANDOFF_OPEN)) {
    const at = text.lastIndexOf(HANDOFF_MESSAGE);
    const request = at === -1 ? "" : text.slice(at + HANDOFF_MESSAGE.length).trim();
    return { request: request || null };
  }
  if (text.startsWith("<lanework_"))
    return { request: null };
  if (text.startsWith("<"))
    return null;
  return { request: text };
}
function resultText(content) {
  if (typeof content === "string")
    return content;
  if (Array.isArray(content)) {
    return content.map((b) => typeof b?.text === "string" ? b.text : "").join(`
`);
  }
  return "";
}
var TASK_ID = /\b[A-Z]{2,5}-\d{1,5}\b/g;
var NOT_TASK_ID = /^(?:UTF|SHA|ISO|RFC|HTTP|TLS|CVE|MD|AES|RSA|ES|ECMA)-/;
var CARD_WRITE_TOOLS = new Set([
  "create_review",
  "checkpoint",
  "toggle_item",
  "set_status",
  "update_review",
  "review_card"
]);
var BOARD_ID2 = /^[A-Za-z0-9_-]{1,64}$/;
var boardIdOf = (value) => typeof value === "string" && BOARD_ID2.test(value) ? value : null;
var isCardWrite = (tool) => CARD_WRITE_TOOLS.has(tool.replace(/^(?:mcp__)?lanework_{1,2}/, ""));
function refused2(b) {
  if (b.is_error === true)
    return true;
  return /^\s*\{\s*"error"\s*:/.test(resultText(b.content));
}
function digest(transcript, root, lastMessage = null) {
  const lines = [];
  for (const raw of transcript.split(`
`)) {
    if (!raw.trim())
      continue;
    try {
      lines.push(JSON.parse(raw));
    } catch {}
  }
  let mcpTaskId = null;
  let mcpBoardId = null;
  let typedTaskId = null;
  let request = null;
  let replies = [];
  let previousReplies = [];
  const uses = new Map;
  const failed = new Map;
  const writes = new Map;
  const files = [];
  const commandIds = [];
  for (const line of lines) {
    if (line.isSidechain)
      continue;
    const content = line.message?.content;
    if (line.type === "user") {
      const turn = turnOf(content);
      if (turn) {
        if (replies.length)
          previousReplies = replies;
        replies = [];
        if (turn.request) {
          request = turn.request;
          for (const m of turn.request.match(TASK_ID) ?? []) {
            if (!NOT_TASK_ID.test(m))
              typedTaskId = m;
          }
        }
      }
      if (Array.isArray(content)) {
        for (const b of content) {
          if (b.type !== "tool_result" || !b.tool_use_id)
            continue;
          failed.set(b.tool_use_id, b.is_error === true);
          const use = uses.get(b.tool_use_id);
          if (use?.name.startsWith("mcp__lanework__") && !refused2(b)) {
            const minted = /"taskId":\s*"([^"]+)"/.exec(resultText(b.content));
            if (minted?.[1] && use.name.endsWith("create_review")) {
              mcpTaskId = minted[1];
              mcpBoardId = boardIdOf(use.input.board_id);
            }
            const write = writes.get(b.tool_use_id);
            if (write) {
              mcpTaskId = write.card;
              mcpBoardId = write.board;
            }
          }
        }
      }
    } else if (line.type === "assistant" && Array.isArray(content)) {
      if (line.isApiErrorMessage)
        continue;
      for (const b of content) {
        if (b.type === "text" && b.text?.trim())
          replies.push(b.text.trim());
        if (b.type !== "tool_use" || !b.id || !b.name)
          continue;
        const input = b.input ?? {};
        uses.set(b.id, { name: b.name, input });
        if (b.name.startsWith("mcp__lanework__") && isCardWrite(b.name) && typeof input.card === "string") {
          writes.set(b.id, {
            card: input.card,
            board: boardIdOf(input.board_id)
          });
        }
        if (["Edit", "Write", "NotebookEdit"].includes(b.name)) {
          const path = input.file_path ?? input.notebook_path;
          if (typeof path === "string") {
            const rel = repoPath(path, root);
            if (rel) {
              const at = files.indexOf(rel);
              if (at !== -1)
                files.splice(at, 1);
              files.push(rel);
            }
          }
        }
        if (b.name === "Bash" && typeof input.command === "string") {
          commandIds.push(b.id);
        }
      }
    }
  }
  const commands = commandIds.slice(-15).map((id) => ({
    command: clip2(String(uses.get(id)?.input.command ?? "").split(`
`)[0] ?? "", 300),
    ok: failed.has(id) ? !failed.get(id) : null
  }));
  const final = lastMessage?.trim();
  if (final && !replies.join(`

`).endsWith(final))
    replies.push(final);
  return {
    taskId: mcpTaskId ?? typedTaskId,
    boardId: mcpTaskId ? mcpBoardId : null,
    request,
    lastReply: (replies.length ? replies : previousReplies).join(`

`) || null,
    replyIsPrevious: !replies.length && previousReplies.length > 0,
    files: files.slice(-100),
    commands
  };
}
var JS_STRING = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/.source;
var CARD_ARG = new RegExp(/["']?\bcard["']?\s*:\s*/.source + JS_STRING, "g");
var BOARD_ARG = new RegExp(/["']?\bboard_id["']?\s*:\s*/.source + JS_STRING, "g");
function scriptBoard(blob) {
  let board = null;
  for (const m of blob.matchAll(BOARD_ARG))
    board = unquote(m[1] ?? "");
  return boardIdOf(board);
}
var EXEC_CMD = new RegExp(/exec_command\(\s*\{\s*["']?cmd["']?\s*:\s*/.source + JS_STRING, "g");
var PATCH_FILE = /\*\*\* (?:Update|Add|Delete) File: ([^\n]+)/g;
var LANEWORK_CALL = /lanework|\b(?:get_review|toggle_item|update_review|set_status|review_card|create_review|list_reviews)\b/;
function unquote(literal) {
  if (literal.startsWith('"')) {
    try {
      return JSON.parse(literal);
    } catch {
      return literal.slice(1, -1);
    }
  }
  return literal.slice(1, -1).replace(/\\(.)/g, "$1");
}
function findCodexRollout(sessionId) {
  if (!sessionId)
    return null;
  const base = import_node_path10.join(process.env.CODEX_HOME || import_node_path10.join(import_node_os7.homedir(), ".codex"), "sessions");
  const ls = (dir) => {
    try {
      return import_node_fs7.readdirSync(dir).sort().reverse();
    } catch {
      return [];
    }
  };
  let days = 0;
  for (const year of ls(base))
    for (const month of ls(import_node_path10.join(base, year)))
      for (const day of ls(import_node_path10.join(base, year, month))) {
        if (++days > 3)
          return null;
        const dir = import_node_path10.join(base, year, month, day);
        const hit = ls(dir).find((name) => name.endsWith(`${sessionId}.jsonl`));
        if (hit)
          return import_node_path10.join(dir, hit);
      }
  return null;
}
var texts = (content) => (Array.isArray(content) ? content : []).map((part) => typeof part?.text === "string" ? part.text : "").join(`
`).trim();
function digestCodex(transcript, root, lastMessage) {
  let mcpTaskId = null;
  let mcpBoardId = null;
  let typedTaskId = null;
  let request = null;
  let replies = [];
  let previousReplies = [];
  let structured = false;
  const files = [];
  const commands = [];
  let scriptTaskId = null;
  let scriptBoardId = null;
  const scriptFiles = [];
  const scriptCommands = [];
  const calls = new Map;
  const touch = (list, path) => {
    const rel = repoPath(path.trim().replace(/^file:\/\//, ""), root);
    if (!rel)
      return;
    const at = list.indexOf(rel);
    if (at !== -1)
      list.splice(at, 1);
    list.push(rel);
  };
  const typed = (text) => {
    if (!text || text.startsWith("<") || text.startsWith("# AGENTS.md"))
      return;
    request = text;
    if (replies.length)
      previousReplies = replies;
    replies = [];
    for (const m of text.match(TASK_ID) ?? [])
      if (!NOT_TASK_ID.test(m))
        typedTaskId = m;
  };
  for (const raw of transcript.split(`
`)) {
    if (!raw.trim())
      continue;
    let line;
    try {
      line = JSON.parse(raw);
    } catch {
      continue;
    }
    const p = line.payload ?? {};
    const item = p.type === "item_completed" ? p.item : undefined;
    if (item) {
      structured = true;
      if (item.type === "UserMessage")
        typed(texts(item.content));
      else if (item.type === "AgentMessage") {
        const text = texts(item.content);
        if (text)
          replies.push(text);
      } else if (item.type === "CommandExecution") {
        const argv = Array.isArray(item.command) ? item.command : [];
        const script = String(argv[argv.length - 1] ?? "");
        commands.push({
          command: clip2(script.split(`
`)[0] ?? "", 300),
          ok: typeof item.exit_code === "number" ? item.exit_code === 0 : null
        });
      } else if (item.type === "FileChange" && item.changes) {
        for (const path of Object.keys(item.changes))
          touch(files, path);
      } else if (item.type === "McpToolCall" && typeof item.server === "string" && item.server.includes("lanework")) {
        const args = item.arguments ?? {};
        const accepted = !item.error && item.status !== "failed";
        if (accepted && typeof args.card === "string" && typeof item.tool === "string" && isCardWrite(item.tool)) {
          mcpTaskId = args.card;
          mcpBoardId = boardIdOf(args.board_id);
        }
        if (accepted && item.tool === "create_review") {
          const minted = /\\?"taskId\\?"\s*:\s*\\?"([^"\\]+)/.exec(JSON.stringify(item.result ?? ""));
          if (minted?.[1]) {
            mcpTaskId = minted[1];
            mcpBoardId = boardIdOf(args.board_id);
          }
        }
      }
      continue;
    }
    if (line.type !== "response_item")
      continue;
    if (p.type === "message" && p.role === "user") {
      if (!structured)
        typed(texts(p.content));
    } else if (p.type === "function_call" || p.type === "custom_tool_call") {
      const source = typeof p.input === "string" ? p.input : typeof p.arguments === "string" ? p.arguments : "";
      const blob = `${p.name ?? ""}
${source}`;
      if (p.call_id)
        calls.set(p.call_id, blob);
      if (LANEWORK_CALL.test(blob))
        for (const m of blob.matchAll(CARD_ARG)) {
          scriptTaskId = unquote(m[1] ?? "");
          scriptBoardId = scriptBoard(blob);
        }
      for (const m of blob.matchAll(PATCH_FILE))
        touch(scriptFiles, m[1] ?? "");
      for (const m of blob.matchAll(EXEC_CMD))
        scriptCommands.push({
          command: clip2(unquote(m[1] ?? "").split(`
`)[0] ?? "", 300),
          ok: null
        });
    } else if (p.type === "function_call_output" || p.type === "custom_tool_call_output") {
      const call = p.call_id && calls.get(p.call_id) || "";
      if (!call.includes("create_review"))
        continue;
      const out = typeof p.output === "string" ? p.output : JSON.stringify(p.output ?? "");
      const minted = /\\?"taskId\\?"\s*:\s*\\?"([^"\\]+)/.exec(out);
      if (minted?.[1]) {
        scriptTaskId = minted[1];
        scriptBoardId = scriptBoard(call);
      }
    }
  }
  const fromStdin = lastMessage?.trim() || null;
  const turn = replies.length ? replies : previousReplies;
  const boundTask = structured ? mcpTaskId : scriptTaskId;
  return {
    taskId: boundTask ?? typedTaskId,
    boardId: boundTask ? structured ? mcpBoardId : scriptBoardId : null,
    request,
    lastReply: fromStdin ?? (turn.join(`

`) || null),
    replyIsPrevious: !fromStdin && !replies.length && previousReplies.length > 0,
    files: (structured ? files : scriptFiles).slice(-100),
    commands: (structured ? commands : scriptCommands).slice(-15)
  };
}
function opencodeDataDir() {
  if (process.env.OPENCODE_DATA_DIR)
    return process.env.OPENCODE_DATA_DIR;
  if (process.env.XDG_DATA_HOME)
    return import_node_path10.join(process.env.XDG_DATA_HOME, "opencode");
  return import_node_path10.join(import_node_os7.homedir(), ".local", "share", "opencode");
}
var asObject = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : {};
function parseData(raw) {
  if (typeof raw !== "string")
    return {};
  try {
    return asObject(JSON.parse(raw));
  } catch {
    return {};
  }
}
function opencodeTool(block) {
  const name = typeof block.name === "string" ? block.name : typeof block.tool === "string" ? block.tool : null;
  if (!name)
    return null;
  const state = asObject(block.state);
  const metadata = asObject(state.metadata);
  const output = typeof state.output === "string" ? state.output : Array.isArray(state.content) ? state.content.map((part) => {
    const text = asObject(part).text;
    return typeof text === "string" ? text : "";
  }).join(`
`) : "";
  return {
    name,
    input: asObject(state.input),
    status: typeof state.status === "string" ? state.status : null,
    output,
    exit: typeof metadata.exit === "number" ? metadata.exit : null
  };
}
function opencodeV2Messages(db, sessionId) {
  const rows = db.prepare(`SELECT id, type, data FROM session_message
        WHERE session_id = ? AND type IN ('user', 'assistant')
        ORDER BY seq`).all(sessionId);
  const stored = new Map;
  try {
    const parts = db.prepare(`SELECT message_id AS message, data FROM session_part
          WHERE session_id = ? ORDER BY message_id, ordinal`).all(sessionId);
    for (const part of parts) {
      if (typeof part.message !== "string")
        continue;
      const list = stored.get(part.message) ?? [];
      list.push(parseData(part.data));
      stored.set(part.message, list);
    }
  } catch {}
  const messages = [];
  for (const row of rows) {
    const data = parseData(row.data);
    if (row.type === "user") {
      const text = typeof data.text === "string" ? data.text : "";
      messages.push({ role: "user", texts: [text], tools: [] });
      continue;
    }
    const message = {
      role: "assistant",
      texts: [],
      tools: []
    };
    const content = Array.isArray(data.content) && data.content.length ? data.content : (typeof row.id === "string" ? stored.get(row.id) : null) ?? [];
    for (const raw of content) {
      const block = asObject(raw);
      if (block.type === "text" && typeof block.text === "string")
        message.texts.push(block.text);
      else if (block.type === "tool") {
        const tool = opencodeTool(block);
        if (tool)
          message.tools.push(tool);
      }
    }
    messages.push(message);
  }
  return messages;
}
function opencodeV1Messages(db, sessionId) {
  const rows = db.prepare(`SELECT m.id AS id, m.data AS message, p.data AS part
         FROM message m LEFT JOIN part p ON p.message_id = m.id
        WHERE m.session_id = ?
        ORDER BY m.time_created, m.id, p.id`).all(sessionId);
  const messages = [];
  let current = null;
  for (const row of rows) {
    if (current?.id !== row.id) {
      const role = parseData(row.message).role;
      current = role === "user" || role === "assistant" ? { id: row.id, message: { role, texts: [], tools: [] } } : null;
      if (current)
        messages.push(current.message);
    }
    if (!current)
      continue;
    const part = parseData(row.part);
    if (part.type === "text" && typeof part.text === "string") {
      if (part.synthetic !== true)
        current.message.texts.push(part.text);
    } else if (part.type === "tool") {
      const tool = opencodeTool(part);
      if (tool)
        current.message.tools.push(tool);
    }
  }
  return messages;
}
function readOpencodeSession(sessionId, file = import_node_path10.join(opencodeDataDir(), "opencode.db")) {
  if (!import_node_fs7.existsSync(file))
    return null;
  const sqlite = process.getBuiltinModule?.("node:sqlite");
  if (!sqlite) {
    log("node:sqlite is not available; OpenCode's session cannot be read");
    return null;
  }
  const db = new sqlite.DatabaseSync(file, { readOnly: true });
  try {
    const has = (table) => db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(table) !== undefined;
    for (const [sessions, read] of [
      ["session_v2", opencodeV2Messages],
      ["session", opencodeV1Messages]
    ]) {
      if (!has(sessions))
        continue;
      const session = db.prepare(`SELECT directory FROM ${sessions} WHERE id = ?`).get(sessionId);
      if (!session)
        continue;
      return {
        directory: typeof session.directory === "string" ? session.directory : null,
        messages: read(db, sessionId)
      };
    }
    return null;
  } finally {
    db.close();
  }
}
var OPENCODE_FILE_TOOLS = new Set(["edit", "write", "multiedit", "patch"]);
function digestOpencode(messages, root) {
  let mcpTaskId = null;
  let mcpBoardId = null;
  let typedTaskId = null;
  let request = null;
  let replies = [];
  let previousReplies = [];
  const files = [];
  const commands = [];
  const touch = (path) => {
    const rel = repoPath(path, root);
    if (!rel)
      return;
    const at = files.indexOf(rel);
    if (at !== -1)
      files.splice(at, 1);
    files.push(rel);
  };
  for (const message of messages) {
    if (message.role === "user") {
      const text = message.texts.join(`
`).replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, "").trim();
      if (!text || text.startsWith("<"))
        continue;
      request = text;
      if (replies.length)
        previousReplies = replies;
      replies = [];
      for (const m of text.match(TASK_ID) ?? [])
        if (!NOT_TASK_ID.test(m))
          typedTaskId = m;
      continue;
    }
    for (const text of message.texts)
      if (text.trim())
        replies.push(text.trim());
    for (const tool of message.tools) {
      const { name, input } = tool;
      if (name.startsWith("lanework_")) {
        if (tool.status !== "error" && isCardWrite(name) && typeof input.card === "string") {
          mcpTaskId = input.card;
          mcpBoardId = boardIdOf(input.board_id);
        }
        if (tool.status !== "error" && name.endsWith("create_review")) {
          const minted = /\\?"taskId\\?"\s*:\s*\\?"([^"\\]+)/.exec(tool.output);
          if (minted?.[1]) {
            mcpTaskId = minted[1];
            mcpBoardId = boardIdOf(input.board_id);
          }
        }
      }
      if (OPENCODE_FILE_TOOLS.has(name)) {
        const path = input.filePath ?? input.file_path ?? input.path;
        if (typeof path === "string")
          touch(path);
      }
      if (name === "apply_patch" && typeof input.patchText === "string")
        for (const m of input.patchText.matchAll(PATCH_FILE))
          touch((m[1] ?? "").trim());
      if (name === "bash" && typeof input.command === "string")
        commands.push({
          command: clip2(input.command.split(`
`)[0] ?? "", 300),
          ok: tool.status === "error" ? false : tool.exit !== null ? tool.exit === 0 : tool.status === "completed" ? true : null
        });
    }
  }
  return {
    taskId: mcpTaskId ?? typedTaskId,
    boardId: mcpTaskId ? mcpBoardId : null,
    request,
    lastReply: (replies.length ? replies : previousReplies).join(`

`) || null,
    replyIsPrevious: !replies.length && previousReplies.length > 0,
    files: files.slice(-100),
    commands: commands.slice(-15)
  };
}
var readSecret2 = () => readSecret(API);
async function http(path, init = {}) {
  const { secret, ...rest } = init;
  return fetch(`${API}${path}`, {
    ...rest,
    signal: AbortSignal.timeout(HTTP_TIMEOUT_MS),
    headers: {
      "Content-Type": "application/json",
      [AGENT_HEADER]: AGENT,
      ...secret ? { Authorization: `Bearer ${secret}` } : {},
      ...rest.headers
    }
  });
}
var BOARD_TTL_MS = 60 * 60 * 1000;
var BOARDS_FILE = import_node_path10.join(STATE_DIR, "boards.json");
function boardKey(remote, secret) {
  return [API, sha256(secret).slice(0, 12), remote].join(" ");
}
function readBoards() {
  const cache = readJson(BOARDS_FILE, {});
  const fresh = {};
  const now = Date.now();
  for (const [key, entry] of Object.entries(cache)) {
    const e = entry;
    if (e && typeof e.id === "string" && typeof e.at === "number" && now - e.at < BOARD_TTL_MS)
      fresh[key] = { id: e.id, at: e.at };
  }
  return fresh;
}
function evictBoard(remote, secret) {
  const cache = readBoards();
  const key = boardKey(remote, secret);
  if (!(key in cache))
    return;
  delete cache[key];
  writeJson(BOARDS_FILE, cache);
}
async function boardFor(remote, secret) {
  const cache = readBoards();
  const key = boardKey(remote, secret);
  const hit = cache[key];
  if (hit)
    return hit.id;
  const res = await http(paths.boardsForRepo(remote), { secret });
  if (!res.ok) {
    log(`board lookup ${res.status} for ${remote}`);
    return null;
  }
  const { boards } = await res.json();
  if (boards.length !== 1) {
    log(`${boards.length} boards linked to ${remote}; not guessing`);
    return null;
  }
  const id = boards[0]?.workspaceId ?? null;
  if (id)
    writeJson(BOARDS_FILE, { ...cache, [key]: { id, at: Date.now() } });
  return id;
}
function refusal(root, env) {
  const changed = git(root, ["diff", "--cached", "--name-only", "-z", "--diff-filter=ACMRT", "HEAD"], env).split("\x00").filter(Boolean);
  const file = changed.find(isSecretFile);
  if (file)
    return `${file} looks like a secrets file`;
  const patch = import_node_child_process6.execFileSync("git", [
    "diff",
    "--cached",
    "-U0",
    "--no-color",
    "--no-ext-diff",
    "--no-textconv",
    "--diff-filter=ACMRT",
    "HEAD"
  ], {
    cwd: root,
    env: { ...process.env, ...env, ...READ_ENV },
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    timeout: PUSH_TIMEOUT_MS
  });
  let current = "";
  for (const line of patch.split(`
`)) {
    if (line.startsWith("+++ ")) {
      current = line.slice(4).replace(/^b\//, "");
    } else if (line.startsWith("+") && redactSecrets(line) !== line) {
      return `an added line in ${current} looks like a secret`;
    }
  }
  return null;
}
function snapshot(root, taskId, untracked = PUSH_WIP_UNTRACKED) {
  const index = import_node_path10.resolve(root, git(root, ["rev-parse", "--git-path", `lanework-wip-${process.pid}.index`]));
  try {
    const env = { GIT_INDEX_FILE: index };
    git(root, ["read-tree", "HEAD"], env);
    git(root, ["add", untracked ? "-A" : "-u"], env);
    const tree = git(root, ["write-tree"], env);
    if (tree === git(root, ["rev-parse", "HEAD^{tree}"])) {
      return { wipRef: null, wipSha: null };
    }
    let refused;
    try {
      refused = refusal(root, env);
    } catch (error) {
      refused = `it could not be checked for secrets (${String(error)})`;
    }
    if (refused) {
      log(`wip for ${taskId} not pushed: ${refused}`);
      return { wipRef: null, wipSha: null };
    }
    const sha = git(root, ["commit-tree", tree, "-p", "HEAD", "-m", `lanework wip ${taskId}`], {
      GIT_AUTHOR_NAME: "lanework checkpoint",
      GIT_AUTHOR_EMAIL: "checkpoint@lanework.dev",
      GIT_COMMITTER_NAME: "lanework checkpoint",
      GIT_COMMITTER_EMAIL: "checkpoint@lanework.dev"
    });
    const ref = `refs/lanework/wip/${taskId}`;
    try {
      git(root, [
        "push",
        "--quiet",
        "--force",
        "--no-verify",
        "origin",
        `${sha}:${ref}`
      ]);
      return { wipRef: ref, wipSha: sha };
    } catch (error) {
      log(`push of ${ref} failed: ${String(error)}`);
      return { wipRef: null, wipSha: sha };
    }
  } finally {
    import_node_fs7.rmSync(index, { force: true });
  }
}
var compactionOf = (input) => input.hook_event_name !== "PreCompact" ? null : input.trigger === "manual" || input.trigger === "auto" ? input.trigger : "unknown";
var REPLY_MAX = 5000;
function buildBody(d, extra) {
  const heading = d.replyIsPrevious ? `${AGENT_NAME}'s last message, from the turn BEFORE the request below (it stopped before replying to that one):` : `${AGENT_NAME}'s last message before it stopped:`;
  const body = d.lastReply ? `${heading}

${clipTail(redact(d.lastReply), REPLY_MAX)}` : `${AGENT_NAME} stopped before writing any reply in this session.`;
  const failure = extra.failure ? `[turn failed: ${clip2(redact(extra.failure.error), 60)}] ${AGENT_NAME}'s turn ended on an API error, not a normal stop.${extra.failure.message ? ` The error: ${clip2(redact(extra.failure.message), 300)}` : ""}

` : "";
  const summary = extra.compaction ? `[pre-compact, ${extra.compaction}] ${AGENT_NAME} was about to compact its context: this is where the work stood just before. Its next step is not known here; the agent is reminded to record one after the compaction.

${body}` : `${failure}${body}`;
  return {
    summary,
    request: d.request ? clip2(redact(d.request), 2000) : null,
    nextStep: null,
    files: d.files,
    commands: d.commands.map((c) => ({ ...c, command: redact(c.command) })),
    host: extra.host,
    session: extra.session,
    git: extra.git
  };
}
async function work(inputFile) {
  const input = readJson(inputFile, {});
  import_node_fs7.rmSync(inputFile, { force: true });
  if (AGENT === "opencode")
    return workOpencode(input);
  if (!input.cwd)
    return;
  const transcriptPath = input.transcript_path || (AGENT === "codex" ? findCodexRollout(input.session_id) : null);
  if (!transcriptPath)
    return;
  const root = tryGit(input.cwd, ["rev-parse", "--show-toplevel"]);
  const origin = root && tryGit(root, ["remote", "get-url", "origin"]);
  if (!root || !origin)
    return;
  const remote = stripUserinfo(origin);
  const transcript = import_node_fs7.readFileSync(transcriptPath, "utf8");
  const failure = input.hook_event_name === "StopFailure" ? {
    error: input.error || "unknown",
    message: input.last_assistant_message ?? null
  } : null;
  const final = failure ? null : input.last_assistant_message ?? null;
  const d = AGENT === "codex" ? digestCodex(transcript, root, final) : digest(transcript, root, final);
  const compaction = compactionOf(input);
  if (compaction && input.session_id)
    noteCompactionCard(STATE_DIR, input.session_id, d.taskId);
  if (!d.taskId) {
    log(`session ${input.session_id}: no card in the transcript; nothing sent`);
    return;
  }
  const bound = { ...d, taskId: d.taskId, boardId: liveBoardId(d.boardId) };
  const local = openLocal(bound, remote);
  try {
    await checkpointTo(local, bound, input, root, remote, {
      compaction,
      failure
    });
  } finally {
    local?.store.close();
  }
}
function liveBoardId(boardId) {
  if (!boardId)
    return null;
  try {
    return boardIdOf(movedBoardId(boardId)) ?? boardId;
  } catch (error) {
    log(`local board unavailable: ${String(error)}`);
    return boardId;
  }
}
function openLocal(d, remote) {
  try {
    return d.boardId ? localBoardById(d.boardId) : localBoardFor(remote);
  } catch (error) {
    log(`local board unavailable: ${String(error)}`);
    return null;
  }
}
async function workOpencode(input) {
  if (!input.session_id)
    return;
  const session = readOpencodeSession(input.session_id);
  if (!session) {
    log(`opencode session ${input.session_id}: not found; nothing sent`);
    return;
  }
  const cwd = input.cwd || session.directory;
  if (!cwd)
    return;
  const root = tryGit(cwd, ["rev-parse", "--show-toplevel"]);
  const origin = root && tryGit(root, ["remote", "get-url", "origin"]);
  if (!root || !origin)
    return;
  const remote = stripUserinfo(origin);
  const d = digestOpencode(session.messages, root);
  if (!d.taskId) {
    log(`session ${input.session_id}: no card in the transcript; nothing sent`);
    return;
  }
  const bound = { ...d, taskId: d.taskId, boardId: liveBoardId(d.boardId) };
  const local = openLocal(bound, remote);
  try {
    await checkpointTo(local, bound, input, root, remote);
  } finally {
    local?.store.close();
  }
}
var PENDING_TTL_MS = 7 * 24 * 60 * 60 * 1000;
var PENDING_BATCH = 20;
var failureFile = () => import_node_path10.join(STATE_DIR, "failure.json");
var pendingFile = (session) => import_node_path10.join(STATE_DIR, `pending-${sha256(session ?? "")}.json`);
var retryable = (status) => status >= 500 || status === 408 || status === 429;
function recordFailure(taskId, reason) {
  log(`checkpoint for ${taskId} not delivered: ${reason}`);
  try {
    writeJson(failureFile(), {
      at: Date.now(),
      taskId,
      reason: clip2(redact(reason), 200)
    });
  } catch {}
}
function savePending(session, pending) {
  import_node_fs7.mkdirSync(STATE_DIR, { recursive: true, mode: 448 });
  const file = pendingFile(session);
  const tmp = `${file}.${process.pid}.tmp`;
  import_node_fs7.writeFileSync(tmp, JSON.stringify(pending), { mode: 384 });
  import_node_fs7.renameSync(tmp, file);
}
async function sendPending(secret) {
  let names;
  try {
    names = import_node_fs7.readdirSync(STATE_DIR).filter((n) => n.startsWith("pending-") && n.endsWith(".json"));
  } catch {
    return;
  }
  for (const name of names.sort().slice(0, PENDING_BATCH)) {
    const file = import_node_path10.join(STATE_DIR, name);
    const pending = readJson(file, null);
    if (!pending || pending.api !== API || Date.now() - pending.at > PENDING_TTL_MS) {
      import_node_fs7.rmSync(file, { force: true });
      continue;
    }
    try {
      const boardId = liveBoardId(boardIdOf(pending.boardId)) ?? await boardFor(pending.remote, secret);
      if (!boardId) {
        import_node_fs7.rmSync(file, { force: true });
        continue;
      }
      const res = await http(paths.itemCheckpoints(boardId, pending.taskId), {
        method: "POST",
        secret,
        body: JSON.stringify(pending.body)
      });
      if (res.ok) {
        import_node_fs7.rmSync(file, { force: true });
        log(`sent the checkpoint for ${pending.taskId} that was saved earlier`);
      } else if (retryable(res.status)) {
        return;
      } else {
        import_node_fs7.rmSync(file, { force: true });
        log(`saved checkpoint for ${pending.taskId}: ${res.status}; dropped`);
      }
    } catch {
      return;
    }
  }
}
async function checkpointTo(local, d, input, root, remote, options = {}) {
  const secret = local ? null : readSecret2();
  if (!local && !secret) {
    log("no credential; turn the hook on in the Lanework app (Settings → Harness)");
    return;
  }
  if (!await readsAllowed(root)) {
    log(`${root}: its git settings run programs and it is not trusted in Lanework; nothing sent`);
    return;
  }
  const head = tryGit(root, ["rev-parse", "HEAD"]);
  const status = tryGit(root, ["status", "--porcelain"]) ?? "";
  const diff = tryGit(root, ["diff", "HEAD"]) ?? "";
  const code = sha256([d.boardId ?? "", d.taskId, head, status, sha256(diff)].join("\x00"));
  const stateFile = import_node_path10.join(STATE_DIR, `session-${sha256(input.session_id ?? "")}.json`);
  const last = readJson(stateFile, null);
  if (!options.compaction && !options.failure && last && last.code === code && Date.now() - last.at < THIN_MS)
    return;
  let boardId = null;
  let offline = null;
  let onRepo = true;
  if (local) {
    onRepo = !d.boardId || localBoardOnRepo(local, remote);
  } else if (d.boardId) {
    boardId = d.boardId;
    try {
      onRepo = await boardFor(remote, secret) === d.boardId;
    } catch {
      onRepo = false;
    }
  } else {
    try {
      boardId = await boardFor(remote, secret);
    } catch (error) {
      offline = `board lookup: ${String(error)}`;
    }
    if (!boardId && !offline)
      return;
  }
  if (options.compaction && input.session_id) {
    const board = local ? { id: local.projectId, name: localBoardName(local) } : boardId ? { id: boardId } : null;
    if (board)
      noteCompactionBoard(STATE_DIR, input.session_id, board);
  }
  const pushed = last?.pushedCode === code ? last.wip : null;
  const wip = PUSH_WIP && !offline && onRepo ? pushed ?? snapshot(root, d.taskId) : { wipRef: null, wipSha: null };
  const body = buildBody(d, {
    host: import_node_os7.hostname(),
    session: input.session_id ?? null,
    git: onRepo ? {
      branch: tryGit(root, ["rev-parse", "--abbrev-ref", "HEAD"]),
      head,
      wipRef: wip.wipRef,
      wipSha: wip.wipSha,
      diffStat: clip2(tryGit(root, ["diff", "HEAD", "--stat"]) ?? "", 3000) || null
    } : {},
    compaction: options.compaction ?? null,
    failure: options.failure ?? null
  });
  if (local) {
    try {
      writeLocalCheckpoint(local, d.taskId, body, AGENT);
    } catch (error) {
      recordFailure(d.taskId, `local board: ${String(error)}`);
      return;
    }
  } else {
    const keep = () => savePending(input.session_id ?? null, {
      at: Date.now(),
      api: API,
      remote,
      boardId: d.boardId,
      taskId: d.taskId,
      body
    });
    let res = null;
    if (!offline) {
      try {
        res = await http(paths.itemCheckpoints(boardId, d.taskId), {
          method: "POST",
          secret,
          body: JSON.stringify(body)
        });
      } catch (error) {
        offline = String(error);
      }
    }
    if (!res?.ok) {
      if (res && !d.boardId && [403, 404, 409].includes(res.status)) {
        evictBoard(remote, secret);
      }
      const reason = res ? `${res.status} ${clip2(await res.text(), 300)}` : offline ?? "no answer";
      recordFailure(d.taskId, reason);
      if (!res || retryable(res.status)) {
        try {
          keep();
        } catch (error) {
          log(`could not save the checkpoint for later: ${String(error)}`);
        }
      }
      return;
    }
    import_node_fs7.rmSync(pendingFile(input.session_id ?? null), { force: true });
    await sendPending(secret);
  }
  const state = {
    at: Date.now(),
    code,
    pushedCode: wip.wipRef || !wip.wipSha ? code : null,
    wip,
    taskId: d.taskId
  };
  writeJson(stateFile, state);
  if (options.compaction)
    log(`pre-compact checkpoint for ${d.taskId} (${options.compaction})`);
  if (options.failure)
    log(`stop-failure checkpoint for ${d.taskId} (${options.failure.error})`);
}
function boundTaskId(input) {
  if (!input.cwd || AGENT === "opencode")
    return null;
  const transcriptPath = input.transcript_path || (AGENT === "codex" ? findCodexRollout(input.session_id) : null);
  if (!transcriptPath)
    return null;
  const root = tryGit(input.cwd, ["rev-parse", "--show-toplevel"]);
  if (!root || !tryGit(root, ["remote", "get-url", "origin"]))
    return null;
  const transcript = import_node_fs7.readFileSync(transcriptPath, "utf8");
  return (AGENT === "codex" ? digestCodex(transcript, root, null) : digest(transcript, root)).taskId;
}
function remindAfterCompaction(input) {
  if (input.source !== "compact" || !input.session_id)
    return;
  const marker = takeCompactionMarker(STATE_DIR, input.session_id);
  if (!marker)
    return;
  const taskId = marker.taskId === undefined ? boundTaskId(input) : marker.taskId;
  if (!taskId)
    return;
  if (!isRemindableTaskId(taskId)) {
    log(`after compaction: ${clip2(taskId, 40)} is not a task id; no reminder`);
    return;
  }
  process.stdout.write(sessionStartOutput(compactReminder(taskId, marker.board)));
  log(`after compaction: reminded the agent to checkpoint ${taskId}`);
}
async function setup(token) {
  if (!token?.startsWith(TOKEN_PREFIXES.registration)) {
    console.error(`usage: bun apps/desktop/electron/hook/lanework-checkpoint.ts setup <lw_reg_…>
` + `Simpler: run \`lanework login\`, or sign in from the desktop app. A script can mint the token with POST ${API}/v1/tokens/registration while signed in.`);
    process.exit(1);
  }
  const res = await http(paths.machinesRegister(), {
    method: "POST",
    body: JSON.stringify({
      token,
      name: `${import_node_os7.hostname()} (checkpoint hook)`,
      hostname: import_node_os7.hostname(),
      os: import_node_os7.platform(),
      arch: import_node_os7.arch()
    })
  });
  if (!res.ok) {
    console.error(`registration failed: ${res.status} ${await res.text()}`);
    process.exit(1);
  }
  const { machineId, secret } = await res.json();
  if (!isMachineSecret(secret)) {
    console.error("registration failed: the server sent no valid credential");
    process.exit(1);
  }
  writeSecret(API, secret);
  if (readSecret2() !== secret) {
    console.error("the credential could not be read back");
    process.exit(1);
  }
  console.log(`enrolled as machine ${machineId}; credential saved to ${credentialLocation(API)}. Revoke it at ${DASH_MACHINES_URL}.`);
}
var SELF = process.argv[1] ?? "";
async function main() {
  const [mode, arg, value] = ARGS.positional;
  if (API_REFUSED && mode) {
    const note = `refused API ${stripUserinfo(API_ASKED)}: only https, or http on 127.0.0.1, ::1 or localhost; using ${API}`;
    log(note);
    if (mode !== "worker" && mode !== "mcp")
      console.error(note);
  }
  if (mode === "setup")
    return setup(arg);
  if (mode === "mcp") {
    try {
      await mcp();
    } catch (error) {
      process.stderr.write(`lanework mcp: ${error instanceof Error ? error.message : String(error)}
`);
      process.exitCode = 1;
    }
    return;
  }
  try {
    if (mode === "login")
      return await login(API, ARGS.flags.has("device"), ARGS.flags.has("force"), STATE_DIR);
    if (mode === "login-wait" && arg)
      return await waitForDeviceLogin(arg, STATE_DIR);
    if (mode === "logout")
      return await logout(API);
    if (mode === "status")
      return await status(API, STATE_DIR, desktopHookInstalled());
    if (mode === "config")
      return config(arg, value);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
    return;
  }
  if (mode === "worker" && arg) {
    try {
      await work(arg);
    } catch (error) {
      log(`worker failed: ${String(error)}`);
    }
    return;
  }
  if (ARGS.flags.has("plugin") && desktopHookInstalled())
    return;
  try {
    const stdin = import_node_fs7.readFileSync(0, "utf8");
    let input = {};
    try {
      input = JSON.parse(stdin);
    } catch {}
    if (input.hook_event_name === "SessionStart") {
      remindAfterCompaction(input);
      return;
    }
    if (input.hook_event_name === "PreCompact" && input.session_id)
      markCompaction(STATE_DIR, input.session_id);
    if (input.hook_event_name === "PreCompact" && AGENT === "claude-code")
      process.stdout.write(`${PRECOMPACT_INSTRUCTION}
`);
    import_node_fs7.mkdirSync(STATE_DIR, { recursive: true, mode: 448 });
    const file = import_node_path10.join(STATE_DIR, `input-${process.pid}-${Date.now()}.json`);
    import_node_fs7.writeFileSync(file, stdin, { mode: 384 });
    const flags = process.argv.slice(2).filter((a) => !ARGS.positional.includes(a));
    import_node_child_process6.spawn(process.execPath, [SELF, ...flags, "worker", file], {
      detached: true,
      stdio: "ignore"
    }).unref();
  } catch (error) {
    log(`hook failed: ${String(error)}`);
  }
}
if (import_node_path10.basename(SELF).startsWith("lanework-checkpoint"))
  main();

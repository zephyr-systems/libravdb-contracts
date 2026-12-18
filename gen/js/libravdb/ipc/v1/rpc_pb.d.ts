import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
/**
 * IngestMode controls whether a call replaces all existing nodes for the source_doc
 * or appends/merges them without deleting anything.
 *
 * @generated from enum libravdb.ipc.v1.IngestMode
 */
export declare enum IngestMode {
    /**
     * default — delete existing nodes, then insert new
     *
     * @generated from enum value: INGEST_MODE_REPLACE = 0;
     */
    REPLACE = 0,
    /**
     * skip delete, only insert new nodes
     *
     * @generated from enum value: INGEST_MODE_APPEND = 1;
     */
    APPEND = 1
}
/**
 * @generated from message libravdb.ipc.v1.RpcRequest
 */
export declare class RpcRequest extends Message<RpcRequest> {
    /**
     * @generated from field: uint64 id = 1;
     */
    id: bigint;
    /**
     * @generated from field: string method = 2;
     */
    method: string;
    /**
     * @generated from field: bytes params = 3;
     */
    params: Uint8Array<ArrayBuffer>;
    constructor(data?: PartialMessage<RpcRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.RpcRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RpcRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RpcRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RpcRequest;
    static equals(a: RpcRequest | PlainMessage<RpcRequest> | undefined, b: RpcRequest | PlainMessage<RpcRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.RpcResponse
 */
export declare class RpcResponse extends Message<RpcResponse> {
    /**
     * @generated from field: uint64 id = 1;
     */
    id: bigint;
    /**
     * @generated from field: bytes result = 2;
     */
    result: Uint8Array<ArrayBuffer>;
    /**
     * @generated from field: libravdb.ipc.v1.RpcError error = 3;
     */
    error?: RpcError;
    constructor(data?: PartialMessage<RpcResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.RpcResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RpcResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RpcResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RpcResponse;
    static equals(a: RpcResponse | PlainMessage<RpcResponse> | undefined, b: RpcResponse | PlainMessage<RpcResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.RpcError
 */
export declare class RpcError extends Message<RpcError> {
    /**
     * @generated from field: string message = 1;
     */
    message: string;
    /**
     * @generated from field: int32 code = 2;
     */
    code: number;
    constructor(data?: PartialMessage<RpcError>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.RpcError";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RpcError;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RpcError;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RpcError;
    static equals(a: RpcError | PlainMessage<RpcError> | undefined, b: RpcError | PlainMessage<RpcError> | undefined): boolean;
}
/**
 * Proto map values cannot be repeated; wrap string slices for exclude_by_collection.
 *
 * @generated from message libravdb.ipc.v1.StringList
 */
export declare class StringList extends Message<StringList> {
    /**
     * @generated from field: repeated string values = 1;
     */
    values: string[];
    constructor(data?: PartialMessage<StringList>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.StringList";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): StringList;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): StringList;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): StringList;
    static equals(a: StringList | PlainMessage<StringList> | undefined, b: StringList | PlainMessage<StringList> | undefined): boolean;
}
/**
 * Mirrors store.SearchResult (libravdbd/store/libravdb.go).
 *
 * @generated from message libravdb.ipc.v1.SearchResult
 */
export declare class SearchResult extends Message<SearchResult> {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: double score = 2;
     */
    score: number;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * @generated from field: bytes metadata_json = 4;
     */
    metadataJson: Uint8Array<ArrayBuffer>;
    /**
     * @generated from field: uint64 version = 5;
     */
    version: bigint;
    constructor(data?: PartialMessage<SearchResult>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.SearchResult";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SearchResult;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SearchResult;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SearchResult;
    static equals(a: SearchResult | PlainMessage<SearchResult> | undefined, b: SearchResult | PlainMessage<SearchResult> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MarkdownSourceMeta
 */
export declare class MarkdownSourceMeta extends Message<MarkdownSourceMeta> {
    /**
     * @generated from field: string source_root = 1;
     */
    sourceRoot: string;
    /**
     * @generated from field: string source_path = 2;
     */
    sourcePath: string;
    /**
     * @generated from field: string source_kind = 3;
     */
    sourceKind: string;
    /**
     * @generated from field: string file_hash = 4;
     */
    fileHash: string;
    /**
     * @generated from field: int64 source_size = 5;
     */
    sourceSize: bigint;
    /**
     * @generated from field: int64 source_mtime_ms = 6;
     */
    sourceMtimeMs: bigint;
    /**
     * @generated from field: int32 ingest_version = 7;
     */
    ingestVersion: number;
    /**
     * @generated from field: string hash_backend = 8;
     */
    hashBackend: string;
    /**
     * Inode change time in Unix milliseconds. Populated only when the
     * caller has filesystem access to ctime. Zero when unavailable.
     * Used by the plugin for priority ordering. Not used by the daemon
     * for deduplication.
     *
     * @generated from field: int64 source_ctime_ms = 9;
     */
    sourceCtimeMs: bigint;
    constructor(data?: PartialMessage<MarkdownSourceMeta>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MarkdownSourceMeta";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MarkdownSourceMeta;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MarkdownSourceMeta;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MarkdownSourceMeta;
    static equals(a: MarkdownSourceMeta | PlainMessage<MarkdownSourceMeta> | undefined, b: MarkdownSourceMeta | PlainMessage<MarkdownSourceMeta> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DreamPromotionEntry
 */
export declare class DreamPromotionEntry extends Message<DreamPromotionEntry> {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * @generated from field: double score = 2;
     */
    score: number;
    /**
     * @generated from field: int32 recall_count = 3;
     */
    recallCount: number;
    /**
     * @generated from field: int32 unique_queries = 4;
     */
    uniqueQueries: number;
    /**
     * @generated from field: string section = 5;
     */
    section: string;
    /**
     * @generated from field: int32 line = 6;
     */
    line: number;
    /**
     * @generated from field: int32 source_line = 7;
     */
    sourceLine: number;
    /**
     * @generated from field: bytes metadata_json = 8;
     */
    metadataJson: Uint8Array<ArrayBuffer>;
    constructor(data?: PartialMessage<DreamPromotionEntry>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DreamPromotionEntry";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DreamPromotionEntry;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DreamPromotionEntry;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DreamPromotionEntry;
    static equals(a: DreamPromotionEntry | PlainMessage<DreamPromotionEntry> | undefined, b: DreamPromotionEntry | PlainMessage<DreamPromotionEntry> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.IngestFeedback
 */
export declare class IngestFeedback extends Message<IngestFeedback> {
    /**
     * Current number of items waiting in the async ingest worker queue.
     * Zero when daemon runs synchronously. Treat zero as no information.
     *
     * @generated from field: int32 queue_depth = 1;
     */
    queueDepth: number;
    /**
     * Maximum capacity of the ingest worker queue.
     * Zero when daemon runs synchronously.
     *
     * @generated from field: int32 queue_capacity = 2;
     */
    queueCapacity: number;
    /**
     * When false the caller must stop sending ingest requests until
     * retry_after_ms has elapsed. Zero value (false in proto3) means
     * no signal — do not interpret zero as a stop instruction.
     * Daemon must explicitly set true to signal readiness.
     *
     * @generated from field: bool accept_more = 3;
     */
    acceptMore: boolean;
    /**
     * Suggested caller backoff in milliseconds when accept_more is false.
     * Zero means the daemon has no recommendation.
     *
     * @generated from field: int32 retry_after_ms = 4;
     */
    retryAfterMs: number;
    /**
     * Wall-clock duration of this ingest request in microseconds.
     * Includes AST parse, embedding inference, and store write.
     * Zero when not measured.
     *
     * @generated from field: int64 processing_time_us = 5;
     */
    processingTimeUs: bigint;
    /**
     * AST nodes that passed the IngestionGateThreshold quality filter
     * and were written to the vector store.
     *
     * @generated from field: int32 nodes_accepted = 6;
     */
    nodesAccepted: number;
    /**
     * AST nodes silently dropped by IngestionGateThreshold.
     * High rejected-to-accepted ratio indicates low-value document.
     *
     * @generated from field: int32 nodes_rejected = 7;
     */
    nodesRejected: number;
    /**
     * Estimated tokens actually embedded across all accepted nodes,
     * summed after sliding-window expansion. This is the real per-request
     * token consumption the caller can use for budget accounting.
     *
     * @generated from field: int32 tokens_ingested = 8;
     */
    tokensIngested: number;
    /**
     * The maximum number of tokens (estimated via heuristic) the daemon
     * will accept in a single request before rejecting it.
     *
     * @generated from field: int32 token_burst_limit = 9;
     */
    tokenBurstLimit: number;
    /**
     * The current number of unprocessed chunks sitting in the durable pending collection.
     *
     * @generated from field: int32 wal_depth = 10;
     */
    walDepth: number;
    /**
     * The maximum acceptable depth of the durable pending collection before the plugin should pause scanning.
     *
     * @generated from field: int32 wal_capacity = 11;
     */
    walCapacity: number;
    constructor(data?: PartialMessage<IngestFeedback>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.IngestFeedback";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): IngestFeedback;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): IngestFeedback;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): IngestFeedback;
    static equals(a: IngestFeedback | PlainMessage<IngestFeedback> | undefined, b: IngestFeedback | PlainMessage<IngestFeedback> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.AccessCountUpdate
 */
export declare class AccessCountUpdate extends Message<AccessCountUpdate> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    /**
     * @generated from field: repeated string ids = 2;
     */
    ids: string[];
    constructor(data?: PartialMessage<AccessCountUpdate>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.AccessCountUpdate";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AccessCountUpdate;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AccessCountUpdate;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AccessCountUpdate;
    static equals(a: AccessCountUpdate | PlainMessage<AccessCountUpdate> | undefined, b: AccessCountUpdate | PlainMessage<AccessCountUpdate> | undefined): boolean;
}
/**
 * Kernel message (libravdbd/server/kernel_handlers.go kernelMessage).
 *
 * @generated from message libravdb.ipc.v1.KernelMessage
 */
export declare class KernelMessage extends Message<KernelMessage> {
    /**
     * @generated from field: string role = 1;
     */
    role: string;
    /**
     * @generated from field: string content = 2;
     */
    content: string;
    /**
     * @generated from field: string id = 3;
     */
    id: string;
    constructor(data?: PartialMessage<KernelMessage>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.KernelMessage";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): KernelMessage;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): KernelMessage;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): KernelMessage;
    static equals(a: KernelMessage | PlainMessage<KernelMessage> | undefined, b: KernelMessage | PlainMessage<KernelMessage> | undefined): boolean;
}
/**
 * A cursor specifically for tracking the monotonic state of session turn ingestion.
 * Prevents duplicate ingestions and guarantees sequence integrity across restarts.
 *
 * @generated from message libravdb.ipc.v1.SessionSyncCursor
 */
export declare class SessionSyncCursor extends Message<SessionSyncCursor> {
    /**
     * @generated from field: int64 last_processed_index = 1;
     */
    lastProcessedIndex: bigint;
    /**
     * @generated from field: int64 session_version = 2;
     */
    sessionVersion: bigint;
    /**
     * @generated from field: string manifest_tail_hash = 3;
     */
    manifestTailHash: string;
    constructor(data?: PartialMessage<SessionSyncCursor>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.SessionSyncCursor";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SessionSyncCursor;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SessionSyncCursor;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SessionSyncCursor;
    static equals(a: SessionSyncCursor | PlainMessage<SessionSyncCursor> | undefined, b: SessionSyncCursor | PlainMessage<SessionSyncCursor> | undefined): boolean;
}
/**
 * assemble_context_internal debug is arbitrary JSON in the current daemon.
 *
 * @generated from message libravdb.ipc.v1.AssembleContextInternalResponse
 */
export declare class AssembleContextInternalResponse extends Message<AssembleContextInternalResponse> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.KernelMessage messages = 1;
     */
    messages: KernelMessage[];
    /**
     * @generated from field: int32 estimated_tokens = 2;
     */
    estimatedTokens: number;
    /**
     * @generated from field: string system_prompt_addition = 3;
     */
    systemPromptAddition: string;
    /**
     * @generated from field: libravdb.ipc.v1.AssemblyDebug debug = 4;
     */
    debug?: AssemblyDebug;
    /**
     * Exact coverage of the active projection. SHA-256 of the source identity,
     * NUL, role, NUL, and the original wire content. Identity is "id:" + host
     * ID or "index:" + decimal wire index for positional matching.
     *
     * @generated from field: repeated bytes covered_source_keys = 5;
     */
    coveredSourceKeys: Uint8Array[];
    constructor(data?: PartialMessage<AssembleContextInternalResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.AssembleContextInternalResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AssembleContextInternalResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AssembleContextInternalResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AssembleContextInternalResponse;
    static equals(a: AssembleContextInternalResponse | PlainMessage<AssembleContextInternalResponse> | undefined, b: AssembleContextInternalResponse | PlainMessage<AssembleContextInternalResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.PredictedContext
 */
export declare class PredictedContext extends Message<PredictedContext> {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
    /**
     * @generated from field: string collection = 4;
     */
    collection: string;
    /**
     * Ranking score, not a calibrated probability.
     *
     * @generated from field: double score = 5;
     */
    score: number;
    /**
     * @generated from field: string source_kind = 6;
     */
    sourceKind: string;
    /**
     * @generated from field: uint64 source_generation = 7;
     */
    sourceGeneration: bigint;
    /**
     * @generated from field: uint64 record_version = 8;
     */
    recordVersion: bigint;
    /**
     * @generated from field: uint32 horizon = 9;
     */
    horizon: number;
    /**
     * @generated from field: int64 expires_at_ms = 10;
     */
    expiresAtMs: bigint;
    /**
     * @generated from field: repeated string evidence_flags = 11;
     */
    evidenceFlags: string[];
    constructor(data?: PartialMessage<PredictedContext>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.PredictedContext";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): PredictedContext;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): PredictedContext;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): PredictedContext;
    static equals(a: PredictedContext | PlainMessage<PredictedContext> | undefined, b: PredictedContext | PlainMessage<PredictedContext> | undefined): boolean;
}
/**
 * Typed debug payload for assemble_context_internal.
 * Mirrors the fields produced by the transport layer's assembleDebugToProto.
 *
 * @generated from message libravdb.ipc.v1.AssemblyDebug
 */
export declare class AssemblyDebug extends Message<AssemblyDebug> {
    /**
     * @generated from field: bool recovery_trigger_fired = 1;
     */
    recoveryTriggerFired: boolean;
    /**
     * @generated from field: bool cross_session_raw_recovery = 2;
     */
    crossSessionRawRecovery: boolean;
    /**
     * @generated from field: int32 recovery_reserve_tokens = 3;
     */
    recoveryReserveTokens: number;
    /**
     * @generated from field: repeated libravdb.ipc.v1.RecoveryOrderEntry recovery_deduped_order = 4;
     */
    recoveryDedupedOrder: RecoveryOrderEntry[];
    /**
     * @generated from field: repeated libravdb.ipc.v1.RecoveryOrderEntry recovery_fitted_order = 5;
     */
    recoveryFittedOrder: RecoveryOrderEntry[];
    constructor(data?: PartialMessage<AssemblyDebug>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.AssemblyDebug";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AssemblyDebug;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AssemblyDebug;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AssemblyDebug;
    static equals(a: AssemblyDebug | PlainMessage<AssemblyDebug> | undefined, b: AssemblyDebug | PlainMessage<AssemblyDebug> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.RecoveryOrderEntry
 */
export declare class RecoveryOrderEntry extends Message<RecoveryOrderEntry> {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string recovery_scope = 2;
     */
    recoveryScope: string;
    /**
     * @generated from field: double final_score = 3;
     */
    finalScore: number;
    /**
     * @generated from field: int32 token_estimate = 4;
     */
    tokenEstimate: number;
    constructor(data?: PartialMessage<RecoveryOrderEntry>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.RecoveryOrderEntry";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RecoveryOrderEntry;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RecoveryOrderEntry;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RecoveryOrderEntry;
    static equals(a: RecoveryOrderEntry | PlainMessage<RecoveryOrderEntry> | undefined, b: RecoveryOrderEntry | PlainMessage<RecoveryOrderEntry> | undefined): boolean;
}
/**
 * Pointer-backed overrides: optional preserves unset vs zero for Go migration.
 *
 * @generated from message libravdb.ipc.v1.AssembleConfigOverrides
 */
export declare class AssembleConfigOverrides extends Message<AssembleConfigOverrides> {
    /**
     * LIVE — fields with confirmed daemon handlers
     *
     * @generated from field: optional bool use_session_recall_projection = 1;
     */
    useSessionRecallProjection?: boolean;
    /**
     * @generated from field: optional bool use_session_summary_search_experiment = 2;
     */
    useSessionSummarySearchExperiment?: boolean;
    /**
     * @generated from field: optional double token_budget_fraction = 3;
     */
    tokenBudgetFraction?: number;
    /**
     * @generated from field: optional double authored_hard_budget_fraction = 4;
     */
    authoredHardBudgetFraction?: number;
    /**
     * @generated from field: optional double authored_soft_budget_fraction = 5;
     */
    authoredSoftBudgetFraction?: number;
    /**
     * @generated from field: optional double elevated_guidance_budget_fraction = 6;
     */
    elevatedGuidanceBudgetFraction?: number;
    /**
     * @generated from field: optional int32 top_k = 7;
     */
    topK?: number;
    /**
     * @generated from field: optional int32 continuity_min_turns = 8;
     */
    continuityMinTurns?: number;
    /**
     * @generated from field: optional int32 continuity_tail_budget_tokens = 9;
     */
    continuityTailBudgetTokens?: number;
    /**
     * @generated from field: optional int32 continuity_prior_context_tokens = 10;
     */
    continuityPriorContextTokens?: number;
    /**
     * DEPRECATED — no daemon handler exists. Do not use until wired.
     * Tracking: confirm no active traffic before major version removal.
     * compact_threshold (field 11) was once used for compaction tuning;
     * the daemon now derives this internally from token budget signals.
     *
     * @generated from field: optional int32 compact_threshold = 11;
     */
    compactThreshold?: number;
    /**
     * @generated from field: optional int32 compact_session_token_budget = 12;
     */
    compactSessionTokenBudget?: number;
    /**
     * @generated from field: optional double section7_theta1 = 13;
     */
    section7Theta1?: number;
    /**
     * @generated from field: optional double section7_kappa = 14;
     */
    section7Kappa?: number;
    /**
     * @generated from field: optional double section7_hop_eta = 15;
     */
    section7HopEta?: number;
    /**
     * @generated from field: optional double section7_hop_threshold = 16;
     */
    section7HopThreshold?: number;
    /**
     * @generated from field: optional int32 section7_coarse_top_k = 17;
     */
    section7CoarseTopK?: number;
    /**
     * @generated from field: optional int32 section7_second_pass_top_k = 18;
     */
    section7SecondPassTopK?: number;
    /**
     * DEPRECATED — no daemon handler exists. Do not use until wired.
     * section7_authority_recency_lambda (field 19) is a latent authority
     * signal that was never connected to the ranking pipeline.
     *
     * @generated from field: optional double section7_authority_recency_lambda = 19;
     */
    section7AuthorityRecencyLambda?: number;
    /**
     * @generated from field: optional double section7_authority_recency_weight = 20;
     */
    section7AuthorityRecencyWeight?: number;
    /**
     * @generated from field: optional double section7_authority_frequency_weight = 21;
     */
    section7AuthorityFrequencyWeight?: number;
    /**
     * @generated from field: optional double section7_authority_authored_weight = 22;
     */
    section7AuthorityAuthoredWeight?: number;
    /**
     * @generated from field: optional double recovery_floor_score = 23;
     */
    recoveryFloorScore?: number;
    /**
     * @generated from field: optional int32 recovery_min_top_k = 24;
     */
    recoveryMinTopK?: number;
    /**
     * @generated from field: optional double recovery_min_confidence_mean = 25;
     */
    recoveryMinConfidenceMean?: number;
    /**
     * DEPRECATED — no daemon handler exists. Do not use until wired.
     * recency_lambda_session (field 26) was reserved for session-scoped
     * recency weighting but has no active handler in the daemon.
     *
     * @generated from field: optional double recency_lambda_session = 26;
     */
    recencyLambdaSession?: number;
    /**
     * @generated from field: optional double recency_lambda_user = 27;
     */
    recencyLambdaUser?: number;
    /**
     * DEPRECATED — no daemon handler exists. Do not use until wired.
     * recency_lambda_global (field 28) was reserved for global recency
     * weighting but has no active handler in the daemon.
     *
     * @generated from field: optional double recency_lambda_global = 28;
     */
    recencyLambdaGlobal?: number;
    /**
     * @generated from field: optional double ingestion_gate_threshold = 29;
     */
    ingestionGateThreshold?: number;
    /**
     * LIVE — plugin PR #160 is adding these; no contract change needed.
     * These fields are actively consumed by the daemon ranking pipeline.
     *
     * @generated from field: optional double section7_authority_salience_weight = 30;
     */
    section7AuthoritySalienceWeight?: number;
    /**
     * @generated from field: optional double section7_recency_access_lambda = 31;
     */
    section7RecencyAccessLambda?: number;
    /**
     * @generated from field: optional double section7_authority_access_weight = 32;
     */
    section7AuthorityAccessWeight?: number;
    /**
     * @generated from field: optional double section7_temporal_anchor_weight = 33;
     */
    section7TemporalAnchorWeight?: number;
    constructor(data?: PartialMessage<AssembleConfigOverrides>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.AssembleConfigOverrides";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AssembleConfigOverrides;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AssembleConfigOverrides;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AssembleConfigOverrides;
    static equals(a: AssembleConfigOverrides | PlainMessage<AssembleConfigOverrides> | undefined, b: AssembleConfigOverrides | PlainMessage<AssembleConfigOverrides> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.RankCandidate
 */
export declare class RankCandidate extends Message<RankCandidate> {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: double score = 3;
     */
    score: number;
    /**
     * @generated from field: bytes metadata_json = 4;
     */
    metadataJson: Uint8Array<ArrayBuffer>;
    constructor(data?: PartialMessage<RankCandidate>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.RankCandidate";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RankCandidate;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RankCandidate;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RankCandidate;
    static equals(a: RankCandidate | PlainMessage<RankCandidate> | undefined, b: RankCandidate | PlainMessage<RankCandidate> | undefined): boolean;
}
/**
 * health.Status (libravdbd/health/check.go) — health RPC.
 *
 * @generated from message libravdb.ipc.v1.HealthResponse
 */
export declare class HealthResponse extends Message<HealthResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: string message = 2;
     */
    message: string;
    constructor(data?: PartialMessage<HealthResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.HealthResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): HealthResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): HealthResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): HealthResponse;
    static equals(a: HealthResponse | PlainMessage<HealthResponse> | undefined, b: HealthResponse | PlainMessage<HealthResponse> | undefined): boolean;
}
/**
 * compact.Result (libravdbd/compact/summarize.go) plus engine-owned session
 * state after the compaction attempt — compact_session RPC.
 *
 * @generated from message libravdb.ipc.v1.CompactSessionResponse
 */
export declare class CompactSessionResponse extends Message<CompactSessionResponse> {
    /**
     * @generated from field: bool did_compact = 1;
     */
    didCompact: boolean;
    /**
     * @generated from field: int32 clusters_formed = 2;
     */
    clustersFormed: number;
    /**
     * @generated from field: int32 clusters_declined = 3;
     */
    clustersDeclined: number;
    /**
     * @generated from field: int32 turns_removed = 4;
     */
    turnsRemoved: number;
    /**
     * @generated from field: string summary_method = 5;
     */
    summaryMethod: string;
    /**
     * @generated from field: double mean_confidence = 6;
     */
    meanConfidence: number;
    /**
     * @generated from field: string summary_text = 7;
     */
    summaryText: string;
    /**
     * @generated from field: int32 tokens_after = 8;
     */
    tokensAfter: number;
    /**
     * Engine-owned session state after the compaction attempt.
     * Zero / false when the daemon is older and does not populate these.
     *
     * @generated from field: int64 last_compacted_turn = 9;
     */
    lastCompactedTurn: bigint;
    /**
     * @generated from field: int32 token_accumulator_after = 10;
     */
    tokenAccumulatorAfter: number;
    /**
     * @generated from field: int64 total_turns = 11;
     */
    totalTurns: bigint;
    /**
     * @generated from field: bool skipped_no_new_turns = 12;
     */
    skippedNoNewTurns: boolean;
    constructor(data?: PartialMessage<CompactSessionResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.CompactSessionResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CompactSessionResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CompactSessionResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CompactSessionResponse;
    static equals(a: CompactSessionResponse | PlainMessage<CompactSessionResponse> | undefined, b: CompactSessionResponse | PlainMessage<CompactSessionResponse> | undefined): boolean;
}
/**
 * SummarizeMessages — pluggable compaction summarization backend.
 *
 * @generated from message libravdb.ipc.v1.SummarizeMessagesRequest
 */
export declare class SummarizeMessagesRequest extends Message<SummarizeMessagesRequest> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.KernelMessage messages = 1;
     */
    messages: KernelMessage[];
    /**
     * @generated from field: int32 max_output_tokens = 2;
     */
    maxOutputTokens: number;
    constructor(data?: PartialMessage<SummarizeMessagesRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.SummarizeMessagesRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SummarizeMessagesRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SummarizeMessagesRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SummarizeMessagesRequest;
    static equals(a: SummarizeMessagesRequest | PlainMessage<SummarizeMessagesRequest> | undefined, b: SummarizeMessagesRequest | PlainMessage<SummarizeMessagesRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.SummarizeMessagesResponse
 */
export declare class SummarizeMessagesResponse extends Message<SummarizeMessagesResponse> {
    /**
     * @generated from field: string summary_text = 1;
     */
    summaryText: string;
    /**
     * @generated from field: string summary_method = 2;
     */
    summaryMethod: string;
    /**
     * @generated from field: double confidence = 3;
     */
    confidence: number;
    /**
     * @generated from field: int32 source_count = 4;
     */
    sourceCount: number;
    constructor(data?: PartialMessage<SummarizeMessagesResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.SummarizeMessagesResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SummarizeMessagesResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SummarizeMessagesResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SummarizeMessagesResponse;
    static equals(a: SummarizeMessagesResponse | PlainMessage<SummarizeMessagesResponse> | undefined, b: SummarizeMessagesResponse | PlainMessage<SummarizeMessagesResponse> | undefined): boolean;
}
/**
 * compact.GatingSignals (libravdbd/compact/gate.go) — gating_scalar RPC.
 *
 * @generated from message libravdb.ipc.v1.GatingScalarResponse
 */
export declare class GatingScalarResponse extends Message<GatingScalarResponse> {
    /**
     * @generated from field: double g = 1;
     */
    g: number;
    /**
     * @generated from field: double t = 2;
     */
    t: number;
    /**
     * @generated from field: double h = 3;
     */
    h: number;
    /**
     * @generated from field: double r = 4;
     */
    r: number;
    /**
     * @generated from field: double d = 5;
     */
    d: number;
    /**
     * @generated from field: double input_freq = 6;
     */
    inputFreq: number;
    /**
     * @generated from field: double mem_saturation = 7;
     */
    memSaturation: number;
    /**
     * @generated from field: double p = 8;
     */
    p: number;
    /**
     * @generated from field: double a = 9;
     */
    a: number;
    /**
     * @generated from field: double dtech = 10;
     */
    dtech: number;
    /**
     * @generated from field: double gconv = 11;
     */
    gconv: number;
    /**
     * @generated from field: double gtech = 12;
     */
    gtech: number;
    constructor(data?: PartialMessage<GatingScalarResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.GatingScalarResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GatingScalarResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GatingScalarResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GatingScalarResponse;
    static equals(a: GatingScalarResponse | PlainMessage<GatingScalarResponse> | undefined, b: GatingScalarResponse | PlainMessage<GatingScalarResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ExportMemoryRecord
 */
export declare class ExportMemoryRecord extends Message<ExportMemoryRecord> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * @generated from field: bytes metadata_json = 4;
     */
    metadataJson: Uint8Array<ArrayBuffer>;
    constructor(data?: PartialMessage<ExportMemoryRecord>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ExportMemoryRecord";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExportMemoryRecord;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExportMemoryRecord;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExportMemoryRecord;
    static equals(a: ExportMemoryRecord | PlainMessage<ExportMemoryRecord> | undefined, b: ExportMemoryRecord | PlainMessage<ExportMemoryRecord> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.EnsureCollectionsRequest
 */
export declare class EnsureCollectionsRequest extends Message<EnsureCollectionsRequest> {
    /**
     * @generated from field: repeated string collections = 1;
     */
    collections: string[];
    constructor(data?: PartialMessage<EnsureCollectionsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.EnsureCollectionsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): EnsureCollectionsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): EnsureCollectionsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): EnsureCollectionsRequest;
    static equals(a: EnsureCollectionsRequest | PlainMessage<EnsureCollectionsRequest> | undefined, b: EnsureCollectionsRequest | PlainMessage<EnsureCollectionsRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.EnsureCollectionsResponse
 */
export declare class EnsureCollectionsResponse extends Message<EnsureCollectionsResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<EnsureCollectionsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.EnsureCollectionsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): EnsureCollectionsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): EnsureCollectionsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): EnsureCollectionsResponse;
    static equals(a: EnsureCollectionsResponse | PlainMessage<EnsureCollectionsResponse> | undefined, b: EnsureCollectionsResponse | PlainMessage<EnsureCollectionsResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.InsertTextRequest
 */
export declare class InsertTextRequest extends Message<InsertTextRequest> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * @generated from field: bytes metadata_json = 4;
     */
    metadataJson: Uint8Array<ArrayBuffer>;
    constructor(data?: PartialMessage<InsertTextRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.InsertTextRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): InsertTextRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): InsertTextRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): InsertTextRequest;
    static equals(a: InsertTextRequest | PlainMessage<InsertTextRequest> | undefined, b: InsertTextRequest | PlainMessage<InsertTextRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.InsertTextResponse
 */
export declare class InsertTextResponse extends Message<InsertTextResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<InsertTextResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.InsertTextResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): InsertTextResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): InsertTextResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): InsertTextResponse;
    static equals(a: InsertTextResponse | PlainMessage<InsertTextResponse> | undefined, b: InsertTextResponse | PlainMessage<InsertTextResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.InsertSessionTurnRequest
 */
export declare class InsertSessionTurnRequest extends Message<InsertSessionTurnRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * @generated from field: bytes metadata_json = 4;
     */
    metadataJson: Uint8Array<ArrayBuffer>;
    constructor(data?: PartialMessage<InsertSessionTurnRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.InsertSessionTurnRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): InsertSessionTurnRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): InsertSessionTurnRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): InsertSessionTurnRequest;
    static equals(a: InsertSessionTurnRequest | PlainMessage<InsertSessionTurnRequest> | undefined, b: InsertSessionTurnRequest | PlainMessage<InsertSessionTurnRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.InsertSessionTurnResponse
 */
export declare class InsertSessionTurnResponse extends Message<InsertSessionTurnResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<InsertSessionTurnResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.InsertSessionTurnResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): InsertSessionTurnResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): InsertSessionTurnResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): InsertSessionTurnResponse;
    static equals(a: InsertSessionTurnResponse | PlainMessage<InsertSessionTurnResponse> | undefined, b: InsertSessionTurnResponse | PlainMessage<InsertSessionTurnResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.IngestMarkdownDocumentRequest
 */
export declare class IngestMarkdownDocumentRequest extends Message<IngestMarkdownDocumentRequest> {
    /**
     * @generated from field: string source_doc = 1;
     */
    sourceDoc: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: string tokenizer_id = 3;
     */
    tokenizerId: string;
    /**
     * @generated from field: bool core_doc = 4;
     */
    coreDoc: boolean;
    /**
     * @generated from field: libravdb.ipc.v1.MarkdownSourceMeta source_meta = 5;
     */
    sourceMeta?: MarkdownSourceMeta;
    /**
     * default INGEST_MODE_REPLACE if absent
     *
     * @generated from field: libravdb.ipc.v1.IngestMode mode = 6;
     */
    mode: IngestMode;
    constructor(data?: PartialMessage<IngestMarkdownDocumentRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.IngestMarkdownDocumentRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): IngestMarkdownDocumentRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): IngestMarkdownDocumentRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): IngestMarkdownDocumentRequest;
    static equals(a: IngestMarkdownDocumentRequest | PlainMessage<IngestMarkdownDocumentRequest> | undefined, b: IngestMarkdownDocumentRequest | PlainMessage<IngestMarkdownDocumentRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.IngestMarkdownDocumentResponse
 */
export declare class IngestMarkdownDocumentResponse extends Message<IngestMarkdownDocumentResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: libravdb.ipc.v1.IngestFeedback feedback = 2;
     */
    feedback?: IngestFeedback;
    constructor(data?: PartialMessage<IngestMarkdownDocumentResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.IngestMarkdownDocumentResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): IngestMarkdownDocumentResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): IngestMarkdownDocumentResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): IngestMarkdownDocumentResponse;
    static equals(a: IngestMarkdownDocumentResponse | PlainMessage<IngestMarkdownDocumentResponse> | undefined, b: IngestMarkdownDocumentResponse | PlainMessage<IngestMarkdownDocumentResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DeleteAuthoredDocumentRequest
 */
export declare class DeleteAuthoredDocumentRequest extends Message<DeleteAuthoredDocumentRequest> {
    /**
     * @generated from field: string source_doc = 1;
     */
    sourceDoc: string;
    constructor(data?: PartialMessage<DeleteAuthoredDocumentRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DeleteAuthoredDocumentRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteAuthoredDocumentRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteAuthoredDocumentRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteAuthoredDocumentRequest;
    static equals(a: DeleteAuthoredDocumentRequest | PlainMessage<DeleteAuthoredDocumentRequest> | undefined, b: DeleteAuthoredDocumentRequest | PlainMessage<DeleteAuthoredDocumentRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DeleteAuthoredDocumentResponse
 */
export declare class DeleteAuthoredDocumentResponse extends Message<DeleteAuthoredDocumentResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<DeleteAuthoredDocumentResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DeleteAuthoredDocumentResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteAuthoredDocumentResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteAuthoredDocumentResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteAuthoredDocumentResponse;
    static equals(a: DeleteAuthoredDocumentResponse | PlainMessage<DeleteAuthoredDocumentResponse> | undefined, b: DeleteAuthoredDocumentResponse | PlainMessage<DeleteAuthoredDocumentResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.UpsertUserCardRequest
 */
export declare class UpsertUserCardRequest extends Message<UpsertUserCardRequest> {
    /**
     * durable user namespace key (e.g. "z3robit@...")
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * JSON object: { identity: [...], values: [...], history: [...], communication: [...], triggers: [...] }
     *
     * @generated from field: string card_json = 2;
     */
    cardJson: string;
    constructor(data?: PartialMessage<UpsertUserCardRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.UpsertUserCardRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpsertUserCardRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpsertUserCardRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpsertUserCardRequest;
    static equals(a: UpsertUserCardRequest | PlainMessage<UpsertUserCardRequest> | undefined, b: UpsertUserCardRequest | PlainMessage<UpsertUserCardRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.UpsertUserCardResponse
 */
export declare class UpsertUserCardResponse extends Message<UpsertUserCardResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * always "__user_card__"
     *
     * @generated from field: string card_id = 2;
     */
    cardId: string;
    /**
     * sha256 hex of previous card (empty on first write)
     *
     * @generated from field: string previous_hash = 3;
     */
    previousHash: string;
    constructor(data?: PartialMessage<UpsertUserCardResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.UpsertUserCardResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpsertUserCardResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpsertUserCardResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpsertUserCardResponse;
    static equals(a: UpsertUserCardResponse | PlainMessage<UpsertUserCardResponse> | undefined, b: UpsertUserCardResponse | PlainMessage<UpsertUserCardResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.GetUserCardRequest
 */
export declare class GetUserCardRequest extends Message<GetUserCardRequest> {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    constructor(data?: PartialMessage<GetUserCardRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.GetUserCardRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetUserCardRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetUserCardRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetUserCardRequest;
    static equals(a: GetUserCardRequest | PlainMessage<GetUserCardRequest> | undefined, b: GetUserCardRequest | PlainMessage<GetUserCardRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.GetUserCardResponse
 */
export declare class GetUserCardResponse extends Message<GetUserCardResponse> {
    /**
     * empty if no card exists
     *
     * @generated from field: string card_json = 1;
     */
    cardJson: string;
    /**
     * Unix milliseconds
     *
     * @generated from field: int64 updated_at = 2;
     */
    updatedAt: bigint;
    /**
     * monotonic counter, starts at 1
     *
     * @generated from field: int32 version = 3;
     */
    version: number;
    constructor(data?: PartialMessage<GetUserCardResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.GetUserCardResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetUserCardResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetUserCardResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetUserCardResponse;
    static equals(a: GetUserCardResponse | PlainMessage<GetUserCardResponse> | undefined, b: GetUserCardResponse | PlainMessage<GetUserCardResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.PromoteDreamEntriesRequest
 */
export declare class PromoteDreamEntriesRequest extends Message<PromoteDreamEntriesRequest> {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string source_doc = 2;
     */
    sourceDoc: string;
    /**
     * @generated from field: string source_root = 3;
     */
    sourceRoot: string;
    /**
     * @generated from field: string source_path = 4;
     */
    sourcePath: string;
    /**
     * @generated from field: string source_kind = 5;
     */
    sourceKind: string;
    /**
     * @generated from field: string file_hash = 6;
     */
    fileHash: string;
    /**
     * @generated from field: int64 source_size = 7;
     */
    sourceSize: bigint;
    /**
     * @generated from field: int64 source_mtime_ms = 8;
     */
    sourceMtimeMs: bigint;
    /**
     * @generated from field: int32 ingest_version = 9;
     */
    ingestVersion: number;
    /**
     * @generated from field: string hash_backend = 10;
     */
    hashBackend: string;
    /**
     * @generated from field: repeated libravdb.ipc.v1.DreamPromotionEntry entries = 11;
     */
    entries: DreamPromotionEntry[];
    /**
     * Inode change time in Unix milliseconds. Mirrors the field added
     * to MarkdownSourceMeta. Zero when unavailable.
     *
     * @generated from field: int64 source_ctime_ms = 12;
     */
    sourceCtimeMs: bigint;
    constructor(data?: PartialMessage<PromoteDreamEntriesRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.PromoteDreamEntriesRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): PromoteDreamEntriesRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): PromoteDreamEntriesRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): PromoteDreamEntriesRequest;
    static equals(a: PromoteDreamEntriesRequest | PlainMessage<PromoteDreamEntriesRequest> | undefined, b: PromoteDreamEntriesRequest | PlainMessage<PromoteDreamEntriesRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DreamPromotionResponse
 */
export declare class DreamPromotionResponse extends Message<DreamPromotionResponse> {
    /**
     * @generated from field: int32 promoted = 1;
     */
    promoted: number;
    /**
     * @generated from field: int32 rejected = 2;
     */
    rejected: number;
    /**
     * @generated from field: libravdb.ipc.v1.IngestFeedback feedback = 3;
     */
    feedback?: IngestFeedback;
    constructor(data?: PartialMessage<DreamPromotionResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DreamPromotionResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DreamPromotionResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DreamPromotionResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DreamPromotionResponse;
    static equals(a: DreamPromotionResponse | PlainMessage<DreamPromotionResponse> | undefined, b: DreamPromotionResponse | PlainMessage<DreamPromotionResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.SearchTextRequest
 */
export declare class SearchTextRequest extends Message<SearchTextRequest> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: int32 k = 3;
     */
    k: number;
    /**
     * @generated from field: repeated string exclude_ids = 4;
     */
    excludeIds: string[];
    /**
     * optional cognitive kind filter
     *
     * @generated from field: string kind = 5;
     */
    kind: string;
    /**
     * optional signal bitmask names
     *
     * @generated from field: repeated string signals = 6;
     */
    signals: string[];
    constructor(data?: PartialMessage<SearchTextRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.SearchTextRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SearchTextRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SearchTextRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SearchTextRequest;
    static equals(a: SearchTextRequest | PlainMessage<SearchTextRequest> | undefined, b: SearchTextRequest | PlainMessage<SearchTextRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.SearchTextCollectionsRequest
 */
export declare class SearchTextCollectionsRequest extends Message<SearchTextCollectionsRequest> {
    /**
     * @generated from field: repeated string collections = 1;
     */
    collections: string[];
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: int32 k = 3;
     */
    k: number;
    /**
     * @generated from field: map<string, libravdb.ipc.v1.StringList> exclude_by_collection = 4;
     */
    excludeByCollection: {
        [key: string]: StringList;
    };
    /**
     * @generated from field: string kind = 5;
     */
    kind: string;
    /**
     * @generated from field: repeated string signals = 6;
     */
    signals: string[];
    constructor(data?: PartialMessage<SearchTextCollectionsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.SearchTextCollectionsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SearchTextCollectionsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SearchTextCollectionsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SearchTextCollectionsRequest;
    static equals(a: SearchTextCollectionsRequest | PlainMessage<SearchTextCollectionsRequest> | undefined, b: SearchTextCollectionsRequest | PlainMessage<SearchTextCollectionsRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.SearchTextResponse
 */
export declare class SearchTextResponse extends Message<SearchTextResponse> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.SearchResult results = 1;
     */
    results: SearchResult[];
    constructor(data?: PartialMessage<SearchTextResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.SearchTextResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SearchTextResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SearchTextResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SearchTextResponse;
    static equals(a: SearchTextResponse | PlainMessage<SearchTextResponse> | undefined, b: SearchTextResponse | PlainMessage<SearchTextResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ListByMetaRequest
 */
export declare class ListByMetaRequest extends Message<ListByMetaRequest> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    /**
     * @generated from field: string key = 2;
     */
    key: string;
    /**
     * @generated from field: string value = 3;
     */
    value: string;
    constructor(data?: PartialMessage<ListByMetaRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ListByMetaRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListByMetaRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListByMetaRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListByMetaRequest;
    static equals(a: ListByMetaRequest | PlainMessage<ListByMetaRequest> | undefined, b: ListByMetaRequest | PlainMessage<ListByMetaRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ListCollectionRequest
 */
export declare class ListCollectionRequest extends Message<ListCollectionRequest> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    constructor(data?: PartialMessage<ListCollectionRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ListCollectionRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListCollectionRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListCollectionRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListCollectionRequest;
    static equals(a: ListCollectionRequest | PlainMessage<ListCollectionRequest> | undefined, b: ListCollectionRequest | PlainMessage<ListCollectionRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ExpandSummaryRequest
 */
export declare class ExpandSummaryRequest extends Message<ExpandSummaryRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string summary_id = 2;
     */
    summaryId: string;
    /**
     * @generated from field: int32 max_depth = 3;
     */
    maxDepth: number;
    /**
     * Graph mode: walk causal edges from this record ID.
     *
     * @generated from field: string record_id = 4;
     */
    recordId: string;
    constructor(data?: PartialMessage<ExpandSummaryRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ExpandSummaryRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExpandSummaryRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExpandSummaryRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExpandSummaryRequest;
    static equals(a: ExpandSummaryRequest | PlainMessage<ExpandSummaryRequest> | undefined, b: ExpandSummaryRequest | PlainMessage<ExpandSummaryRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.QueryRawSessionRequest
 */
export declare class QueryRawSessionRequest extends Message<QueryRawSessionRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: int32 k = 3;
     */
    k: number;
    /**
     * @generated from field: repeated string exclude_ids = 4;
     */
    excludeIds: string[];
    constructor(data?: PartialMessage<QueryRawSessionRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.QueryRawSessionRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): QueryRawSessionRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): QueryRawSessionRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): QueryRawSessionRequest;
    static equals(a: QueryRawSessionRequest | PlainMessage<QueryRawSessionRequest> | undefined, b: QueryRawSessionRequest | PlainMessage<QueryRawSessionRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ListLifecycleJournalRequest
 */
export declare class ListLifecycleJournalRequest extends Message<ListLifecycleJournalRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    constructor(data?: PartialMessage<ListLifecycleJournalRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ListLifecycleJournalRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListLifecycleJournalRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListLifecycleJournalRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListLifecycleJournalRequest;
    static equals(a: ListLifecycleJournalRequest | PlainMessage<ListLifecycleJournalRequest> | undefined, b: ListLifecycleJournalRequest | PlainMessage<ListLifecycleJournalRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.BumpAccessCountsRequest
 */
export declare class BumpAccessCountsRequest extends Message<BumpAccessCountsRequest> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.AccessCountUpdate updates = 1;
     */
    updates: AccessCountUpdate[];
    constructor(data?: PartialMessage<BumpAccessCountsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.BumpAccessCountsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): BumpAccessCountsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): BumpAccessCountsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): BumpAccessCountsRequest;
    static equals(a: BumpAccessCountsRequest | PlainMessage<BumpAccessCountsRequest> | undefined, b: BumpAccessCountsRequest | PlainMessage<BumpAccessCountsRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.BumpAccessCountsResponse
 */
export declare class BumpAccessCountsResponse extends Message<BumpAccessCountsResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<BumpAccessCountsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.BumpAccessCountsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): BumpAccessCountsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): BumpAccessCountsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): BumpAccessCountsResponse;
    static equals(a: BumpAccessCountsResponse | PlainMessage<BumpAccessCountsResponse> | undefined, b: BumpAccessCountsResponse | PlainMessage<BumpAccessCountsResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DeleteRequest
 */
export declare class DeleteRequest extends Message<DeleteRequest> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    constructor(data?: PartialMessage<DeleteRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DeleteRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteRequest;
    static equals(a: DeleteRequest | PlainMessage<DeleteRequest> | undefined, b: DeleteRequest | PlainMessage<DeleteRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DeleteResponse
 */
export declare class DeleteResponse extends Message<DeleteResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<DeleteResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DeleteResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteResponse;
    static equals(a: DeleteResponse | PlainMessage<DeleteResponse> | undefined, b: DeleteResponse | PlainMessage<DeleteResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DeleteBatchRequest
 */
export declare class DeleteBatchRequest extends Message<DeleteBatchRequest> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    /**
     * @generated from field: repeated string ids = 2;
     */
    ids: string[];
    constructor(data?: PartialMessage<DeleteBatchRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DeleteBatchRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteBatchRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteBatchRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteBatchRequest;
    static equals(a: DeleteBatchRequest | PlainMessage<DeleteBatchRequest> | undefined, b: DeleteBatchRequest | PlainMessage<DeleteBatchRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DeleteBatchResponse
 */
export declare class DeleteBatchResponse extends Message<DeleteBatchResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<DeleteBatchResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DeleteBatchResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteBatchResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteBatchResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteBatchResponse;
    static equals(a: DeleteBatchResponse | PlainMessage<DeleteBatchResponse> | undefined, b: DeleteBatchResponse | PlainMessage<DeleteBatchResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.CompactSessionRequest
 */
export declare class CompactSessionRequest extends Message<CompactSessionRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: bool force = 2;
     */
    force: boolean;
    /**
     * @generated from field: int32 target_size = 3;
     */
    targetSize: number;
    /**
     * @generated from field: int32 continuity_min_turns = 4;
     */
    continuityMinTurns: number;
    /**
     * @generated from field: int32 continuity_tail_budget_tokens = 5;
     */
    continuityTailBudgetTokens: number;
    /**
     * @generated from field: int32 continuity_prior_context_tokens = 6;
     */
    continuityPriorContextTokens: number;
    /**
     * Observed token count at compact-request time.
     * Lets the daemon gauge prompt pressure and scale compaction aggressiveness.
     *
     * @generated from field: int32 current_token_count = 7;
     */
    currentTokenCount: number;
    /**
     * Model's context window size in tokens. Enables daemon-side 80% threshold
     * calculation when client doesn't send force=true.
     *
     * @generated from field: int32 context_window_size = 8;
     */
    contextWindowSize: number;
    constructor(data?: PartialMessage<CompactSessionRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.CompactSessionRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CompactSessionRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CompactSessionRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CompactSessionRequest;
    static equals(a: CompactSessionRequest | PlainMessage<CompactSessionRequest> | undefined, b: CompactSessionRequest | PlainMessage<CompactSessionRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.GatingScalarRequest
 */
export declare class GatingScalarRequest extends Message<GatingScalarRequest> {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    constructor(data?: PartialMessage<GatingScalarRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.GatingScalarRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GatingScalarRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GatingScalarRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GatingScalarRequest;
    static equals(a: GatingScalarRequest | PlainMessage<GatingScalarRequest> | undefined, b: GatingScalarRequest | PlainMessage<GatingScalarRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.FlushNamespaceRequest
 */
export declare class FlushNamespaceRequest extends Message<FlushNamespaceRequest> {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string namespace = 2;
     */
    namespace: string;
    constructor(data?: PartialMessage<FlushNamespaceRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.FlushNamespaceRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): FlushNamespaceRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): FlushNamespaceRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): FlushNamespaceRequest;
    static equals(a: FlushNamespaceRequest | PlainMessage<FlushNamespaceRequest> | undefined, b: FlushNamespaceRequest | PlainMessage<FlushNamespaceRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.SessionLifecycleHintRequest
 */
export declare class SessionLifecycleHintRequest extends Message<SessionLifecycleHintRequest> {
    /**
     * @generated from field: string hook = 1;
     */
    hook: string;
    /**
     * @generated from field: string reason = 2;
     */
    reason: string;
    /**
     * @generated from field: string session_file = 3;
     */
    sessionFile: string;
    /**
     * @generated from field: string session_id = 4;
     */
    sessionId: string;
    /**
     * @generated from field: string session_key = 5;
     */
    sessionKey: string;
    /**
     * @generated from field: string agent_id = 6;
     */
    agentId: string;
    /**
     * @generated from field: string workspace_dir = 7;
     */
    workspaceDir: string;
    /**
     * @generated from field: int32 message_count = 8;
     */
    messageCount: number;
    /**
     * @generated from field: int32 duration_ms = 9;
     */
    durationMs: number;
    /**
     * @generated from field: bool transcript_archived = 10;
     */
    transcriptArchived: boolean;
    /**
     * @generated from field: string next_session_id = 11;
     */
    nextSessionId: string;
    /**
     * @generated from field: string next_session_key = 12;
     */
    nextSessionKey: string;
    constructor(data?: PartialMessage<SessionLifecycleHintRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.SessionLifecycleHintRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SessionLifecycleHintRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SessionLifecycleHintRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SessionLifecycleHintRequest;
    static equals(a: SessionLifecycleHintRequest | PlainMessage<SessionLifecycleHintRequest> | undefined, b: SessionLifecycleHintRequest | PlainMessage<SessionLifecycleHintRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.SessionLifecycleHintResponse
 */
export declare class SessionLifecycleHintResponse extends Message<SessionLifecycleHintResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: string hook = 2;
     */
    hook: string;
    /**
     * @generated from field: string session_id = 3;
     */
    sessionId: string;
    /**
     * @generated from field: string reason = 4;
     */
    reason: string;
    constructor(data?: PartialMessage<SessionLifecycleHintResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.SessionLifecycleHintResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SessionLifecycleHintResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SessionLifecycleHintResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SessionLifecycleHintResponse;
    static equals(a: SessionLifecycleHintResponse | PlainMessage<SessionLifecycleHintResponse> | undefined, b: SessionLifecycleHintResponse | PlainMessage<SessionLifecycleHintResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryStatusResponse
 */
export declare class MemoryStatusResponse extends Message<MemoryStatusResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: string message = 2;
     */
    message: string;
    /**
     * @generated from field: int32 turn_count = 3;
     */
    turnCount: number;
    /**
     * @generated from field: int32 memory_count = 4;
     */
    memoryCount: number;
    /**
     * @generated from field: int32 lifecycle_hint_count = 5;
     */
    lifecycleHintCount: number;
    /**
     * @generated from field: double gating_threshold = 6;
     */
    gatingThreshold: number;
    /**
     * @generated from field: bool abstractive_ready = 7;
     */
    abstractiveReady: boolean;
    /**
     * @generated from field: string embedding_profile = 8;
     */
    embeddingProfile: string;
    /**
     * @generated from field: string embedding_backend = 9;
     */
    embeddingBackend: string;
    constructor(data?: PartialMessage<MemoryStatusResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryStatusResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryStatusResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryStatusResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryStatusResponse;
    static equals(a: MemoryStatusResponse | PlainMessage<MemoryStatusResponse> | undefined, b: MemoryStatusResponse | PlainMessage<MemoryStatusResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ExportMemoryRequest
 */
export declare class ExportMemoryRequest extends Message<ExportMemoryRequest> {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string namespace = 2;
     */
    namespace: string;
    constructor(data?: PartialMessage<ExportMemoryRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ExportMemoryRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExportMemoryRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExportMemoryRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExportMemoryRequest;
    static equals(a: ExportMemoryRequest | PlainMessage<ExportMemoryRequest> | undefined, b: ExportMemoryRequest | PlainMessage<ExportMemoryRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ExportMemoryResponse
 */
export declare class ExportMemoryResponse extends Message<ExportMemoryResponse> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.ExportMemoryRecord records = 1;
     */
    records: ExportMemoryRecord[];
    constructor(data?: PartialMessage<ExportMemoryResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ExportMemoryResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExportMemoryResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExportMemoryResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExportMemoryResponse;
    static equals(a: ExportMemoryResponse | PlainMessage<ExportMemoryResponse> | undefined, b: ExportMemoryResponse | PlainMessage<ExportMemoryResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.FlushNamespaceResponse
 */
export declare class FlushNamespaceResponse extends Message<FlushNamespaceResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<FlushNamespaceResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.FlushNamespaceResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): FlushNamespaceResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): FlushNamespaceResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): FlushNamespaceResponse;
    static equals(a: FlushNamespaceResponse | PlainMessage<FlushNamespaceResponse> | undefined, b: FlushNamespaceResponse | PlainMessage<FlushNamespaceResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.FlushResponse
 */
export declare class FlushResponse extends Message<FlushResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<FlushResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.FlushResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): FlushResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): FlushResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): FlushResponse;
    static equals(a: FlushResponse | PlainMessage<FlushResponse> | undefined, b: FlushResponse | PlainMessage<FlushResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.BootstrapSessionKernelRequest
 */
export declare class BootstrapSessionKernelRequest extends Message<BootstrapSessionKernelRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string session_key = 2;
     */
    sessionKey: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    constructor(data?: PartialMessage<BootstrapSessionKernelRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.BootstrapSessionKernelRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): BootstrapSessionKernelRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): BootstrapSessionKernelRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): BootstrapSessionKernelRequest;
    static equals(a: BootstrapSessionKernelRequest | PlainMessage<BootstrapSessionKernelRequest> | undefined, b: BootstrapSessionKernelRequest | PlainMessage<BootstrapSessionKernelRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.BootstrapSessionKernelResponse
 */
export declare class BootstrapSessionKernelResponse extends Message<BootstrapSessionKernelResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<BootstrapSessionKernelResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.BootstrapSessionKernelResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): BootstrapSessionKernelResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): BootstrapSessionKernelResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): BootstrapSessionKernelResponse;
    static equals(a: BootstrapSessionKernelResponse | PlainMessage<BootstrapSessionKernelResponse> | undefined, b: BootstrapSessionKernelResponse | PlainMessage<BootstrapSessionKernelResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.IngestMessageKernelRequest
 */
export declare class IngestMessageKernelRequest extends Message<IngestMessageKernelRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string session_key = 2;
     */
    sessionKey: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * @generated from field: libravdb.ipc.v1.KernelMessage message = 4;
     */
    message?: KernelMessage;
    /**
     * @generated from field: bool is_heartbeat = 5;
     */
    isHeartbeat: boolean;
    constructor(data?: PartialMessage<IngestMessageKernelRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.IngestMessageKernelRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): IngestMessageKernelRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): IngestMessageKernelRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): IngestMessageKernelRequest;
    static equals(a: IngestMessageKernelRequest | PlainMessage<IngestMessageKernelRequest> | undefined, b: IngestMessageKernelRequest | PlainMessage<IngestMessageKernelRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.IngestMessageKernelResponse
 */
export declare class IngestMessageKernelResponse extends Message<IngestMessageKernelResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: int32 ingested = 2;
     */
    ingested: number;
    constructor(data?: PartialMessage<IngestMessageKernelResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.IngestMessageKernelResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): IngestMessageKernelResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): IngestMessageKernelResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): IngestMessageKernelResponse;
    static equals(a: IngestMessageKernelResponse | PlainMessage<IngestMessageKernelResponse> | undefined, b: IngestMessageKernelResponse | PlainMessage<IngestMessageKernelResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.BeforeTurnKernelRequest
 */
export declare class BeforeTurnKernelRequest extends Message<BeforeTurnKernelRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string session_key = 2;
     */
    sessionKey: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * recent context window
     *
     * @generated from field: repeated libravdb.ipc.v1.KernelMessage messages = 4;
     */
    messages: KernelMessage[];
    /**
     * @generated from field: int32 pre_prompt_message_count = 5;
     */
    prePromptMessageCount: number;
    /**
     * @generated from field: bool is_heartbeat = 6;
     */
    isHeartbeat: boolean;
    /**
     * @generated from field: libravdb.ipc.v1.SessionSyncCursor cursor = 7;
     */
    cursor?: SessionSyncCursor;
    /**
     * optional: extracted query terms
     *
     * @generated from field: string query_hint = 8;
     */
    queryHint: string;
    /**
     * Only identity and version fields are needed. Text and score are ignored.
     *
     * @generated from field: repeated libravdb.ipc.v1.PredictedContext pending_predictions = 9;
     */
    pendingPredictions: PredictedContext[];
    constructor(data?: PartialMessage<BeforeTurnKernelRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.BeforeTurnKernelRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): BeforeTurnKernelRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): BeforeTurnKernelRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): BeforeTurnKernelRequest;
    static equals(a: BeforeTurnKernelRequest | PlainMessage<BeforeTurnKernelRequest> | undefined, b: BeforeTurnKernelRequest | PlainMessage<BeforeTurnKernelRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.BeforeTurnKernelResponse
 */
export declare class BeforeTurnKernelResponse extends Message<BeforeTurnKernelResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * retrieved memories
     *
     * @generated from field: repeated libravdb.ipc.v1.PredictedContext predictions = 2;
     */
    predictions: PredictedContext[];
    /**
     * @generated from field: libravdb.ipc.v1.SessionSyncCursor cursor = 3;
     */
    cursor?: SessionSyncCursor;
    /**
     * @generated from field: bool cross_session_recall_triggered = 4;
     */
    crossSessionRecallTriggered: boolean;
    /**
     * Zero-based positions in this request's pending_predictions.
     *
     * @generated from field: repeated uint32 validated_prediction_indices = 5;
     */
    validatedPredictionIndices: number[];
    constructor(data?: PartialMessage<BeforeTurnKernelResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.BeforeTurnKernelResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): BeforeTurnKernelResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): BeforeTurnKernelResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): BeforeTurnKernelResponse;
    static equals(a: BeforeTurnKernelResponse | PlainMessage<BeforeTurnKernelResponse> | undefined, b: BeforeTurnKernelResponse | PlainMessage<BeforeTurnKernelResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.AfterTurnKernelRequest
 */
export declare class AfterTurnKernelRequest extends Message<AfterTurnKernelRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string session_key = 2;
     */
    sessionKey: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * @generated from field: repeated libravdb.ipc.v1.KernelMessage messages = 4;
     */
    messages: KernelMessage[];
    /**
     * @generated from field: int32 pre_prompt_message_count = 5;
     */
    prePromptMessageCount: number;
    /**
     * @generated from field: bool is_heartbeat = 6;
     */
    isHeartbeat: boolean;
    /**
     * @generated from field: libravdb.ipc.v1.SessionSyncCursor cursor = 7;
     */
    cursor?: SessionSyncCursor;
    /**
     * Omitted uses daemon defaults. Zero disables automatic compaction.
     *
     * @generated from field: optional int32 compact_session_token_budget = 8;
     */
    compactSessionTokenBudget?: number;
    constructor(data?: PartialMessage<AfterTurnKernelRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.AfterTurnKernelRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AfterTurnKernelRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AfterTurnKernelRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AfterTurnKernelRequest;
    static equals(a: AfterTurnKernelRequest | PlainMessage<AfterTurnKernelRequest> | undefined, b: AfterTurnKernelRequest | PlainMessage<AfterTurnKernelRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.AfterTurnKernelResponse
 */
export declare class AfterTurnKernelResponse extends Message<AfterTurnKernelResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: repeated libravdb.ipc.v1.PredictedContext predictions = 2;
     */
    predictions: PredictedContext[];
    /**
     * @generated from field: libravdb.ipc.v1.SessionSyncCursor cursor = 3;
     */
    cursor?: SessionSyncCursor;
    /**
     * Chain immediately before a cursorless seed appended to existing history.
     *
     * @generated from field: string seed_parent_hash = 4;
     */
    seedParentHash: string;
    constructor(data?: PartialMessage<AfterTurnKernelResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.AfterTurnKernelResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AfterTurnKernelResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AfterTurnKernelResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AfterTurnKernelResponse;
    static equals(a: AfterTurnKernelResponse | PlainMessage<AfterTurnKernelResponse> | undefined, b: AfterTurnKernelResponse | PlainMessage<AfterTurnKernelResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.AssembleContextInternalRequest
 */
export declare class AssembleContextInternalRequest extends Message<AssembleContextInternalRequest> {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string session_key = 2;
     */
    sessionKey: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * @generated from field: repeated libravdb.ipc.v1.KernelMessage messages = 4;
     */
    messages: KernelMessage[];
    /**
     * @generated from field: int32 token_budget = 5;
     */
    tokenBudget: number;
    /**
     * @generated from field: string prompt = 6;
     */
    prompt: string;
    /**
     * @generated from field: bool emit_debug = 7;
     */
    emitDebug: boolean;
    /**
     * @generated from field: libravdb.ipc.v1.AssembleConfigOverrides config = 8;
     */
    config?: AssembleConfigOverrides;
    constructor(data?: PartialMessage<AssembleContextInternalRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.AssembleContextInternalRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AssembleContextInternalRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AssembleContextInternalRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AssembleContextInternalRequest;
    static equals(a: AssembleContextInternalRequest | PlainMessage<AssembleContextInternalRequest> | undefined, b: AssembleContextInternalRequest | PlainMessage<AssembleContextInternalRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.RankCandidatesRequest
 */
export declare class RankCandidatesRequest extends Message<RankCandidatesRequest> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.RankCandidate candidates = 1;
     */
    candidates: RankCandidate[];
    /**
     * @generated from field: string query_text = 2;
     */
    queryText: string;
    /**
     * @generated from field: string session_id = 3;
     */
    sessionId: string;
    /**
     * @generated from field: string user_id = 4;
     */
    userId: string;
    /**
     * @generated from field: int32 k1 = 5;
     */
    k1: number;
    /**
     * @generated from field: int32 k2 = 6;
     */
    k2: number;
    constructor(data?: PartialMessage<RankCandidatesRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.RankCandidatesRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RankCandidatesRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RankCandidatesRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RankCandidatesRequest;
    static equals(a: RankCandidatesRequest | PlainMessage<RankCandidatesRequest> | undefined, b: RankCandidatesRequest | PlainMessage<RankCandidatesRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.RankCandidatesResponse
 */
export declare class RankCandidatesResponse extends Message<RankCandidatesResponse> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.RankCandidate ranked = 1;
     */
    ranked: RankCandidate[];
    constructor(data?: PartialMessage<RankCandidatesResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.RankCandidatesResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RankCandidatesResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RankCandidatesResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RankCandidatesResponse;
    static equals(a: RankCandidatesResponse | PlainMessage<RankCandidatesResponse> | undefined, b: RankCandidatesResponse | PlainMessage<RankCandidatesResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.RebuildIndexRequest
 */
export declare class RebuildIndexRequest extends Message<RebuildIndexRequest> {
    /**
     * @generated from field: string namespace = 1;
     */
    namespace: string;
    /**
     * @generated from field: repeated string collections = 2;
     */
    collections: string[];
    constructor(data?: PartialMessage<RebuildIndexRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.RebuildIndexRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RebuildIndexRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RebuildIndexRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RebuildIndexRequest;
    static equals(a: RebuildIndexRequest | PlainMessage<RebuildIndexRequest> | undefined, b: RebuildIndexRequest | PlainMessage<RebuildIndexRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.RebuildIndexResponse
 */
export declare class RebuildIndexResponse extends Message<RebuildIndexResponse> {
    /**
     * @generated from field: int32 collections_processed = 1;
     */
    collectionsProcessed: number;
    /**
     * @generated from field: int32 records_reindexed = 2;
     */
    recordsReindexed: number;
    /**
     * @generated from field: int32 collections_recreated = 3;
     */
    collectionsRecreated: number;
    /**
     * @generated from field: repeated string errors = 4;
     */
    errors: string[];
    constructor(data?: PartialMessage<RebuildIndexResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.RebuildIndexResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RebuildIndexResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RebuildIndexResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RebuildIndexResponse;
    static equals(a: RebuildIndexResponse | PlainMessage<RebuildIndexResponse> | undefined, b: RebuildIndexResponse | PlainMessage<RebuildIndexResponse> | undefined): boolean;
}
/**
 * Cognitive tier metrics from the ranking pipeline.
 *
 * @generated from message libravdb.ipc.v1.CognitiveMetricsRequest
 */
export declare class CognitiveMetricsRequest extends Message<CognitiveMetricsRequest> {
    constructor(data?: PartialMessage<CognitiveMetricsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.CognitiveMetricsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CognitiveMetricsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CognitiveMetricsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CognitiveMetricsRequest;
    static equals(a: CognitiveMetricsRequest | PlainMessage<CognitiveMetricsRequest> | undefined, b: CognitiveMetricsRequest | PlainMessage<CognitiveMetricsRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.TenantStatus
 */
export declare class TenantStatus extends Message<TenantStatus> {
    /**
     * @generated from field: string tenant_key = 1;
     */
    tenantKey: string;
    /**
     * "active", "idle"
     *
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: int64 size_bytes = 3;
     */
    sizeBytes: bigint;
    /**
     * @generated from field: int64 last_active_ms = 4;
     */
    lastActiveMs: bigint;
    /**
     * @generated from field: int32 open_sessions = 5;
     */
    openSessions: number;
    /**
     * @generated from field: bool unregistered = 6;
     */
    unregistered: boolean;
    constructor(data?: PartialMessage<TenantStatus>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.TenantStatus";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): TenantStatus;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): TenantStatus;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): TenantStatus;
    static equals(a: TenantStatus | PlainMessage<TenantStatus> | undefined, b: TenantStatus | PlainMessage<TenantStatus> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DaemonStatusRequest
 */
export declare class DaemonStatusRequest extends Message<DaemonStatusRequest> {
    constructor(data?: PartialMessage<DaemonStatusRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DaemonStatusRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DaemonStatusRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DaemonStatusRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DaemonStatusRequest;
    static equals(a: DaemonStatusRequest | PlainMessage<DaemonStatusRequest> | undefined, b: DaemonStatusRequest | PlainMessage<DaemonStatusRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.DaemonStatusResponse
 */
export declare class DaemonStatusResponse extends Message<DaemonStatusResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: string version = 2;
     */
    version: string;
    /**
     * @generated from field: string uptime = 3;
     */
    uptime: string;
    /**
     * @generated from field: string backend = 4;
     */
    backend: string;
    /**
     * @generated from field: int64 global_db_size = 5;
     */
    globalDbSize: bigint;
    /**
     * @generated from field: bool global_db_healthy = 6;
     */
    globalDbHealthy: boolean;
    /**
     * @generated from field: repeated libravdb.ipc.v1.TenantStatus tenants = 7;
     */
    tenants: TenantStatus[];
    /**
     * @generated from field: int64 cache_size = 8;
     */
    cacheSize: bigint;
    /**
     * @generated from field: int64 cache_max_size = 9;
     */
    cacheMaxSize: bigint;
    /**
     * @generated from field: int32 cache_entries = 10;
     */
    cacheEntries: number;
    /**
     * @generated from field: double cache_hit_rate = 11;
     */
    cacheHitRate: number;
    /**
     * @generated from field: int64 cache_savings = 12;
     */
    cacheSavings: bigint;
    /**
     * @generated from field: string tenant_mode = 13;
     */
    tenantMode: string;
    /**
     * @generated from field: int32 max_open_tenants = 14;
     */
    maxOpenTenants: number;
    /**
     * @generated from field: int32 current_open_tenants = 15;
     */
    currentOpenTenants: number;
    /**
     * seconds from daemon start to embedder ready
     *
     * @generated from field: double embed_init_secs = 16;
     */
    embedInitSecs: number;
    /**
     * runtime.NumGoroutine() from daemon
     *
     * @generated from field: int32 num_goroutines = 17;
     */
    numGoroutines: number;
    /**
     * GOGC env value ("100", "off", etc.)
     *
     * @generated from field: string go_gc = 18;
     */
    goGc: string;
    /**
     * GOMEMLIMIT env value ("8GiB", "", etc.)
     *
     * @generated from field: string go_memlimit = 19;
     */
    goMemlimit: string;
    /**
     * /gc/heap/live:bytes from the daemon runtime
     *
     * @generated from field: uint64 go_heap_live_bytes = 20;
     */
    goHeapLiveBytes: bigint;
    /**
     * monotonic /gc/heap/allocs:bytes from the daemon runtime
     *
     * @generated from field: uint64 go_cumulative_alloc_bytes = 21;
     */
    goCumulativeAllocBytes: bigint;
    /**
     * monotonic /gc/heap/allocs:objects from the daemon runtime
     *
     * @generated from field: uint64 go_cumulative_alloc_objects = 22;
     */
    goCumulativeAllocObjects: bigint;
    constructor(data?: PartialMessage<DaemonStatusResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.DaemonStatusResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DaemonStatusResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DaemonStatusResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DaemonStatusResponse;
    static equals(a: DaemonStatusResponse | PlainMessage<DaemonStatusResponse> | undefined, b: DaemonStatusResponse | PlainMessage<DaemonStatusResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.EvictTenantRequest
 */
export declare class EvictTenantRequest extends Message<EvictTenantRequest> {
    /**
     * @generated from field: string tenant_key = 1;
     */
    tenantKey: string;
    constructor(data?: PartialMessage<EvictTenantRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.EvictTenantRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): EvictTenantRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): EvictTenantRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): EvictTenantRequest;
    static equals(a: EvictTenantRequest | PlainMessage<EvictTenantRequest> | undefined, b: EvictTenantRequest | PlainMessage<EvictTenantRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.EvictTenantResponse
 */
export declare class EvictTenantResponse extends Message<EvictTenantResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: string message = 2;
     */
    message: string;
    constructor(data?: PartialMessage<EvictTenantResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.EvictTenantResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): EvictTenantResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): EvictTenantResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): EvictTenantResponse;
    static equals(a: EvictTenantResponse | PlainMessage<EvictTenantResponse> | undefined, b: EvictTenantResponse | PlainMessage<EvictTenantResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.CognitiveMetricsResponse
 */
export declare class CognitiveMetricsResponse extends Message<CognitiveMetricsResponse> {
    /**
     * @generated from field: int64 total_nodes = 1;
     */
    totalNodes: bigint;
    /**
     * @generated from field: int64 fallbacks = 2;
     */
    fallbacks: bigint;
    /**
     * @generated from field: int64 identity = 3;
     */
    identity: bigint;
    /**
     * @generated from field: int64 constraint = 4;
     */
    constraint: bigint;
    /**
     * @generated from field: int64 decision = 5;
     */
    decision: bigint;
    /**
     * @generated from field: int64 fact = 6;
     */
    fact: bigint;
    /**
     * @generated from field: int64 preference = 7;
     */
    preference: bigint;
    /**
     * @generated from field: int64 episode = 8;
     */
    episode: bigint;
    /**
     * @generated from field: int64 tier_hard = 9;
     */
    tierHard: bigint;
    /**
     * @generated from field: int64 tier_soft = 10;
     */
    tierSoft: bigint;
    /**
     * @generated from field: int64 tier_variant = 11;
     */
    tierVariant: bigint;
    /**
     * @generated from field: int64 heading_identity = 12;
     */
    headingIdentity: bigint;
    /**
     * @generated from field: int64 heading_constraint = 13;
     */
    headingConstraint: bigint;
    /**
     * @generated from field: int64 heading_workflow = 14;
     */
    headingWorkflow: bigint;
    /**
     * @generated from field: int64 heading_background = 15;
     */
    headingBackground: bigint;
    /**
     * @generated from field: int64 heading_preferences = 16;
     */
    headingPreferences: bigint;
    /**
     * @generated from field: repeated int64 support_buckets = 17;
     */
    supportBuckets: bigint[];
    /**
     * @generated from field: bool circuit_open = 18;
     */
    circuitOpen: boolean;
    /**
     * @generated from field: string circuit_reason = 19;
     */
    circuitReason: string;
    /**
     * @generated from field: bool use_cognitive_routing = 20;
     */
    useCognitiveRouting: boolean;
    constructor(data?: PartialMessage<CognitiveMetricsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.CognitiveMetricsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CognitiveMetricsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CognitiveMetricsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CognitiveMetricsResponse;
    static equals(a: CognitiveMetricsResponse | PlainMessage<CognitiveMetricsResponse> | undefined, b: CognitiveMetricsResponse | PlainMessage<CognitiveMetricsResponse> | undefined): boolean;
}
/**
 * ReindexChange describes a single node-level change in a reindex operation.
 *
 * @generated from message libravdb.ipc.v1.ReindexChange
 */
export declare class ReindexChange extends Message<ReindexChange> {
    /**
     * @generated from field: int32 ordinal = 1;
     */
    ordinal: number;
    /**
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: string text_preview = 3;
     */
    textPreview: string;
    /**
     * @generated from field: int32 legacy_tier = 4;
     */
    legacyTier: number;
    /**
     * @generated from field: int32 cognitive_tier = 5;
     */
    cognitiveTier: number;
    /**
     * @generated from field: string memory_kind = 6;
     */
    memoryKind: string;
    /**
     * @generated from field: double memory_support = 7;
     */
    memorySupport: number;
    /**
     * @generated from field: string memory_role = 8;
     */
    memoryRole: string;
    /**
     * @generated from field: bool tier_changed = 9;
     */
    tierChanged: boolean;
    constructor(data?: PartialMessage<ReindexChange>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ReindexChange";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReindexChange;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReindexChange;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReindexChange;
    static equals(a: ReindexChange | PlainMessage<ReindexChange> | undefined, b: ReindexChange | PlainMessage<ReindexChange> | undefined): boolean;
}
/**
 * Result payload for a dry-run reindex — describes what would change without applying it.
 *
 * @generated from message libravdb.ipc.v1.ReindexDryRunResult
 */
export declare class ReindexDryRunResult extends Message<ReindexDryRunResult> {
    /**
     * @generated from field: int32 total_nodes = 1;
     */
    totalNodes: number;
    /**
     * @generated from field: bool promote_tier = 2;
     */
    promoteTier: boolean;
    /**
     * @generated from field: repeated libravdb.ipc.v1.ReindexChange changes = 3;
     */
    changes: ReindexChange[];
    constructor(data?: PartialMessage<ReindexDryRunResult>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ReindexDryRunResult";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReindexDryRunResult;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReindexDryRunResult;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReindexDryRunResult;
    static equals(a: ReindexDryRunResult | PlainMessage<ReindexDryRunResult> | undefined, b: ReindexDryRunResult | PlainMessage<ReindexDryRunResult> | undefined): boolean;
}
/**
 * Result payload for a live reindex — describes what was applied.
 *
 * @generated from message libravdb.ipc.v1.ReindexLiveResult
 */
export declare class ReindexLiveResult extends Message<ReindexLiveResult> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: bool promote_cognitive_tier = 2;
     */
    promoteCognitiveTier: boolean;
    /**
     * @generated from field: int32 nodes_accepted = 3;
     */
    nodesAccepted: number;
    /**
     * @generated from field: int32 nodes_rejected = 4;
     */
    nodesRejected: number;
    /**
     * @generated from field: int32 tokens_ingested = 5;
     */
    tokensIngested: number;
    constructor(data?: PartialMessage<ReindexLiveResult>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ReindexLiveResult";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReindexLiveResult;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReindexLiveResult;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReindexLiveResult;
    static equals(a: ReindexLiveResult | PlainMessage<ReindexLiveResult> | undefined, b: ReindexLiveResult | PlainMessage<ReindexLiveResult> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ReindexAuthoredDocumentRequest
 */
export declare class ReindexAuthoredDocumentRequest extends Message<ReindexAuthoredDocumentRequest> {
    /**
     * @generated from field: string source_doc = 1;
     */
    sourceDoc: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: string tokenizer_id = 3;
     */
    tokenizerId: string;
    /**
     * @generated from field: bool core_doc = 4;
     */
    coreDoc: boolean;
    /**
     * @generated from field: libravdb.ipc.v1.MarkdownSourceMeta source_meta = 5;
     */
    sourceMeta?: MarkdownSourceMeta;
    /**
     * @generated from field: bool promote_cognitive_tier = 6;
     */
    promoteCognitiveTier: boolean;
    /**
     * @generated from field: bool dry_run = 7;
     */
    dryRun: boolean;
    constructor(data?: PartialMessage<ReindexAuthoredDocumentRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ReindexAuthoredDocumentRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReindexAuthoredDocumentRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReindexAuthoredDocumentRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReindexAuthoredDocumentRequest;
    static equals(a: ReindexAuthoredDocumentRequest | PlainMessage<ReindexAuthoredDocumentRequest> | undefined, b: ReindexAuthoredDocumentRequest | PlainMessage<ReindexAuthoredDocumentRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ReindexAuthoredDocumentResponse
 */
export declare class ReindexAuthoredDocumentResponse extends Message<ReindexAuthoredDocumentResponse> {
    /**
     * @generated from field: string source_doc = 1;
     */
    sourceDoc: string;
    /**
     * @generated from oneof libravdb.ipc.v1.ReindexAuthoredDocumentResponse.result
     */
    result: {
        /**
         * @generated from field: libravdb.ipc.v1.ReindexDryRunResult dry_run = 2;
         */
        value: ReindexDryRunResult;
        case: "dryRun";
    } | {
        /**
         * @generated from field: libravdb.ipc.v1.ReindexLiveResult live = 3;
         */
        value: ReindexLiveResult;
        case: "live";
    } | {
        case: undefined;
        value?: undefined;
    };
    constructor(data?: PartialMessage<ReindexAuthoredDocumentResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ReindexAuthoredDocumentResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReindexAuthoredDocumentResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReindexAuthoredDocumentResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReindexAuthoredDocumentResponse;
    static equals(a: ReindexAuthoredDocumentResponse | PlainMessage<ReindexAuthoredDocumentResponse> | undefined, b: ReindexAuthoredDocumentResponse | PlainMessage<ReindexAuthoredDocumentResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MarkMemorySupersededRequest
 */
export declare class MarkMemorySupersededRequest extends Message<MarkMemorySupersededRequest> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    /**
     * @generated from field: string old_id = 2;
     */
    oldId: string;
    /**
     * @generated from field: string new_id = 3;
     */
    newId: string;
    /**
     * @generated from field: int64 valid_until = 4;
     */
    validUntil: bigint;
    constructor(data?: PartialMessage<MarkMemorySupersededRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MarkMemorySupersededRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MarkMemorySupersededRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MarkMemorySupersededRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MarkMemorySupersededRequest;
    static equals(a: MarkMemorySupersededRequest | PlainMessage<MarkMemorySupersededRequest> | undefined, b: MarkMemorySupersededRequest | PlainMessage<MarkMemorySupersededRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MarkMemorySupersededResponse
 */
export declare class MarkMemorySupersededResponse extends Message<MarkMemorySupersededResponse> {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    constructor(data?: PartialMessage<MarkMemorySupersededResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MarkMemorySupersededResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MarkMemorySupersededResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MarkMemorySupersededResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MarkMemorySupersededResponse;
    static equals(a: MarkMemorySupersededResponse | PlainMessage<MarkMemorySupersededResponse> | undefined, b: MarkMemorySupersededResponse | PlainMessage<MarkMemorySupersededResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.HealthRequest
 */
export declare class HealthRequest extends Message<HealthRequest> {
    constructor(data?: PartialMessage<HealthRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.HealthRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): HealthRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): HealthRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): HealthRequest;
    static equals(a: HealthRequest | PlainMessage<HealthRequest> | undefined, b: HealthRequest | PlainMessage<HealthRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryStatusRequest
 */
export declare class MemoryStatusRequest extends Message<MemoryStatusRequest> {
    constructor(data?: PartialMessage<MemoryStatusRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryStatusRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryStatusRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryStatusRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryStatusRequest;
    static equals(a: MemoryStatusRequest | PlainMessage<MemoryStatusRequest> | undefined, b: MemoryStatusRequest | PlainMessage<MemoryStatusRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.FlushRequest
 */
export declare class FlushRequest extends Message<FlushRequest> {
    constructor(data?: PartialMessage<FlushRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.FlushRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): FlushRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): FlushRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): FlushRequest;
    static equals(a: FlushRequest | PlainMessage<FlushRequest> | undefined, b: FlushRequest | PlainMessage<FlushRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ListLifecycleJournalResponse
 */
export declare class ListLifecycleJournalResponse extends Message<ListLifecycleJournalResponse> {
    /**
     * @generated from field: repeated string entries = 1;
     */
    entries: string[];
    constructor(data?: PartialMessage<ListLifecycleJournalResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ListLifecycleJournalResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListLifecycleJournalResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListLifecycleJournalResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListLifecycleJournalResponse;
    static equals(a: ListLifecycleJournalResponse | PlainMessage<ListLifecycleJournalResponse> | undefined, b: ListLifecycleJournalResponse | PlainMessage<ListLifecycleJournalResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ListCollectionResponse
 */
export declare class ListCollectionResponse extends Message<ListCollectionResponse> {
    /**
     * @generated from field: repeated string ids = 1;
     */
    ids: string[];
    constructor(data?: PartialMessage<ListCollectionResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ListCollectionResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListCollectionResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListCollectionResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListCollectionResponse;
    static equals(a: ListCollectionResponse | PlainMessage<ListCollectionResponse> | undefined, b: ListCollectionResponse | PlainMessage<ListCollectionResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ListByMetaResponse
 */
export declare class ListByMetaResponse extends Message<ListByMetaResponse> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.SearchResult results = 1;
     */
    results: SearchResult[];
    constructor(data?: PartialMessage<ListByMetaResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ListByMetaResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListByMetaResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListByMetaResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListByMetaResponse;
    static equals(a: ListByMetaResponse | PlainMessage<ListByMetaResponse> | undefined, b: ListByMetaResponse | PlainMessage<ListByMetaResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ExpandSummaryResponse
 */
export declare class ExpandSummaryResponse extends Message<ExpandSummaryResponse> {
    /**
     * @generated from field: string summary_id = 1;
     */
    summaryId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: bytes metadata_json = 3;
     */
    metadataJson: Uint8Array<ArrayBuffer>;
    /**
     * Graph mode fields (populated when record_id is set):
     *
     * @generated from field: repeated string why_ids = 4;
     */
    whyIds: string[];
    /**
     * @generated from field: repeated string how_ids = 5;
     */
    howIds: string[];
    /**
     * @generated from field: repeated string hop_targets = 6;
     */
    hopTargets: string[];
    /**
     * @generated from field: repeated libravdb.ipc.v1.ConnectedRecord connected = 7;
     */
    connected: ConnectedRecord[];
    constructor(data?: PartialMessage<ExpandSummaryResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ExpandSummaryResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExpandSummaryResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExpandSummaryResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExpandSummaryResponse;
    static equals(a: ExpandSummaryResponse | PlainMessage<ExpandSummaryResponse> | undefined, b: ExpandSummaryResponse | PlainMessage<ExpandSummaryResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ConnectedRecord
 */
export declare class ConnectedRecord extends Message<ConnectedRecord> {
    /**
     * @generated from field: string record_id = 1;
     */
    recordId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: int32 depth = 3;
     */
    depth: number;
    /**
     * @generated from field: double edge_weight = 4;
     */
    edgeWeight: number;
    /**
     * "why_ids", "how_ids", or "hop_targets"
     *
     * @generated from field: string edge_type = 5;
     */
    edgeType: string;
    constructor(data?: PartialMessage<ConnectedRecord>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ConnectedRecord";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ConnectedRecord;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ConnectedRecord;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ConnectedRecord;
    static equals(a: ConnectedRecord | PlainMessage<ConnectedRecord> | undefined, b: ConnectedRecord | PlainMessage<ConnectedRecord> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.QueryRawSessionResponse
 */
export declare class QueryRawSessionResponse extends Message<QueryRawSessionResponse> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.KernelMessage messages = 1;
     */
    messages: KernelMessage[];
    constructor(data?: PartialMessage<QueryRawSessionResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.QueryRawSessionResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): QueryRawSessionResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): QueryRawSessionResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): QueryRawSessionResponse;
    static equals(a: QueryRawSessionResponse | PlainMessage<QueryRawSessionResponse> | undefined, b: QueryRawSessionResponse | PlainMessage<QueryRawSessionResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ExportDatabaseRequest
 */
export declare class ExportDatabaseRequest extends Message<ExportDatabaseRequest> {
    /**
     * optional, empty = all collections
     *
     * @generated from field: string collection = 1;
     */
    collection: string;
    constructor(data?: PartialMessage<ExportDatabaseRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ExportDatabaseRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExportDatabaseRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExportDatabaseRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExportDatabaseRequest;
    static equals(a: ExportDatabaseRequest | PlainMessage<ExportDatabaseRequest> | undefined, b: ExportDatabaseRequest | PlainMessage<ExportDatabaseRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ExportDatabaseRecord
 */
export declare class ExportDatabaseRecord extends Message<ExportDatabaseRecord> {
    /**
     * @generated from field: string collection = 1;
     */
    collection: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * @generated from field: repeated float vector = 3;
     */
    vector: number[];
    /**
     * @generated from field: bytes metadata_json = 4;
     */
    metadataJson: Uint8Array<ArrayBuffer>;
    /**
     * @generated from field: uint64 version = 5;
     */
    version: bigint;
    constructor(data?: PartialMessage<ExportDatabaseRecord>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ExportDatabaseRecord";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExportDatabaseRecord;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExportDatabaseRecord;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExportDatabaseRecord;
    static equals(a: ExportDatabaseRecord | PlainMessage<ExportDatabaseRecord> | undefined, b: ExportDatabaseRecord | PlainMessage<ExportDatabaseRecord> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.ExportDatabaseResponse
 */
export declare class ExportDatabaseResponse extends Message<ExportDatabaseResponse> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.ExportDatabaseRecord records = 1;
     */
    records: ExportDatabaseRecord[];
    constructor(data?: PartialMessage<ExportDatabaseResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.ExportDatabaseResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExportDatabaseResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExportDatabaseResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExportDatabaseResponse;
    static equals(a: ExportDatabaseResponse | PlainMessage<ExportDatabaseResponse> | undefined, b: ExportDatabaseResponse | PlainMessage<ExportDatabaseResponse> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.QueryMemoryRequest
 */
export declare class QueryMemoryRequest extends Message<QueryMemoryRequest> {
    /**
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * @generated from field: repeated string collections = 2;
     */
    collections: string[];
    /**
     * @generated from field: string operation = 3;
     */
    operation: string;
    /**
     * @generated from field: map<string, string> operands = 4;
     */
    operands: {
        [key: string]: string;
    };
    /**
     * @generated from field: string unit = 5;
     */
    unit: string;
    /**
     * @generated from field: string zone = 6;
     */
    zone: string;
    /**
     * @generated from field: libravdb.ipc.v1.MemoryHistory history = 7;
     */
    history?: MemoryHistory;
    /**
     * @generated from field: string domain = 8;
     */
    domain: string;
    /**
     * @generated from field: string predicate = 9;
     */
    predicate: string;
    /**
     * @generated from field: string kind = 10;
     */
    kind: string;
    /**
     * @generated from field: repeated string signals = 11;
     */
    signals: string[];
    /**
     * @generated from field: uint32 max_evidence = 12;
     */
    maxEvidence: number;
    /**
     * @generated from field: uint32 max_rounds = 13;
     */
    maxRounds: number;
    /**
     * @generated from field: string reference_time = 14;
     */
    referenceTime: string;
    /**
     * @generated from field: repeated libravdb.ipc.v1.MemoryConstraint constraints = 15;
     */
    constraints: MemoryConstraint[];
    constructor(data?: PartialMessage<QueryMemoryRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.QueryMemoryRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): QueryMemoryRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): QueryMemoryRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): QueryMemoryRequest;
    static equals(a: QueryMemoryRequest | PlainMessage<QueryMemoryRequest> | undefined, b: QueryMemoryRequest | PlainMessage<QueryMemoryRequest> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryConstraint
 */
export declare class MemoryConstraint extends Message<MemoryConstraint> {
    /**
     * @generated from field: string op = 1;
     */
    op: string;
    /**
     * @generated from field: string left = 2;
     */
    left: string;
    /**
     * @generated from field: string right = 3;
     */
    right: string;
    constructor(data?: PartialMessage<MemoryConstraint>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryConstraint";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryConstraint;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryConstraint;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryConstraint;
    static equals(a: MemoryConstraint | PlainMessage<MemoryConstraint> | undefined, b: MemoryConstraint | PlainMessage<MemoryConstraint> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryCut
 */
export declare class MemoryCut extends Message<MemoryCut> {
    /**
     * @generated from oneof libravdb.ipc.v1.MemoryCut.knowledge
     */
    knowledge: {
        /**
         * @generated from field: uint64 known_lsn = 1;
         */
        value: bigint;
        case: "knownLsn";
    } | {
        /**
         * @generated from field: string known_at = 2;
         */
        value: string;
        case: "knownAt";
    } | {
        case: undefined;
        value?: undefined;
    };
    /**
     * @generated from field: string valid_at = 3;
     */
    validAt: string;
    constructor(data?: PartialMessage<MemoryCut>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryCut";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryCut;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryCut;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryCut;
    static equals(a: MemoryCut | PlainMessage<MemoryCut> | undefined, b: MemoryCut | PlainMessage<MemoryCut> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryHistory
 */
export declare class MemoryHistory extends Message<MemoryHistory> {
    /**
     * @generated from field: repeated string keys = 1;
     */
    keys: string[];
    /**
     * @generated from field: libravdb.ipc.v1.MemoryCut left = 2;
     */
    left?: MemoryCut;
    /**
     * @generated from field: libravdb.ipc.v1.MemoryCut right = 3;
     */
    right?: MemoryCut;
    /**
     * @generated from field: string from = 4;
     */
    from: string;
    /**
     * @generated from field: string until = 5;
     */
    until: string;
    constructor(data?: PartialMessage<MemoryHistory>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryHistory";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryHistory;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryHistory;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryHistory;
    static equals(a: MemoryHistory | PlainMessage<MemoryHistory> | undefined, b: MemoryHistory | PlainMessage<MemoryHistory> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryChange
 */
export declare class MemoryChange extends Message<MemoryChange> {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: string change = 2;
     */
    change: string;
    /**
     * @generated from field: repeated libravdb.ipc.v1.MemoryWitness versions = 3;
     */
    versions: MemoryWitness[];
    constructor(data?: PartialMessage<MemoryChange>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryChange";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryChange;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryChange;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryChange;
    static equals(a: MemoryChange | PlainMessage<MemoryChange> | undefined, b: MemoryChange | PlainMessage<MemoryChange> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryChanges
 */
export declare class MemoryChanges extends Message<MemoryChanges> {
    /**
     * @generated from field: repeated libravdb.ipc.v1.MemoryChange entries = 1;
     */
    entries: MemoryChange[];
    /**
     * @generated from field: repeated uint64 cuts = 2;
     */
    cuts: bigint[];
    constructor(data?: PartialMessage<MemoryChanges>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryChanges";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryChanges;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryChanges;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryChanges;
    static equals(a: MemoryChanges | PlainMessage<MemoryChanges> | undefined, b: MemoryChanges | PlainMessage<MemoryChanges> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryReasons
 */
export declare class MemoryReasons extends Message<MemoryReasons> {
    /**
     * @generated from field: repeated string reasons = 1;
     */
    reasons: string[];
    /**
     * @generated from field: repeated libravdb.ipc.v1.MemoryLink edges = 2;
     */
    edges: MemoryLink[];
    constructor(data?: PartialMessage<MemoryReasons>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryReasons";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryReasons;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryReasons;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryReasons;
    static equals(a: MemoryReasons | PlainMessage<MemoryReasons> | undefined, b: MemoryReasons | PlainMessage<MemoryReasons> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryLink
 */
export declare class MemoryLink extends Message<MemoryLink> {
    /**
     * @generated from field: uint32 cause_index = 1;
     */
    causeIndex: number;
    /**
     * @generated from field: uint32 effect_index = 2;
     */
    effectIndex: number;
    /**
     * @generated from field: string kind = 3;
     */
    kind: string;
    constructor(data?: PartialMessage<MemoryLink>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryLink";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryLink;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryLink;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryLink;
    static equals(a: MemoryLink | PlainMessage<MemoryLink> | undefined, b: MemoryLink | PlainMessage<MemoryLink> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryRange
 */
export declare class MemoryRange extends Message<MemoryRange> {
    /**
     * @generated from field: sint64 minimum = 1;
     */
    minimum: bigint;
    /**
     * @generated from field: sint64 maximum = 2;
     */
    maximum: bigint;
    constructor(data?: PartialMessage<MemoryRange>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryRange";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryRange;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryRange;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryRange;
    static equals(a: MemoryRange | PlainMessage<MemoryRange> | undefined, b: MemoryRange | PlainMessage<MemoryRange> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.MemoryWitness
 */
export declare class MemoryWitness extends Message<MemoryWitness> {
    /**
     * @generated from field: string operand = 1;
     */
    operand: string;
    /**
     * @generated from field: string collection = 2;
     */
    collection: string;
    /**
     * @generated from field: string record_id = 3;
     */
    recordId: string;
    /**
     * @generated from field: uint64 version = 4;
     */
    version: bigint;
    /**
     * @generated from field: string quote = 5;
     */
    quote: string;
    /**
     * @generated from field: uint32 start_byte = 6;
     */
    startByte: number;
    /**
     * @generated from field: uint32 end_byte = 7;
     */
    endByte: number;
    /**
     * @generated from field: string event_time = 8;
     */
    eventTime: string;
    /**
     * @generated from field: string precision = 9;
     */
    precision: string;
    /**
     * @generated from field: uint64 snapshot = 10;
     */
    snapshot: bigint;
    /**
     * @generated from field: string role = 11;
     */
    role: string;
    /**
     * @generated from field: string kind = 12;
     */
    kind: string;
    /**
     * @generated from field: string decision = 13;
     */
    decision: string;
    /**
     * @generated from field: string identity = 14;
     */
    identity: string;
    /**
     * @generated from field: string valid_from = 15;
     */
    validFrom: string;
    /**
     * @generated from field: string valid_until = 16;
     */
    validUntil: string;
    constructor(data?: PartialMessage<MemoryWitness>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.MemoryWitness";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MemoryWitness;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MemoryWitness;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MemoryWitness;
    static equals(a: MemoryWitness | PlainMessage<MemoryWitness> | undefined, b: MemoryWitness | PlainMessage<MemoryWitness> | undefined): boolean;
}
/**
 * @generated from message libravdb.ipc.v1.QueryMemoryResponse
 */
export declare class QueryMemoryResponse extends Message<QueryMemoryResponse> {
    /**
     * @generated from field: uint32 schema_version = 1;
     */
    schemaVersion: number;
    /**
     * @generated from field: string operation = 2;
     */
    operation: string;
    /**
     * @generated from field: libravdb.ipc.v1.QueryMemoryResponse.Status status = 3;
     */
    status: QueryMemoryResponse_Status;
    /**
     * @generated from field: repeated libravdb.ipc.v1.MemoryWitness evidence = 4;
     */
    evidence: MemoryWitness[];
    /**
     * @generated from field: repeated string missing = 5;
     */
    missing: string[];
    /**
     * @generated from field: string unit = 6;
     */
    unit: string;
    /**
     * @generated from field: string stop = 7;
     */
    stop: string;
    /**
     * @generated from oneof libravdb.ipc.v1.QueryMemoryResponse.result
     */
    result: {
        /**
         * @generated from field: sint64 duration = 8;
         */
        value: bigint;
        case: "duration";
    } | {
        /**
         * @generated from field: string time = 9;
         */
        value: string;
        case: "time";
    } | {
        /**
         * @generated from field: string order = 10;
         */
        value: string;
        case: "order";
    } | {
        /**
         * @generated from field: libravdb.ipc.v1.MemoryReasons explanation = 11;
         */
        value: MemoryReasons;
        case: "explanation";
    } | {
        /**
         * @generated from field: libravdb.ipc.v1.MemoryChanges history = 12;
         */
        value: MemoryChanges;
        case: "history";
    } | {
        /**
         * @generated from field: uint64 count = 13;
         */
        value: bigint;
        case: "count";
    } | {
        /**
         * @generated from field: libravdb.ipc.v1.MemoryRange bounds = 14;
         */
        value: MemoryRange;
        case: "bounds";
    } | {
        case: undefined;
        value?: undefined;
    };
    /**
     * @generated from field: string coverage = 15;
     */
    coverage: string;
    /**
     * @generated from field: uint32 rounds = 16;
     */
    rounds: number;
    /**
     * @generated from field: bool truncated = 17;
     */
    truncated: boolean;
    /**
     * @generated from field: optional uint64 lower_bound = 18;
     */
    lowerBound?: bigint;
    /**
     * @generated from field: string clarification = 19;
     */
    clarification: string;
    constructor(data?: PartialMessage<QueryMemoryResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "libravdb.ipc.v1.QueryMemoryResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): QueryMemoryResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): QueryMemoryResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): QueryMemoryResponse;
    static equals(a: QueryMemoryResponse | PlainMessage<QueryMemoryResponse> | undefined, b: QueryMemoryResponse | PlainMessage<QueryMemoryResponse> | undefined): boolean;
}
/**
 * @generated from enum libravdb.ipc.v1.QueryMemoryResponse.Status
 */
export declare enum QueryMemoryResponse_Status {
    /**
     * @generated from enum value: STATUS_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: STATUS_RESOLVED = 1;
     */
    RESOLVED = 1,
    /**
     * @generated from enum value: STATUS_PARTIAL = 2;
     */
    PARTIAL = 2,
    /**
     * @generated from enum value: STATUS_INSUFFICIENT_EVIDENCE = 3;
     */
    INSUFFICIENT_EVIDENCE = 3,
    /**
     * @generated from enum value: STATUS_AMBIGUOUS = 4;
     */
    AMBIGUOUS = 4,
    /**
     * @generated from enum value: STATUS_CONTRADICTORY = 5;
     */
    CONTRADICTORY = 5
}
//# sourceMappingURL=rpc_pb.d.ts.map
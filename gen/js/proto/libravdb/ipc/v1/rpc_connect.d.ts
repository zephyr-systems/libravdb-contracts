import { MethodKind } from "@bufbuild/protobuf";
/**
 * @generated from service libravdb.ipc.v1.LibravDB
 */
export declare const LibravDB: {
    readonly typeName: "libravdb.ipc.v1.LibravDB";
    readonly methods: {
        /**
         * Session lifecycle
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.Health
         */
        readonly health: {
            readonly name: "Health";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.Status
         */
        readonly status: {
            readonly name: "Status";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.DaemonStatus
         */
        readonly daemonStatus: {
            readonly name: "DaemonStatus";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.EvictTenant
         */
        readonly evictTenant: {
            readonly name: "EvictTenant";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.Flush
         */
        readonly flush: {
            readonly name: "Flush";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.SessionLifecycleHint
         */
        readonly sessionLifecycleHint: {
            readonly name: "SessionLifecycleHint";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.ListLifecycleJournal
         */
        readonly listLifecycleJournal: {
            readonly name: "ListLifecycleJournal";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Collections
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.EnsureCollections
         */
        readonly ensureCollections: {
            readonly name: "EnsureCollections";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Ingest
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.IngestMarkdownDocument
         */
        readonly ingestMarkdownDocument: {
            readonly name: "IngestMarkdownDocument";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.PromoteDreamEntries
         */
        readonly promoteDreamEntries: {
            readonly name: "PromoteDreamEntries";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.ReindexAuthoredDocument
         */
        readonly reindexAuthoredDocument: {
            readonly name: "ReindexAuthoredDocument";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.DeleteAuthoredDocument
         */
        readonly deleteAuthoredDocument: {
            readonly name: "DeleteAuthoredDocument";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.MarkMemorySuperseded
         */
        readonly markMemorySuperseded: {
            readonly name: "MarkMemorySuperseded";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Insert
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.InsertText
         */
        readonly insertText: {
            readonly name: "InsertText";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.InsertSessionTurn
         */
        readonly insertSessionTurn: {
            readonly name: "InsertSessionTurn";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Ranking and gating
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.GatingScalar
         */
        readonly gatingScalar: {
            readonly name: "GatingScalar";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.SearchText
         */
        readonly searchText: {
            readonly name: "SearchText";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.SearchTextCollections
         */
        readonly searchTextCollections: {
            readonly name: "SearchTextCollections";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.BumpAccessCounts
         */
        readonly bumpAccessCounts: {
            readonly name: "BumpAccessCounts";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Query
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.ListCollection
         */
        readonly listCollection: {
            readonly name: "ListCollection";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.ListByMeta
         */
        readonly listByMeta: {
            readonly name: "ListByMeta";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Memory
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.ExportMemory
         */
        readonly exportMemory: {
            readonly name: "ExportMemory";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.FlushNamespace
         */
        readonly flushNamespace: {
            readonly name: "FlushNamespace";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Delete
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.Delete
         */
        readonly delete: {
            readonly name: "Delete";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.DeleteBatch
         */
        readonly deleteBatch: {
            readonly name: "DeleteBatch";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Session
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.CompactSession
         */
        readonly compactSession: {
            readonly name: "CompactSession";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.SummarizeMessages
         */
        readonly summarizeMessages: {
            readonly name: "SummarizeMessages";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.ExpandSummary
         */
        readonly expandSummary: {
            readonly name: "ExpandSummary";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.QueryRawSession
         */
        readonly queryRawSession: {
            readonly name: "QueryRawSession";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Index
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.RebuildIndex
         */
        readonly rebuildIndex: {
            readonly name: "RebuildIndex";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Kernel
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.BootstrapSessionKernel
         */
        readonly bootstrapSessionKernel: {
            readonly name: "BootstrapSessionKernel";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.IngestMessageKernel
         */
        readonly ingestMessageKernel: {
            readonly name: "IngestMessageKernel";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.BeforeTurnKernel
         */
        readonly beforeTurnKernel: {
            readonly name: "BeforeTurnKernel";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.AfterTurnKernel
         */
        readonly afterTurnKernel: {
            readonly name: "AfterTurnKernel";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * User Card
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.UpsertUserCard
         */
        readonly upsertUserCard: {
            readonly name: "UpsertUserCard";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.GetUserCard
         */
        readonly getUserCard: {
            readonly name: "GetUserCard";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * @generated from rpc libravdb.ipc.v1.LibravDB.AssembleContextInternal
         */
        readonly assembleContextInternal: {
            readonly name: "AssembleContextInternal";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Ranking
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.RankCandidates
         */
        readonly rankCandidates: {
            readonly name: "RankCandidates";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Cognitive
         *
         * @generated from rpc libravdb.ipc.v1.LibravDB.CognitiveMetrics
         */
        readonly cognitiveMetrics: {
            readonly name: "CognitiveMetrics";
            readonly I: any;
            readonly O: any;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=rpc_connect.d.ts.map
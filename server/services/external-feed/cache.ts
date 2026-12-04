import type { ExternalFeedSnapshot } from '@/types/external-feed'
import { getDateTimestamp } from '@/utils/shared/date'

const EXTERNAL_FEED_STORAGE_NAMESPACE = 'cache:external-feed'

export function buildExternalFeedCacheKey(sourceId: string, localeBucket: string): string {
    return `${sourceId}:${localeBucket}`
}

export function isExternalFeedSnapshotFresh(snapshot: ExternalFeedSnapshot, now = new Date()): boolean {
    return getDateTimestamp(snapshot.expiresAt) > getDateTimestamp(now)
}

export function canUseStaleExternalFeedSnapshot(snapshot: ExternalFeedSnapshot, now = new Date()): boolean {
    return getDateTimestamp(snapshot.staleUntil) > getDateTimestamp(now)
}

export function getExternalFeedSnapshot(sourceId: string, localeBucket: string): Promise<ExternalFeedSnapshot | null> {
    const storage = useStorage(EXTERNAL_FEED_STORAGE_NAMESPACE)
    return storage.getItem<ExternalFeedSnapshot>(buildExternalFeedCacheKey(sourceId, localeBucket))
}

export async function setExternalFeedSnapshot(snapshot: ExternalFeedSnapshot): Promise<void> {
    const storage = useStorage(EXTERNAL_FEED_STORAGE_NAMESPACE)
    await storage.setItem(buildExternalFeedCacheKey(snapshot.sourceId, snapshot.localeBucket), snapshot)
}

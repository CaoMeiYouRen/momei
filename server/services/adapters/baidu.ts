import { BaseAdAdapter, AdError, type AdAdapterConfig } from './base'
import { AdPlacement } from '@/server/entities/ad-placement'

/**
 * 百度联盟适配器配置接口
 */
interface BaiduConfig extends AdAdapterConfig {
    slotId: string // 百度联盟推广位 ID
    userId?: string // 百度联盟用户 ID (可选，某些高级功能需要)
}

function isBaiduConfig(config: AdAdapterConfig): config is BaiduConfig {
    return typeof config.slotId === 'string'
}

/**
 * 百度联盟广告适配器
 * 支持百度联盟展示广告
 *
 * 文档: https://union.baidu.com/customer/center/product
 *
 * @author Claude Code
 * @date 2026-03-03
 */
export class BaiduAdapter extends BaseAdAdapter {
    override id = 'baidu'
    override name = '百度联盟'
    override supportedLocales = ['zh-CN'] // 仅支持中文

    /**
     * 验证配置
     */
    protected override validateConfig(config: AdAdapterConfig): Promise<void> {
        if (!isBaiduConfig(config) || !config.slotId) {
            throw new AdError('Baidu slot ID is required')
        }

        // 验证 slotId 格式 (通常是数字或特定格式)
        // 百度联盟 slotId 格式可能是: u123456 或纯数字
        if (typeof config.slotId !== 'string' || config.slotId.trim().length === 0) {
            throw new AdError('Invalid Baidu slot ID format')
        }

        return Promise.resolve()
    }

    /**
     * 验证凭据
     */
    override verifyCredentials(): Promise<boolean> {
        return Promise.resolve(isBaiduConfig(this.config) && !!this.config.slotId)
    }

    /**
     * 获取百度联盟初始化脚本
     */
    override getScript(): string {
        // 百度联盟使用的是异步加载脚本
        return `<script type="text/javascript" src="https://cpro.baidustatic.com/cpro/ui/c.js"></script>`
    }

    /**
     * 获取广告位 HTML
     */
    override getPlacementHtml(placement: AdPlacement): string {
        const metadata = placement.metadata

        if (!metadata) {
            throw new AdError('Ad placement metadata is required for Baidu')
        }

        const configSlotId = isBaiduConfig(this.config) ? this.config.slotId : undefined
        const slotId = metadata.slotId || configSlotId
        const width = metadata.width || 300
        const height = metadata.height || 250

        if (!slotId) {
            throw new AdError('Baidu slot ID is required in placement metadata or config')
        }

        // 百度联盟标准嵌入代码
        return `
<!-- 百度联盟广告位 -->
<script type="text/javascript">
    (function() {
        var s = "_" + Math.random().toString(36).slice(2);
        document.write('<div id="' + s + '"></div>');
        (window.slotbydup = window.slotbydup || []).push({
            id: '${slotId}',
            container: s,
            size: '${width}*${height}',
            display: 'inlay-fix'
        });
    })();
</script>
        `.trim()
    }

    /**
     * 获取广告单元配置
     */
    getAdUnitConfig(slotId: string, width: number, height: number): { slotId: string, width: number, height: number, adapterId: string } {
        return {
            slotId,
            width,
            height,
            adapterId: this.id,
        }
    }

    private getTypedConfig(): BaiduConfig {
        if (!isBaiduConfig(this.config)) {
            throw new AdError('Baidu slot ID is required')
        }

        return this.config
    }
}

/**
 * 百度联盟适配器工厂函数
 */
export function createBaiduAdapter(config?: BaiduConfig): BaiduAdapter {
    const adapter = new BaiduAdapter('baidu', '百度联盟', ['zh-CN'])
    if (config) {
        // Initialize asynchronously but don't wait here
        adapter.initialize(config).catch((err: unknown) => {
            console.error('Failed to initialize Baidu adapter:', err)
        })
    }
    return adapter
}

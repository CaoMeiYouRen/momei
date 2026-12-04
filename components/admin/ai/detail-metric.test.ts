import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DetailMetric from './detail-metric.vue'

describe('DetailMetric', () => {
    it('renders a dash for empty values', async () => {
        for (const value of [null, undefined, '']) {
            const wrapper = await mountSuspended(DetailMetric, {
                props: { label: 'Tokens', value },
            })
            expect(wrapper.text()).toContain('Tokens:')
            expect(wrapper.text()).toContain('-')
        }
    })

    it('renders numbers and strings as-is', async () => {
        const numeric = await mountSuspended(DetailMetric, {
            props: { label: 'Cost', value: 0 },
        })
        expect(numeric.text()).toContain('Cost:')
        expect(numeric.text()).toContain('0')

        const text = await mountSuspended(DetailMetric, {
            props: { label: 'Provider', value: 'volcengine' },
        })
        expect(text.text()).toContain('volcengine')
    })
})

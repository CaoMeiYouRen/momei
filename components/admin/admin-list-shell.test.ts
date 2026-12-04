import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AdminListShell from './admin-list-shell.vue'

const AdminPageHeaderStub = {
    props: ['title', 'showLanguageSwitcher'],
    template: '<div class="header"><slot name="actions" /></div>',
}

describe('AdminListShell', () => {
    it('renders default container and omits optional slots', async () => {
        const wrapper = await mountSuspended(AdminListShell, {
            props: { title: 'Posts' },
            global: { stubs: { AdminPageHeader: AdminPageHeaderStub } },
        })

        expect(wrapper.classes()).toContain('admin-page-container')
        expect(wrapper.find('.admin-list-shell__filters').exists()).toBe(false)
        expect(wrapper.find('.admin-list-shell__card').classes()).not.toContain('custom-card')
    })

    it('renders actions, filters, default slot and custom classes', async () => {
        const wrapper = await mountSuspended(AdminListShell, {
            props: {
                title: 'Posts',
                containerClass: 'custom-container',
                cardClass: 'custom-card',
                showLanguageSwitcher: true,
            },
            slots: {
                actions: '<button class="new-action">New</button>',
                filters: '<input class="filter-input" />',
                default: '<div class="body-content">body</div>',
            },
            global: { stubs: { AdminPageHeader: AdminPageHeaderStub } },
        })

        expect(wrapper.classes()).toContain('custom-container')
        expect(wrapper.find('.admin-list-shell__card').classes()).toContain('custom-card')
        expect(wrapper.find('.header .new-action').text()).toBe('New')
        expect(wrapper.find('.admin-list-shell__filters .filter-input').exists()).toBe(true)
        expect(wrapper.find('.body-content').exists()).toBe(true)
    })
})

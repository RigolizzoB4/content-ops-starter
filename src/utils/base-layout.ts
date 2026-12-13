import DefaultBaseLayout from '../components/layouts/DefaultBaseLayout';
import BlankBaseLayout from '../components/layouts/BlankBaseLayout';

export function getBaseLayoutComponent(pageBaseLayout, siteConfigBaseLayout) {
    const layout = pageBaseLayout || siteConfigBaseLayout || 'DefaultBaseLayout';
    const BaseLayout = layout === 'BlankBaseLayout' ? BlankBaseLayout : DefaultBaseLayout;
    if (!BaseLayout) {
        throw new Error(`no BaseLayout: ${pageBaseLayout} or ${siteConfigBaseLayout}`);
    }
    return BaseLayout;
}

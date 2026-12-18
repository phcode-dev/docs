import React, {useState} from 'react';
import useIsomorphicLayoutEffect from '@docusaurus/useIsomorphicLayoutEffect';
import Tabs from '@theme/Tabs';

/**
 * Select the visitor's OS after hydration; Docusaurus preserves explicit tab choices.
 * @param {Object} props Standard Tabs props, with windows, macos and linux tab values.
 * @returns {React.ReactElement} Accessible OS tabs with a Windows fallback for static HTML.
 */
export default function OperatingSystemTabs({children, ...props}) {
    const [platform, setPlatform] = useState('windows');

    useIsomorphicLayoutEffect(() => {
        // A phone or tablet can't tell us which desktop the reader is using.
        if (navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
            || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return;
        const detected = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent;
        if (/mac/i.test(detected)) {
            setPlatform('macos');
        } else if (/linux/i.test(detected)) {
            setPlatform('linux');
        }
    }, []);

    // Remount once after OS detection because Tabs reads defaultValue only on mount.
    // Its own query-string and saved group selection take precedence over this default.
    return <Tabs key={platform} {...props} defaultValue={platform}>{children}</Tabs>;
}

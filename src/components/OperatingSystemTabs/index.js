import React, {useEffect, useState} from 'react';
import Tabs from '@theme/Tabs';

/**
 * Select the visitor's OS after hydration; Docusaurus preserves explicit tab choices.
 * @param {Object} props Standard Tabs props, with windows, macos and linux tab values.
 * @returns {React.ReactElement} Accessible OS tabs with a Windows fallback for static HTML.
 */
export default function OperatingSystemTabs({children, ...props}) {
    const [platform, setPlatform] = useState('windows');

    useEffect(() => {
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

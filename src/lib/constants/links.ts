/** Live URLs. A value starting with "[" is treated as "not ready" and is hidden or disabled. */
export const EMAIL = 'nangendodennis@gmail.com';
export const CV_LINK = '/Dennis-Nangendo-Resume.pdf';
export const GITHUB_LINK = 'https://github.com/devnabibia';
export const LINKEDIN_LINK = '[LINKEDIN_LINK_PLACEHOLDER]';
export const X_LINK = 'https://x.com/devnabibia';
export const WISDOM_TCP_LINK = 'https://github.com/devnabibia/wisdom-tcp-server';
export const CLOUD_MESSAGING_LINK = 'https://github.com/devnabibia/cloud_messaging_app';
export const MICROSERVICES_LINK = 'https://github.com/devnabibia/microservices';
export const INVOICER_LINK = 'https://github.com/devnabibia/invoicer';
export const WSCHAT_LINK = 'https://github.com/devnabibia/wschat';
export const MARTPRO_LINK = 'https://github.com/devnabibia/MartPro';
export const FURSA_LINK = 'https://github.com/devnabibia/Fursa';
export const OPTECHLS_LINK = 'https://github.com/devnabibia/optechLs';
export const FINANCE_TRACKER_LINK = 'https://github.com/devnabibia/finance_tracker';
export const CARD_APPLICATION_LINK = 'https://github.com/devnabibia/Card_application';
export const PAYNEXA_LINK = 'https://github.com/devnabibia/PayNexa';
export const SOKOLINK_LINK = 'https://github.com/devnabibia/sokolink';
export const KESTREL_LINK = 'https://github.com/devnabibia/kestrel';
export const MICROLEND_LINK = 'https://github.com/devnabibia/MicroLend';
export const SITE_URL = 'https://www.nabibia.co.ke';

export function isLinkReady(url: string): boolean {
	return !url.startsWith('[');
}

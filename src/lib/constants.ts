export const AD_LINKS_URL = '/data/adlinks.json';
export const KEY_URL = 'https://app.getmadium.xyz/';
export const TAGLINE = 'The #1 powerful scripting utility on the market.';

export const POLICY_URLS = {
  tos: '/policies/tos.txt',
  legal: '/policies/legal.txt',
  privacy: '/policies/privacy.txt',
  eula: '/policies/eula.txt',
  dmca: '/policies/dmca.txt',
  reseller: '/policies/reseller.txt',
  security: '/policies/security.txt',
} as const;

export type PolicySlug = keyof typeof POLICY_URLS;

export const POLICY_TITLES: Record<PolicySlug, string> = {
  tos: 'Terms of Service',
  legal: 'Legal',
  privacy: 'Privacy Policy',
  eula: 'End-User License Agreement',
  dmca: 'DMCA Policy',
  reseller: 'Reseller Agreement',
  security: 'Security Policy',
};

export const POLICY_LABELS: ReadonlyArray<readonly [PolicySlug, string]> = [
  ['tos', 'Terms'],
  ['legal', 'Legal'],
  ['privacy', 'Privacy'],
  ['eula', 'EULA'],
  ['dmca', 'DMCA'],
  ['reseller', 'Reseller'],
  ['security', 'Security'],
];

export type IconName =
  | 'key'
  | 'download'
  | 'package'
  | 'link'
  | 'zap'
  | 'bag'
  | 'book'
  | 'youtube'
  | 'discord';

export interface AdOption {
  id: 'lootlabs' | 'workink' | 'boostellar';
  label: string;
  icon: IconName;
  side: 'left' | 'right';
}

export const AD_OPTIONS: readonly AdOption[] = [
  { id: 'lootlabs', label: 'LootLabs', icon: 'package', side: 'left' },
  { id: 'workink', label: 'work.ink', icon: 'link', side: 'right' },
  { id: 'boostellar', label: 'Boostellar', icon: 'zap', side: 'left' },
];

export interface ShopOption {
  id: 'wyv' | 'bloxproducts';
  label: string;
  url: string;
  file: string;
  side: 'left' | 'right';
}

export const SHOPS: readonly ShopOption[] = [
  { id: 'wyv', label: 'WYV.gg', url: 'https://wyv.gg/ref/olemad/', file: 'wyv.png', side: 'left' },
  {
    id: 'bloxproducts',
    label: 'BloxProducts',
    url: 'https://bloxproducts.com/?r=olemad',
    file: 'bloxproducts.svg',
    side: 'right',
  },
];

export const DOCS: ReadonlyArray<readonly [string, string]> = [
  ['README', 'Overview'],
  ['mcp', 'MCP server'],
  ['actors', 'Actors'],
  ['cache', 'Cache'],
  ['console', 'Console'],
  ['crypt', 'Crypt'],
  ['debug', 'Debug'],
  ['directory-watcher', 'Directory watcher'],
  ['drawing', 'Drawing'],
  ['environment', 'Environment'],
  ['file-dialog', 'File dialog'],
  ['filesystem', 'Filesystem'],
  ['filter', 'Filter'],
  ['hooking', 'Hooking'],
  ['imgui', 'ImGui'],
  ['imgui-constants', 'ImGui constants'],
  ['input', 'Input'],
  ['madium-signal', 'Madium signal'],
  ['miscellaneous', 'Miscellaneous'],
  ['oth', 'OTH'],
  ['raknet', 'RakNet'],
  ['reflection', 'Reflection'],
  ['regex', 'Regex'],
  ['save-instance', 'Save instance'],
  ['scripts', 'Scripts'],
  ['signals', 'Signals'],
  ['table-and-metatable', 'Table and metatable'],
  ['time', 'Time'],
  ['websocket', 'WebSocket'],
];

export const ICONS: Record<IconName, string> = {
  key: '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
  download:
    '<path class="dl-tray" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><g class="dl-arrow"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/></g>',
  package:
    '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
  link: '<path class="lk-a" d="M9 17H7A5 5 0 0 1 7 7h2"/><path class="lk-b" d="M15 7h2a5 5 0 1 1 0 10h-2"/><path d="M8 12h8"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  youtube:
    '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/><path class="yt-play" d="M9.545 15.568V8.432L15.818 12z"/>',
  discord:
    '<path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>',
};

export const LINE_ICONS = new Set<IconName>(['key', 'download', 'package', 'link', 'zap', 'bag', 'book']);

import type { PublicBrandAssets } from '../types/landing';

const SPREADSHEET_ID = '1bIpHPS7WxBDTmW1ZWhPNNrz5NJwoxHi1kRDdmQDcVvA';
const PUBLIC_ASSET_GID = '1405207824';

export const DEFAULT_PUBLIC_BRAND_ASSETS: PublicBrandAssets = {
  maindiLogoUrl: 'https://lh3.googleusercontent.com/d/1Wv_tgmkLo1WZpBHzASJnZpoAWlDot5Hk',
  xeenapsLogoUrl: 'https://lh3.googleusercontent.com/d/12GEdWXmFZ8iZb3a0SSWrZ-SPYc-0v87d',
};

interface GvizCell {
  v?: string | number | null;
}

interface GvizRow {
  c?: Array<GvizCell | null>;
}

interface GvizResponse {
  table?: {
    rows?: GvizRow[];
  };
}

function normalizeImageUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '';
  }

  // Support standard Google Drive sharing links if the user pastes drive.google.com/file/d/<ID>/view
  const driveFileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveFileMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveFileMatch[1]}`;
  }

  const driveOpenMatch = trimmed.match(/drive\.google\.com\/open\?id=([^&]+)/i);
  if (driveOpenMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveOpenMatch[1]}`;
  }

  return trimmed;
}

export async function fetchPublicBrandAssets(): Promise<PublicBrandAssets> {
  const endpoint = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:json&gid=${PUBLIC_ASSET_GID}`;

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      cache: 'no-store',
    });

    if (!response.ok) {
      return DEFAULT_PUBLIC_BRAND_ASSETS;
    }

    const rawText = await response.text();
    const startIdx = rawText.indexOf('{');
    const endIdx = rawText.lastIndexOf('}');

    if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
      return DEFAULT_PUBLIC_BRAND_ASSETS;
    }

    const parsed = JSON.parse(rawText.slice(startIdx, endIdx + 1)) as GvizResponse;
    const rows = parsed.table?.rows ?? [];

    let maindiLogoUrl = DEFAULT_PUBLIC_BRAND_ASSETS.maindiLogoUrl;
    let xeenapsLogoUrl = DEFAULT_PUBLIC_BRAND_ASSETS.xeenapsLogoUrl;

    for (const row of rows) {
      const cells = row.c ?? [];
      const description = String(cells[0]?.v ?? '').trim().toLowerCase();
      const rawUrl = String(cells[1]?.v ?? '').trim();
      const cleanUrl = normalizeImageUrl(rawUrl);

      if (!cleanUrl) {
        continue;
      }

      if (description.includes('maindi')) {
        maindiLogoUrl = cleanUrl;
      } else if (description.includes('xeenaps')) {
        xeenapsLogoUrl = cleanUrl;
      }
    }

    return {
      maindiLogoUrl,
      xeenapsLogoUrl,
    };
  } catch {
    return DEFAULT_PUBLIC_BRAND_ASSETS;
  }
}

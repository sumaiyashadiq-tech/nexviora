import { createClient } from '@/lib/supabase/server';

export type BrandSettings = {
  appName: string;
  tagline: string;
  logoUrl: string | null;
};

const DEFAULT_BRAND: BrandSettings = {
  appName: 'Nexviora',
  tagline: 'Intelligent career skills and practical AI learning companion',
  logoUrl: null,
};

export async function getBrandSettings(): Promise<BrandSettings> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('platform_settings')
      .select('value')
      .eq('key', 'brand')
      .maybeSingle();

    if (error || !data || typeof data.value !== 'object' || data.value === null) {
      return DEFAULT_BRAND;
    }

    const raw = data.value as Record<string, unknown>;
    return {
      appName:
        typeof raw.app_name === 'string' && raw.app_name.trim().length > 0
          ? raw.app_name
          : DEFAULT_BRAND.appName,
      tagline:
        typeof raw.tagline === 'string' && raw.tagline.trim().length > 0
          ? raw.tagline
          : DEFAULT_BRAND.tagline,
      logoUrl: typeof raw.logo_url === 'string' ? raw.logo_url : null,
    };
  } catch {
    return DEFAULT_BRAND;
  }
}

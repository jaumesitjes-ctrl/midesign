import { NextResponse } from "next/server";
import { isValidLocale, type ChannelId, type Discipline, type GeoId, type StyleId } from "@/i18n/config";
import { inferStyleProfile } from "@/lib/style-engine";

interface BriefPayload {
  locale: string;
  geoId: GeoId;
  channelId: ChannelId;
  discipline: Discipline;
  selectedStyles: StyleId[];
  scope: string;
  budget: string;
  notes?: string;
  name: string;
  email: string;
  gdprAccepted: boolean;
  honeypot?: string;
  imageNames?: string[];
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BriefPayload;

    // Anti-spam honeypot check
    if (body.honeypot && body.honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    if (!body.gdprAccepted) {
      return NextResponse.json({ error: "GDPR consent is required." }, { status: 400 });
    }

    if (!body.name?.trim() || !body.email?.trim()) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    const locale = isValidLocale(body.locale) ? body.locale : "en";
    const images = Array.isArray(body.imageNames) ? body.imageNames.slice(0, 3) : [];

    const inference = inferStyleProfile({
      locale,
      geoId: body.geoId ?? "en_nyc",
      channelId: body.channelId ?? "direct",
      selectedStyles: Array.isArray(body.selectedStyles) ? body.selectedStyles : ["warm_med"],
      uploadedImagesCount: images.length,
      notesLength: body.notes?.trim().length ?? 0,
    });

    const crmRecord = {
      id: `brief_${Date.now()}`,
      receivedAt: new Date().toISOString(),
      client: {
        name: body.name.trim(),
        email: body.email.trim(),
        locale,
      },
      origin: {
        geoId: body.geoId,
        channelId: body.channelId,
      },
      project: {
        discipline: body.discipline,
        scope: body.scope,
        budget: body.budget,
        notes: body.notes?.trim() ?? "",
        attachedReferences: images,
      },
      intelligence: inference,
    };

    // Ready to forward to Notion / Airtable / HubSpot webhook via process.env.CRM_WEBHOOK_URL
    return NextResponse.json({ ok: true, crmRecord });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

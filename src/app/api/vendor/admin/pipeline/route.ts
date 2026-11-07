import { NextResponse } from "next/server";
import {
  getConnectorIntrosAdmin,
  getDistributorsList,
  getPipelineSummary,
  getPayoutBatches,
  getRetailAccountsAdmin,
  getRetailContactInquiries,
  loadStudioPipelineData,
} from "@/lib/db/vendor-pipeline";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

export async function GET() {
  try {
    const auth = await requireStudioAdmin();
    if ("error" in auth) return auth.error;

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: "Database not connected." },
        { status: 503 },
      );
    }

    const data = await loadStudioPipelineData();
    if (!data) {
      return NextResponse.json(
        { error: "Could not load pipeline data." },
        { status: 503 },
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("pipeline GET failed:", error);
    return NextResponse.json(
      {
        error:
          "Pipeline failed to load. Run migration 005_vendor_pipeline.sql in Neon if this is a new install.",
      },
      { status: 500 },
    );
  }
}

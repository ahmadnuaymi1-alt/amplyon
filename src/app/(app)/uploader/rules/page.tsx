"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.uploader;

const tabs = ["title", "variants", "description", "metafield", "tags", "image", "ai-image", "seo"];

const tabPrompts: Record<string, string> = {
  title: "Rewrite the product title to be clean and descriptive. Remove excessive keywords. Format: [Product Name] — [Key Feature/Color]. Max 70 characters. Do not use ALL CAPS.",
  variants: "Standardize variant names. Colors should be proper case (e.g., 'Midnight Blue' not 'MIDNIGHT BLUE'). Sizes should use S/M/L/XL format. Remove duplicate options.",
  description: "Rewrite the product description in a premium tone. Lead with the key benefit. Use bullet points for features. Include dimensions and materials. Remove manufacturer jargon. Target 150-250 words.",
  metafield: "Extract structured data from the product page and map to metafields. Parse dimensions, weight, materials, and care instructions from the description text.",
  tags: "Generate relevant tags based on product type, material, color, room/use-case, and style. Format as lowercase, hyphenated. Max 15 tags per product.",
  image: "Select the best product images. Prioritize: 1) Clean white background hero shot, 2) Lifestyle/in-context shots, 3) Detail/texture close-ups. Remove watermarked or low-res images.",
  "ai-image": "Generate a lifestyle image showing this product in a modern home setting. Natural lighting, shallow depth of field. Style: Scandinavian minimalist. Aspect ratio: 4:5.",
  seo: "Write SEO-optimized meta title (max 60 chars) and meta description (max 155 chars). Include primary keyword naturally. Meta title format: [Product] — [Key Benefit] | [Store Name].",
};

const metafieldDefs = [
  { namespace: "custom", key: "material", name: "Material", type: "single_line_text_field" },
  { namespace: "custom", key: "color", name: "Color", type: "single_line_text_field" },
  { namespace: "custom", key: "dimensions", name: "Dimensions", type: "single_line_text_field" },
  { namespace: "custom", key: "weight_kg", name: "Weight (kg)", type: "number_decimal" },
  { namespace: "custom", key: "warranty_years", name: "Warranty", type: "number_integer" },
  { namespace: "custom", key: "care_instructions", name: "Care Instructions", type: "multi_line_text_field" },
  { namespace: "custom", key: "country_of_origin", name: "Country of Origin", type: "single_line_text_field" },
  { namespace: "custom", key: "is_eco_friendly", name: "Eco Friendly", type: "boolean" },
];

export default function RulesPage() {
  const [activeTab, setActiveTab] = useState("title");

  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Rules
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Configure AI transformation rules</p>
      </div>

      {/* Tab pills */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="glass px-5 py-2.5 text-[14px] cursor-pointer transition-all hover:scale-[1.02]"
            style={
              activeTab === tab
                ? { backgroundColor: TOOL_COLOR, color: "#fff", border: "1px solid transparent" }
                : {}
            }
          >
            {tab === "ai-image" ? "AI Image" : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Content area */}
      <div className="glass-static p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-[15px] font-semibold text-foreground">Template</label>
          <select className="fv-input w-72 h-12 text-[15px] text-foreground px-4 outline-none appearance-none cursor-pointer">
            <option>Default Template</option>
            <option>Premium Product</option>
            <option>Budget Product</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-[15px] font-semibold text-foreground">Prompt</label>
          <textarea
            defaultValue={tabPrompts[activeTab]}
            key={activeTab}
            className="fv-input w-full min-h-40 text-[15px] text-foreground p-4 resize-y outline-none"
          />
        </div>

        {activeTab === "metafield" && (
          <div className="space-y-3 pt-4">
            <h3 className="text-[18px] font-semibold text-foreground">Metafield Reference</h3>
            <div className="glass-static overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.06)]">
                    <th className="text-left text-[14px] font-semibold text-muted-foreground p-3">Namespace</th>
                    <th className="text-left text-[14px] font-semibold text-muted-foreground p-3">Key</th>
                    <th className="text-left text-[14px] font-semibold text-muted-foreground p-3">Name</th>
                    <th className="text-left text-[14px] font-semibold text-muted-foreground p-3">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {metafieldDefs.map((mf, i) => (
                    <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] last:border-0 fv-row-hover">
                      <td className="p-3 text-[13px] font-mono text-muted-foreground">{mf.namespace}</td>
                      <td className="p-3 text-[13px] font-mono text-foreground">{mf.key}</td>
                      <td className="p-3 text-[14px] text-foreground">{mf.name}</td>
                      <td className="p-3 text-[13px] text-muted-foreground">{mf.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4">
          <button
            className="px-6 py-3 rounded-xl text-white text-[14px] font-medium transition-all hover:scale-[1.02] flex items-center gap-2"
            style={{ backgroundColor: TOOL_COLOR }}
          >
            <Save size={18} />
            Save Rule
          </button>
        </div>
      </div>
    </div>
  );
}

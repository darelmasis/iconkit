import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopesBulkIconLight as EnvelopesBulkIconLightClassic, EnvelopesBulkIconRegular as EnvelopesBulkIconRegularClassic, EnvelopesBulkIconSolid as EnvelopesBulkIconSolidClassic, EnvelopesBulkIconThin as EnvelopesBulkIconThinClassic } from "../static/classic/e.js";
import { EnvelopesBulkIconDefault as EnvelopesBulkIconDefaultDuotone, EnvelopesBulkIconLight as EnvelopesBulkIconLightDuotone, EnvelopesBulkIconRegular as EnvelopesBulkIconRegularDuotone, EnvelopesBulkIconThin as EnvelopesBulkIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopesBulkIconLight as EnvelopesBulkIconLightSharp, EnvelopesBulkIconRegular as EnvelopesBulkIconRegularSharp, EnvelopesBulkIconSolid as EnvelopesBulkIconSolidSharp, EnvelopesBulkIconThin as EnvelopesBulkIconThinSharp } from "../static/sharp/e.js";
import { EnvelopesBulkIconLight as EnvelopesBulkIconLightSharpDuotone, EnvelopesBulkIconRegular as EnvelopesBulkIconRegularSharpDuotone, EnvelopesBulkIconSolid as EnvelopesBulkIconSolidSharpDuotone, EnvelopesBulkIconThin as EnvelopesBulkIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopesBulkIconLightClassic,
    "regular": EnvelopesBulkIconRegularClassic,
    "solid": EnvelopesBulkIconSolidClassic,
    "thin": EnvelopesBulkIconThinClassic,
  },
  "duotone": {
    "default": EnvelopesBulkIconDefaultDuotone,
    "light": EnvelopesBulkIconLightDuotone,
    "regular": EnvelopesBulkIconRegularDuotone,
    "thin": EnvelopesBulkIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopesBulkIconLightSharp,
    "regular": EnvelopesBulkIconRegularSharp,
    "solid": EnvelopesBulkIconSolidSharp,
    "thin": EnvelopesBulkIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopesBulkIconLightSharpDuotone,
    "regular": EnvelopesBulkIconRegularSharpDuotone,
    "solid": EnvelopesBulkIconSolidSharpDuotone,
    "thin": EnvelopesBulkIconThinSharpDuotone,
  },
};

export const EnvelopesBulkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);

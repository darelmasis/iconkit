import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExternalLinkAltIconLight as ExternalLinkAltIconLightClassic, ExternalLinkAltIconRegular as ExternalLinkAltIconRegularClassic, ExternalLinkAltIconSolid as ExternalLinkAltIconSolidClassic, ExternalLinkAltIconThin as ExternalLinkAltIconThinClassic } from "../static/classic/e.js";
import { ExternalLinkAltIconDefault as ExternalLinkAltIconDefaultDuotone, ExternalLinkAltIconLight as ExternalLinkAltIconLightDuotone, ExternalLinkAltIconRegular as ExternalLinkAltIconRegularDuotone, ExternalLinkAltIconThin as ExternalLinkAltIconThinDuotone } from "../static/duotone/e.js";
import { ExternalLinkAltIconLight as ExternalLinkAltIconLightSharp, ExternalLinkAltIconRegular as ExternalLinkAltIconRegularSharp, ExternalLinkAltIconSolid as ExternalLinkAltIconSolidSharp, ExternalLinkAltIconThin as ExternalLinkAltIconThinSharp } from "../static/sharp/e.js";
import { ExternalLinkAltIconLight as ExternalLinkAltIconLightSharpDuotone, ExternalLinkAltIconRegular as ExternalLinkAltIconRegularSharpDuotone, ExternalLinkAltIconSolid as ExternalLinkAltIconSolidSharpDuotone, ExternalLinkAltIconThin as ExternalLinkAltIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExternalLinkAltIconLightClassic,
    "regular": ExternalLinkAltIconRegularClassic,
    "solid": ExternalLinkAltIconSolidClassic,
    "thin": ExternalLinkAltIconThinClassic,
  },
  "duotone": {
    "default": ExternalLinkAltIconDefaultDuotone,
    "light": ExternalLinkAltIconLightDuotone,
    "regular": ExternalLinkAltIconRegularDuotone,
    "thin": ExternalLinkAltIconThinDuotone,
  },
  "sharp": {
    "light": ExternalLinkAltIconLightSharp,
    "regular": ExternalLinkAltIconRegularSharp,
    "solid": ExternalLinkAltIconSolidSharp,
    "thin": ExternalLinkAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExternalLinkAltIconLightSharpDuotone,
    "regular": ExternalLinkAltIconRegularSharpDuotone,
    "solid": ExternalLinkAltIconSolidSharpDuotone,
    "thin": ExternalLinkAltIconThinSharpDuotone,
  },
};

export const ExternalLinkAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

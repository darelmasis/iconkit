import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeBadgeIconLight as EnvelopeBadgeIconLightClassic, EnvelopeBadgeIconRegular as EnvelopeBadgeIconRegularClassic, EnvelopeBadgeIconSolid as EnvelopeBadgeIconSolidClassic, EnvelopeBadgeIconThin as EnvelopeBadgeIconThinClassic } from "../static/classic/e.js";
import { EnvelopeBadgeIconDefault as EnvelopeBadgeIconDefaultDuotone, EnvelopeBadgeIconLight as EnvelopeBadgeIconLightDuotone, EnvelopeBadgeIconRegular as EnvelopeBadgeIconRegularDuotone, EnvelopeBadgeIconThin as EnvelopeBadgeIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeBadgeIconLight as EnvelopeBadgeIconLightSharp, EnvelopeBadgeIconRegular as EnvelopeBadgeIconRegularSharp, EnvelopeBadgeIconSolid as EnvelopeBadgeIconSolidSharp, EnvelopeBadgeIconThin as EnvelopeBadgeIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeBadgeIconLight as EnvelopeBadgeIconLightSharpDuotone, EnvelopeBadgeIconRegular as EnvelopeBadgeIconRegularSharpDuotone, EnvelopeBadgeIconSolid as EnvelopeBadgeIconSolidSharpDuotone, EnvelopeBadgeIconThin as EnvelopeBadgeIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { EnvelopeBadgeIconSolid as EnvelopeBadgeIconSolidVellum } from "../static/vellum/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopeBadgeIconLightClassic,
    "regular": EnvelopeBadgeIconRegularClassic,
    "solid": EnvelopeBadgeIconSolidClassic,
    "thin": EnvelopeBadgeIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeBadgeIconDefaultDuotone,
    "light": EnvelopeBadgeIconLightDuotone,
    "regular": EnvelopeBadgeIconRegularDuotone,
    "thin": EnvelopeBadgeIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopeBadgeIconLightSharp,
    "regular": EnvelopeBadgeIconRegularSharp,
    "solid": EnvelopeBadgeIconSolidSharp,
    "thin": EnvelopeBadgeIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeBadgeIconLightSharpDuotone,
    "regular": EnvelopeBadgeIconRegularSharpDuotone,
    "solid": EnvelopeBadgeIconSolidSharpDuotone,
    "thin": EnvelopeBadgeIconThinSharpDuotone,
  },
  "vellum": {
    "solid": EnvelopeBadgeIconSolidVellum,
  },
};

export const EnvelopeBadgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SitemapIconLight as SitemapIconLightClassic, SitemapIconRegular as SitemapIconRegularClassic, SitemapIconSolid as SitemapIconSolidClassic, SitemapIconThin as SitemapIconThinClassic } from "../static/classic/s.js";
import { SitemapIconDefault as SitemapIconDefaultDuotone, SitemapIconLight as SitemapIconLightDuotone, SitemapIconRegular as SitemapIconRegularDuotone, SitemapIconThin as SitemapIconThinDuotone } from "../static/duotone/s.js";
import { SitemapIconLight as SitemapIconLightSharp, SitemapIconRegular as SitemapIconRegularSharp, SitemapIconSolid as SitemapIconSolidSharp, SitemapIconThin as SitemapIconThinSharp } from "../static/sharp/s.js";
import { SitemapIconLight as SitemapIconLightSharpDuotone, SitemapIconRegular as SitemapIconRegularSharpDuotone, SitemapIconSolid as SitemapIconSolidSharpDuotone, SitemapIconThin as SitemapIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SitemapIconLightClassic,
    "regular": SitemapIconRegularClassic,
    "solid": SitemapIconSolidClassic,
    "thin": SitemapIconThinClassic,
  },
  "duotone": {
    "default": SitemapIconDefaultDuotone,
    "light": SitemapIconLightDuotone,
    "regular": SitemapIconRegularDuotone,
    "thin": SitemapIconThinDuotone,
  },
  "sharp": {
    "light": SitemapIconLightSharp,
    "regular": SitemapIconRegularSharp,
    "solid": SitemapIconSolidSharp,
    "thin": SitemapIconThinSharp,
  },
  "sharp-duotone": {
    "light": SitemapIconLightSharpDuotone,
    "regular": SitemapIconRegularSharpDuotone,
    "solid": SitemapIconSolidSharpDuotone,
    "thin": SitemapIconThinSharpDuotone,
  },
};

export const SitemapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

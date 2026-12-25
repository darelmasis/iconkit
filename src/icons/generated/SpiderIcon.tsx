import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpiderIconLight as SpiderIconLightClassic, SpiderIconRegular as SpiderIconRegularClassic, SpiderIconSolid as SpiderIconSolidClassic, SpiderIconThin as SpiderIconThinClassic } from "../static/classic/s.js";
import { SpiderIconDefault as SpiderIconDefaultDuotone, SpiderIconLight as SpiderIconLightDuotone, SpiderIconRegular as SpiderIconRegularDuotone, SpiderIconThin as SpiderIconThinDuotone } from "../static/duotone/s.js";
import { SpiderIconLight as SpiderIconLightSharp, SpiderIconRegular as SpiderIconRegularSharp, SpiderIconSolid as SpiderIconSolidSharp, SpiderIconThin as SpiderIconThinSharp } from "../static/sharp/s.js";
import { SpiderIconLight as SpiderIconLightSharpDuotone, SpiderIconRegular as SpiderIconRegularSharpDuotone, SpiderIconSolid as SpiderIconSolidSharpDuotone, SpiderIconThin as SpiderIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpiderIconLightClassic,
    "regular": SpiderIconRegularClassic,
    "solid": SpiderIconSolidClassic,
    "thin": SpiderIconThinClassic,
  },
  "duotone": {
    "default": SpiderIconDefaultDuotone,
    "light": SpiderIconLightDuotone,
    "regular": SpiderIconRegularDuotone,
    "thin": SpiderIconThinDuotone,
  },
  "sharp": {
    "light": SpiderIconLightSharp,
    "regular": SpiderIconRegularSharp,
    "solid": SpiderIconSolidSharp,
    "thin": SpiderIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpiderIconLightSharpDuotone,
    "regular": SpiderIconRegularSharpDuotone,
    "solid": SpiderIconSolidSharpDuotone,
    "thin": SpiderIconThinSharpDuotone,
  },
};

export const SpiderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

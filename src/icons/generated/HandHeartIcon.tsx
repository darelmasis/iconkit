import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHeartIconLight as HandHeartIconLightClassic, HandHeartIconRegular as HandHeartIconRegularClassic, HandHeartIconSolid as HandHeartIconSolidClassic, HandHeartIconThin as HandHeartIconThinClassic } from "../static/classic/h.js";
import { HandHeartIconDefault as HandHeartIconDefaultDuotone, HandHeartIconLight as HandHeartIconLightDuotone, HandHeartIconRegular as HandHeartIconRegularDuotone, HandHeartIconThin as HandHeartIconThinDuotone } from "../static/duotone/h.js";
import { HandHeartIconLight as HandHeartIconLightSharp, HandHeartIconRegular as HandHeartIconRegularSharp, HandHeartIconSolid as HandHeartIconSolidSharp, HandHeartIconThin as HandHeartIconThinSharp } from "../static/sharp/h.js";
import { HandHeartIconLight as HandHeartIconLightSharpDuotone, HandHeartIconRegular as HandHeartIconRegularSharpDuotone, HandHeartIconSolid as HandHeartIconSolidSharpDuotone, HandHeartIconThin as HandHeartIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHeartIconLightClassic,
    "regular": HandHeartIconRegularClassic,
    "solid": HandHeartIconSolidClassic,
    "thin": HandHeartIconThinClassic,
  },
  "duotone": {
    "default": HandHeartIconDefaultDuotone,
    "light": HandHeartIconLightDuotone,
    "regular": HandHeartIconRegularDuotone,
    "thin": HandHeartIconThinDuotone,
  },
  "sharp": {
    "light": HandHeartIconLightSharp,
    "regular": HandHeartIconRegularSharp,
    "solid": HandHeartIconSolidSharp,
    "thin": HandHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHeartIconLightSharpDuotone,
    "regular": HandHeartIconRegularSharpDuotone,
    "solid": HandHeartIconSolidSharpDuotone,
    "thin": HandHeartIconThinSharpDuotone,
  },
};

export const HandHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

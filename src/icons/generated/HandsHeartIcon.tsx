import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsHeartIconLight as HandsHeartIconLightClassic, HandsHeartIconRegular as HandsHeartIconRegularClassic, HandsHeartIconSolid as HandsHeartIconSolidClassic, HandsHeartIconThin as HandsHeartIconThinClassic } from "../static/classic/h.js";
import { HandsHeartIconDefault as HandsHeartIconDefaultDuotone, HandsHeartIconLight as HandsHeartIconLightDuotone, HandsHeartIconRegular as HandsHeartIconRegularDuotone, HandsHeartIconThin as HandsHeartIconThinDuotone } from "../static/duotone/h.js";
import { HandsHeartIconLight as HandsHeartIconLightSharp, HandsHeartIconRegular as HandsHeartIconRegularSharp, HandsHeartIconSolid as HandsHeartIconSolidSharp, HandsHeartIconThin as HandsHeartIconThinSharp } from "../static/sharp/h.js";
import { HandsHeartIconLight as HandsHeartIconLightSharpDuotone, HandsHeartIconRegular as HandsHeartIconRegularSharpDuotone, HandsHeartIconSolid as HandsHeartIconSolidSharpDuotone, HandsHeartIconThin as HandsHeartIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsHeartIconLightClassic,
    "regular": HandsHeartIconRegularClassic,
    "solid": HandsHeartIconSolidClassic,
    "thin": HandsHeartIconThinClassic,
  },
  "duotone": {
    "default": HandsHeartIconDefaultDuotone,
    "light": HandsHeartIconLightDuotone,
    "regular": HandsHeartIconRegularDuotone,
    "thin": HandsHeartIconThinDuotone,
  },
  "sharp": {
    "light": HandsHeartIconLightSharp,
    "regular": HandsHeartIconRegularSharp,
    "solid": HandsHeartIconSolidSharp,
    "thin": HandsHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsHeartIconLightSharpDuotone,
    "regular": HandsHeartIconRegularSharpDuotone,
    "solid": HandsHeartIconSolidSharpDuotone,
    "thin": HandsHeartIconThinSharpDuotone,
  },
};

export const HandsHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

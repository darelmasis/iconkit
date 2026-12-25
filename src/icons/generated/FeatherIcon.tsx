import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FeatherIconLight as FeatherIconLightClassic, FeatherIconRegular as FeatherIconRegularClassic, FeatherIconSolid as FeatherIconSolidClassic, FeatherIconThin as FeatherIconThinClassic } from "../static/classic/f.js";
import { FeatherIconDefault as FeatherIconDefaultDuotone, FeatherIconLight as FeatherIconLightDuotone, FeatherIconRegular as FeatherIconRegularDuotone, FeatherIconThin as FeatherIconThinDuotone } from "../static/duotone/f.js";
import { FeatherIconLight as FeatherIconLightSharp, FeatherIconRegular as FeatherIconRegularSharp, FeatherIconSolid as FeatherIconSolidSharp, FeatherIconThin as FeatherIconThinSharp } from "../static/sharp/f.js";
import { FeatherIconLight as FeatherIconLightSharpDuotone, FeatherIconRegular as FeatherIconRegularSharpDuotone, FeatherIconSolid as FeatherIconSolidSharpDuotone, FeatherIconThin as FeatherIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FeatherIconDuoSemibold as FeatherIconDuoSemiboldUtility, FeatherIconFillSemibold as FeatherIconFillSemiboldUtility, FeatherIconSemibold as FeatherIconSemiboldUtility } from "../static/utility/f.js";
import { FeatherIconSemibold as FeatherIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FeatherIconLightClassic,
    "regular": FeatherIconRegularClassic,
    "solid": FeatherIconSolidClassic,
    "thin": FeatherIconThinClassic,
  },
  "duotone": {
    "default": FeatherIconDefaultDuotone,
    "light": FeatherIconLightDuotone,
    "regular": FeatherIconRegularDuotone,
    "thin": FeatherIconThinDuotone,
  },
  "sharp": {
    "light": FeatherIconLightSharp,
    "regular": FeatherIconRegularSharp,
    "solid": FeatherIconSolidSharp,
    "thin": FeatherIconThinSharp,
  },
  "sharp-duotone": {
    "light": FeatherIconLightSharpDuotone,
    "regular": FeatherIconRegularSharpDuotone,
    "solid": FeatherIconSolidSharpDuotone,
    "thin": FeatherIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FeatherIconDuoSemiboldUtility,
    "fill-semibold": FeatherIconFillSemiboldUtility,
    "semibold": FeatherIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FeatherIconSemiboldWhiteboard,
  },
};

export const FeatherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

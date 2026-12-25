import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PoopIconLight as PoopIconLightClassic, PoopIconRegular as PoopIconRegularClassic, PoopIconSolid as PoopIconSolidClassic, PoopIconThin as PoopIconThinClassic } from "../static/classic/p.js";
import { PoopIconDefault as PoopIconDefaultDuotone, PoopIconLight as PoopIconLightDuotone, PoopIconRegular as PoopIconRegularDuotone, PoopIconThin as PoopIconThinDuotone } from "../static/duotone/p.js";
import { PoopIconLight as PoopIconLightSharp, PoopIconRegular as PoopIconRegularSharp, PoopIconSolid as PoopIconSolidSharp, PoopIconThin as PoopIconThinSharp } from "../static/sharp/p.js";
import { PoopIconLight as PoopIconLightSharpDuotone, PoopIconRegular as PoopIconRegularSharpDuotone, PoopIconSolid as PoopIconSolidSharpDuotone, PoopIconThin as PoopIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PoopIconDuoSemibold as PoopIconDuoSemiboldUtility, PoopIconFillSemibold as PoopIconFillSemiboldUtility, PoopIconSemibold as PoopIconSemiboldUtility } from "../static/utility/p.js";
import { PoopIconSemibold as PoopIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PoopIconLightClassic,
    "regular": PoopIconRegularClassic,
    "solid": PoopIconSolidClassic,
    "thin": PoopIconThinClassic,
  },
  "duotone": {
    "default": PoopIconDefaultDuotone,
    "light": PoopIconLightDuotone,
    "regular": PoopIconRegularDuotone,
    "thin": PoopIconThinDuotone,
  },
  "sharp": {
    "light": PoopIconLightSharp,
    "regular": PoopIconRegularSharp,
    "solid": PoopIconSolidSharp,
    "thin": PoopIconThinSharp,
  },
  "sharp-duotone": {
    "light": PoopIconLightSharpDuotone,
    "regular": PoopIconRegularSharpDuotone,
    "solid": PoopIconSolidSharpDuotone,
    "thin": PoopIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PoopIconDuoSemiboldUtility,
    "fill-semibold": PoopIconFillSemiboldUtility,
    "semibold": PoopIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PoopIconSemiboldWhiteboard,
  },
};

export const PoopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

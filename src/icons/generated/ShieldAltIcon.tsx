import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldAltIconLight as ShieldAltIconLightClassic, ShieldAltIconRegular as ShieldAltIconRegularClassic, ShieldAltIconSolid as ShieldAltIconSolidClassic, ShieldAltIconThin as ShieldAltIconThinClassic } from "../static/classic/s.js";
import { ShieldAltIconDefault as ShieldAltIconDefaultDuotone, ShieldAltIconLight as ShieldAltIconLightDuotone, ShieldAltIconRegular as ShieldAltIconRegularDuotone, ShieldAltIconThin as ShieldAltIconThinDuotone } from "../static/duotone/s.js";
import { ShieldAltIconDuoRegular as ShieldAltIconDuoRegularJelly, ShieldAltIconFillRegular as ShieldAltIconFillRegularJelly, ShieldAltIconRegular as ShieldAltIconRegularJelly } from "../static/jelly/s.js";
import { ShieldAltIconLight as ShieldAltIconLightSharp, ShieldAltIconRegular as ShieldAltIconRegularSharp, ShieldAltIconSolid as ShieldAltIconSolidSharp, ShieldAltIconThin as ShieldAltIconThinSharp } from "../static/sharp/s.js";
import { ShieldAltIconLight as ShieldAltIconLightSharpDuotone, ShieldAltIconRegular as ShieldAltIconRegularSharpDuotone, ShieldAltIconSolid as ShieldAltIconSolidSharpDuotone, ShieldAltIconThin as ShieldAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ShieldAltIconDuoSemibold as ShieldAltIconDuoSemiboldUtility, ShieldAltIconFillSemibold as ShieldAltIconFillSemiboldUtility, ShieldAltIconSemibold as ShieldAltIconSemiboldUtility } from "../static/utility/s.js";
import { ShieldAltIconSemibold as ShieldAltIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldAltIconLightClassic,
    "regular": ShieldAltIconRegularClassic,
    "solid": ShieldAltIconSolidClassic,
    "thin": ShieldAltIconThinClassic,
  },
  "duotone": {
    "default": ShieldAltIconDefaultDuotone,
    "light": ShieldAltIconLightDuotone,
    "regular": ShieldAltIconRegularDuotone,
    "thin": ShieldAltIconThinDuotone,
  },
  "jelly": {
    "duo-regular": ShieldAltIconDuoRegularJelly,
    "fill-regular": ShieldAltIconFillRegularJelly,
    "regular": ShieldAltIconRegularJelly,
  },
  "sharp": {
    "light": ShieldAltIconLightSharp,
    "regular": ShieldAltIconRegularSharp,
    "solid": ShieldAltIconSolidSharp,
    "thin": ShieldAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldAltIconLightSharpDuotone,
    "regular": ShieldAltIconRegularSharpDuotone,
    "solid": ShieldAltIconSolidSharpDuotone,
    "thin": ShieldAltIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ShieldAltIconDuoSemiboldUtility,
    "fill-semibold": ShieldAltIconFillSemiboldUtility,
    "semibold": ShieldAltIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ShieldAltIconSemiboldWhiteboard,
  },
};

export const ShieldAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassMinusIconLight as MagnifyingGlassMinusIconLightClassic, MagnifyingGlassMinusIconRegular as MagnifyingGlassMinusIconRegularClassic, MagnifyingGlassMinusIconSolid as MagnifyingGlassMinusIconSolidClassic, MagnifyingGlassMinusIconThin as MagnifyingGlassMinusIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassMinusIconDefault as MagnifyingGlassMinusIconDefaultDuotone, MagnifyingGlassMinusIconLight as MagnifyingGlassMinusIconLightDuotone, MagnifyingGlassMinusIconRegular as MagnifyingGlassMinusIconRegularDuotone, MagnifyingGlassMinusIconThin as MagnifyingGlassMinusIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassMinusIconDuoRegular as MagnifyingGlassMinusIconDuoRegularJelly, MagnifyingGlassMinusIconFillRegular as MagnifyingGlassMinusIconFillRegularJelly, MagnifyingGlassMinusIconRegular as MagnifyingGlassMinusIconRegularJelly } from "../static/jelly/m.js";
import { MagnifyingGlassMinusIconLight as MagnifyingGlassMinusIconLightSharp, MagnifyingGlassMinusIconRegular as MagnifyingGlassMinusIconRegularSharp, MagnifyingGlassMinusIconSolid as MagnifyingGlassMinusIconSolidSharp, MagnifyingGlassMinusIconThin as MagnifyingGlassMinusIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassMinusIconLight as MagnifyingGlassMinusIconLightSharpDuotone, MagnifyingGlassMinusIconRegular as MagnifyingGlassMinusIconRegularSharpDuotone, MagnifyingGlassMinusIconSolid as MagnifyingGlassMinusIconSolidSharpDuotone, MagnifyingGlassMinusIconThin as MagnifyingGlassMinusIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MagnifyingGlassMinusIconDuoSemibold as MagnifyingGlassMinusIconDuoSemiboldUtility, MagnifyingGlassMinusIconFillSemibold as MagnifyingGlassMinusIconFillSemiboldUtility, MagnifyingGlassMinusIconSemibold as MagnifyingGlassMinusIconSemiboldUtility } from "../static/utility/m.js";
import { MagnifyingGlassMinusIconSemibold as MagnifyingGlassMinusIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassMinusIconLightClassic,
    "regular": MagnifyingGlassMinusIconRegularClassic,
    "solid": MagnifyingGlassMinusIconSolidClassic,
    "thin": MagnifyingGlassMinusIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassMinusIconDefaultDuotone,
    "light": MagnifyingGlassMinusIconLightDuotone,
    "regular": MagnifyingGlassMinusIconRegularDuotone,
    "thin": MagnifyingGlassMinusIconThinDuotone,
  },
  "jelly": {
    "duo-regular": MagnifyingGlassMinusIconDuoRegularJelly,
    "fill-regular": MagnifyingGlassMinusIconFillRegularJelly,
    "regular": MagnifyingGlassMinusIconRegularJelly,
  },
  "sharp": {
    "light": MagnifyingGlassMinusIconLightSharp,
    "regular": MagnifyingGlassMinusIconRegularSharp,
    "solid": MagnifyingGlassMinusIconSolidSharp,
    "thin": MagnifyingGlassMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassMinusIconLightSharpDuotone,
    "regular": MagnifyingGlassMinusIconRegularSharpDuotone,
    "solid": MagnifyingGlassMinusIconSolidSharpDuotone,
    "thin": MagnifyingGlassMinusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": MagnifyingGlassMinusIconDuoSemiboldUtility,
    "fill-semibold": MagnifyingGlassMinusIconFillSemiboldUtility,
    "semibold": MagnifyingGlassMinusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": MagnifyingGlassMinusIconSemiboldWhiteboard,
  },
};

export const MagnifyingGlassMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

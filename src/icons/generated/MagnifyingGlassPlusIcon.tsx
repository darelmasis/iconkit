import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassPlusIconLight as MagnifyingGlassPlusIconLightClassic, MagnifyingGlassPlusIconRegular as MagnifyingGlassPlusIconRegularClassic, MagnifyingGlassPlusIconSolid as MagnifyingGlassPlusIconSolidClassic, MagnifyingGlassPlusIconThin as MagnifyingGlassPlusIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassPlusIconDefault as MagnifyingGlassPlusIconDefaultDuotone, MagnifyingGlassPlusIconLight as MagnifyingGlassPlusIconLightDuotone, MagnifyingGlassPlusIconRegular as MagnifyingGlassPlusIconRegularDuotone, MagnifyingGlassPlusIconThin as MagnifyingGlassPlusIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassPlusIconDuoRegular as MagnifyingGlassPlusIconDuoRegularJelly, MagnifyingGlassPlusIconFillRegular as MagnifyingGlassPlusIconFillRegularJelly, MagnifyingGlassPlusIconRegular as MagnifyingGlassPlusIconRegularJelly } from "../static/jelly/m.js";
import { MagnifyingGlassPlusIconLight as MagnifyingGlassPlusIconLightSharp, MagnifyingGlassPlusIconRegular as MagnifyingGlassPlusIconRegularSharp, MagnifyingGlassPlusIconSolid as MagnifyingGlassPlusIconSolidSharp, MagnifyingGlassPlusIconThin as MagnifyingGlassPlusIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassPlusIconLight as MagnifyingGlassPlusIconLightSharpDuotone, MagnifyingGlassPlusIconRegular as MagnifyingGlassPlusIconRegularSharpDuotone, MagnifyingGlassPlusIconSolid as MagnifyingGlassPlusIconSolidSharpDuotone, MagnifyingGlassPlusIconThin as MagnifyingGlassPlusIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MagnifyingGlassPlusIconDuoSemibold as MagnifyingGlassPlusIconDuoSemiboldUtility, MagnifyingGlassPlusIconFillSemibold as MagnifyingGlassPlusIconFillSemiboldUtility, MagnifyingGlassPlusIconSemibold as MagnifyingGlassPlusIconSemiboldUtility } from "../static/utility/m.js";
import { MagnifyingGlassPlusIconSemibold as MagnifyingGlassPlusIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassPlusIconLightClassic,
    "regular": MagnifyingGlassPlusIconRegularClassic,
    "solid": MagnifyingGlassPlusIconSolidClassic,
    "thin": MagnifyingGlassPlusIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassPlusIconDefaultDuotone,
    "light": MagnifyingGlassPlusIconLightDuotone,
    "regular": MagnifyingGlassPlusIconRegularDuotone,
    "thin": MagnifyingGlassPlusIconThinDuotone,
  },
  "jelly": {
    "duo-regular": MagnifyingGlassPlusIconDuoRegularJelly,
    "fill-regular": MagnifyingGlassPlusIconFillRegularJelly,
    "regular": MagnifyingGlassPlusIconRegularJelly,
  },
  "sharp": {
    "light": MagnifyingGlassPlusIconLightSharp,
    "regular": MagnifyingGlassPlusIconRegularSharp,
    "solid": MagnifyingGlassPlusIconSolidSharp,
    "thin": MagnifyingGlassPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassPlusIconLightSharpDuotone,
    "regular": MagnifyingGlassPlusIconRegularSharpDuotone,
    "solid": MagnifyingGlassPlusIconSolidSharpDuotone,
    "thin": MagnifyingGlassPlusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": MagnifyingGlassPlusIconDuoSemiboldUtility,
    "fill-semibold": MagnifyingGlassPlusIconFillSemiboldUtility,
    "semibold": MagnifyingGlassPlusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": MagnifyingGlassPlusIconSemiboldWhiteboard,
  },
};

export const MagnifyingGlassPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

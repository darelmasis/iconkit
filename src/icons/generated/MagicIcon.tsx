import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagicIconLight as MagicIconLightClassic, MagicIconRegular as MagicIconRegularClassic, MagicIconSolid as MagicIconSolidClassic, MagicIconThin as MagicIconThinClassic } from "../static/classic/m.js";
import { MagicIconDefault as MagicIconDefaultDuotone, MagicIconLight as MagicIconLightDuotone, MagicIconRegular as MagicIconRegularDuotone, MagicIconThin as MagicIconThinDuotone } from "../static/duotone/m.js";
import { MagicIconLight as MagicIconLightSharp, MagicIconRegular as MagicIconRegularSharp, MagicIconSolid as MagicIconSolidSharp, MagicIconThin as MagicIconThinSharp } from "../static/sharp/m.js";
import { MagicIconLight as MagicIconLightSharpDuotone, MagicIconRegular as MagicIconRegularSharpDuotone, MagicIconSolid as MagicIconSolidSharpDuotone, MagicIconThin as MagicIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MagicIconDuoRegular as MagicIconDuoRegularSlab, MagicIconPressDuoRegular as MagicIconPressDuoRegularSlab, MagicIconPressRegular as MagicIconPressRegularSlab, MagicIconRegular as MagicIconRegularSlab } from "../static/slab/m.js";
import { MagicIconDuoSemibold as MagicIconDuoSemiboldUtility, MagicIconFillSemibold as MagicIconFillSemiboldUtility, MagicIconSemibold as MagicIconSemiboldUtility } from "../static/utility/m.js";
import { MagicIconSemibold as MagicIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagicIconLightClassic,
    "regular": MagicIconRegularClassic,
    "solid": MagicIconSolidClassic,
    "thin": MagicIconThinClassic,
  },
  "duotone": {
    "default": MagicIconDefaultDuotone,
    "light": MagicIconLightDuotone,
    "regular": MagicIconRegularDuotone,
    "thin": MagicIconThinDuotone,
  },
  "sharp": {
    "light": MagicIconLightSharp,
    "regular": MagicIconRegularSharp,
    "solid": MagicIconSolidSharp,
    "thin": MagicIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagicIconLightSharpDuotone,
    "regular": MagicIconRegularSharpDuotone,
    "solid": MagicIconSolidSharpDuotone,
    "thin": MagicIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MagicIconDuoRegularSlab,
    "press-duo-regular": MagicIconPressDuoRegularSlab,
    "press-regular": MagicIconPressRegularSlab,
    "regular": MagicIconRegularSlab,
  },
  "utility": {
    "duo-semibold": MagicIconDuoSemiboldUtility,
    "fill-semibold": MagicIconFillSemiboldUtility,
    "semibold": MagicIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": MagicIconSemiboldWhiteboard,
  },
};

export const MagicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

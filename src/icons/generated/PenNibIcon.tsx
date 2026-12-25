import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenNibIconLight as PenNibIconLightClassic, PenNibIconRegular as PenNibIconRegularClassic, PenNibIconSolid as PenNibIconSolidClassic, PenNibIconThin as PenNibIconThinClassic } from "../static/classic/p.js";
import { PenNibIconDefault as PenNibIconDefaultDuotone, PenNibIconLight as PenNibIconLightDuotone, PenNibIconRegular as PenNibIconRegularDuotone, PenNibIconThin as PenNibIconThinDuotone } from "../static/duotone/p.js";
import { PenNibIconLight as PenNibIconLightSharp, PenNibIconRegular as PenNibIconRegularSharp, PenNibIconSolid as PenNibIconSolidSharp, PenNibIconThin as PenNibIconThinSharp } from "../static/sharp/p.js";
import { PenNibIconLight as PenNibIconLightSharpDuotone, PenNibIconRegular as PenNibIconRegularSharpDuotone, PenNibIconSolid as PenNibIconSolidSharpDuotone, PenNibIconThin as PenNibIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PenNibIconDuoSemibold as PenNibIconDuoSemiboldUtility, PenNibIconFillSemibold as PenNibIconFillSemiboldUtility, PenNibIconSemibold as PenNibIconSemiboldUtility } from "../static/utility/p.js";
import { PenNibIconSemibold as PenNibIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenNibIconLightClassic,
    "regular": PenNibIconRegularClassic,
    "solid": PenNibIconSolidClassic,
    "thin": PenNibIconThinClassic,
  },
  "duotone": {
    "default": PenNibIconDefaultDuotone,
    "light": PenNibIconLightDuotone,
    "regular": PenNibIconRegularDuotone,
    "thin": PenNibIconThinDuotone,
  },
  "sharp": {
    "light": PenNibIconLightSharp,
    "regular": PenNibIconRegularSharp,
    "solid": PenNibIconSolidSharp,
    "thin": PenNibIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenNibIconLightSharpDuotone,
    "regular": PenNibIconRegularSharpDuotone,
    "solid": PenNibIconSolidSharpDuotone,
    "thin": PenNibIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PenNibIconDuoSemiboldUtility,
    "fill-semibold": PenNibIconFillSemiboldUtility,
    "semibold": PenNibIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PenNibIconSemiboldWhiteboard,
  },
};

export const PenNibIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

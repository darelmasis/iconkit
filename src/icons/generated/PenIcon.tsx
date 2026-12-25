import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenIconLight as PenIconLightClassic, PenIconRegular as PenIconRegularClassic, PenIconSolid as PenIconSolidClassic, PenIconThin as PenIconThinClassic } from "../static/classic/p.js";
import { PenIconDefault as PenIconDefaultDuotone, PenIconLight as PenIconLightDuotone, PenIconRegular as PenIconRegularDuotone, PenIconThin as PenIconThinDuotone } from "../static/duotone/p.js";
import { PenIconLight as PenIconLightSharp, PenIconRegular as PenIconRegularSharp, PenIconSolid as PenIconSolidSharp, PenIconThin as PenIconThinSharp } from "../static/sharp/p.js";
import { PenIconLight as PenIconLightSharpDuotone, PenIconRegular as PenIconRegularSharpDuotone, PenIconSolid as PenIconSolidSharpDuotone, PenIconThin as PenIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PenIconLight as PenIconLightThumbprint } from "../static/thumbprint/p.js";
import { PenIconDuoSemibold as PenIconDuoSemiboldUtility, PenIconFillSemibold as PenIconFillSemiboldUtility, PenIconSemibold as PenIconSemiboldUtility } from "../static/utility/p.js";
import { PenIconSemibold as PenIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenIconLightClassic,
    "regular": PenIconRegularClassic,
    "solid": PenIconSolidClassic,
    "thin": PenIconThinClassic,
  },
  "duotone": {
    "default": PenIconDefaultDuotone,
    "light": PenIconLightDuotone,
    "regular": PenIconRegularDuotone,
    "thin": PenIconThinDuotone,
  },
  "sharp": {
    "light": PenIconLightSharp,
    "regular": PenIconRegularSharp,
    "solid": PenIconSolidSharp,
    "thin": PenIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenIconLightSharpDuotone,
    "regular": PenIconRegularSharpDuotone,
    "solid": PenIconSolidSharpDuotone,
    "thin": PenIconThinSharpDuotone,
  },
  "thumbprint": {
    "light": PenIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PenIconDuoSemiboldUtility,
    "fill-semibold": PenIconFillSemiboldUtility,
    "semibold": PenIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PenIconSemiboldWhiteboard,
  },
};

export const PenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenSlashIconLight as PenSlashIconLightClassic, PenSlashIconRegular as PenSlashIconRegularClassic, PenSlashIconSolid as PenSlashIconSolidClassic, PenSlashIconThin as PenSlashIconThinClassic } from "../static/classic/p.js";
import { PenSlashIconDefault as PenSlashIconDefaultDuotone, PenSlashIconLight as PenSlashIconLightDuotone, PenSlashIconRegular as PenSlashIconRegularDuotone, PenSlashIconThin as PenSlashIconThinDuotone } from "../static/duotone/p.js";
import { PenSlashIconLight as PenSlashIconLightSharp, PenSlashIconRegular as PenSlashIconRegularSharp, PenSlashIconSolid as PenSlashIconSolidSharp, PenSlashIconThin as PenSlashIconThinSharp } from "../static/sharp/p.js";
import { PenSlashIconLight as PenSlashIconLightSharpDuotone, PenSlashIconRegular as PenSlashIconRegularSharpDuotone, PenSlashIconSolid as PenSlashIconSolidSharpDuotone, PenSlashIconThin as PenSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PenSlashIconDuoSemibold as PenSlashIconDuoSemiboldUtility, PenSlashIconFillSemibold as PenSlashIconFillSemiboldUtility, PenSlashIconSemibold as PenSlashIconSemiboldUtility } from "../static/utility/p.js";
import { PenSlashIconSemibold as PenSlashIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenSlashIconLightClassic,
    "regular": PenSlashIconRegularClassic,
    "solid": PenSlashIconSolidClassic,
    "thin": PenSlashIconThinClassic,
  },
  "duotone": {
    "default": PenSlashIconDefaultDuotone,
    "light": PenSlashIconLightDuotone,
    "regular": PenSlashIconRegularDuotone,
    "thin": PenSlashIconThinDuotone,
  },
  "sharp": {
    "light": PenSlashIconLightSharp,
    "regular": PenSlashIconRegularSharp,
    "solid": PenSlashIconSolidSharp,
    "thin": PenSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenSlashIconLightSharpDuotone,
    "regular": PenSlashIconRegularSharpDuotone,
    "solid": PenSlashIconSolidSharpDuotone,
    "thin": PenSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PenSlashIconDuoSemiboldUtility,
    "fill-semibold": PenSlashIconFillSemiboldUtility,
    "semibold": PenSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PenSlashIconSemiboldWhiteboard,
  },
};

export const PenSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

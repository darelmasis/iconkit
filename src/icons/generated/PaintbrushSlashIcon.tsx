import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaintbrushSlashIconLight as PaintbrushSlashIconLightClassic, PaintbrushSlashIconRegular as PaintbrushSlashIconRegularClassic, PaintbrushSlashIconSolid as PaintbrushSlashIconSolidClassic, PaintbrushSlashIconThin as PaintbrushSlashIconThinClassic } from "../static/classic/p.js";
import { PaintbrushSlashIconDefault as PaintbrushSlashIconDefaultDuotone, PaintbrushSlashIconLight as PaintbrushSlashIconLightDuotone, PaintbrushSlashIconRegular as PaintbrushSlashIconRegularDuotone, PaintbrushSlashIconThin as PaintbrushSlashIconThinDuotone } from "../static/duotone/p.js";
import { PaintbrushSlashIconLight as PaintbrushSlashIconLightSharp, PaintbrushSlashIconRegular as PaintbrushSlashIconRegularSharp, PaintbrushSlashIconSolid as PaintbrushSlashIconSolidSharp, PaintbrushSlashIconThin as PaintbrushSlashIconThinSharp } from "../static/sharp/p.js";
import { PaintbrushSlashIconLight as PaintbrushSlashIconLightSharpDuotone, PaintbrushSlashIconRegular as PaintbrushSlashIconRegularSharpDuotone, PaintbrushSlashIconSolid as PaintbrushSlashIconSolidSharpDuotone, PaintbrushSlashIconThin as PaintbrushSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PaintbrushSlashIconDuoSemibold as PaintbrushSlashIconDuoSemiboldUtility, PaintbrushSlashIconFillSemibold as PaintbrushSlashIconFillSemiboldUtility, PaintbrushSlashIconSemibold as PaintbrushSlashIconSemiboldUtility } from "../static/utility/p.js";
import { PaintbrushSlashIconSemibold as PaintbrushSlashIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PaintbrushSlashIconLightClassic,
    "regular": PaintbrushSlashIconRegularClassic,
    "solid": PaintbrushSlashIconSolidClassic,
    "thin": PaintbrushSlashIconThinClassic,
  },
  "duotone": {
    "default": PaintbrushSlashIconDefaultDuotone,
    "light": PaintbrushSlashIconLightDuotone,
    "regular": PaintbrushSlashIconRegularDuotone,
    "thin": PaintbrushSlashIconThinDuotone,
  },
  "sharp": {
    "light": PaintbrushSlashIconLightSharp,
    "regular": PaintbrushSlashIconRegularSharp,
    "solid": PaintbrushSlashIconSolidSharp,
    "thin": PaintbrushSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaintbrushSlashIconLightSharpDuotone,
    "regular": PaintbrushSlashIconRegularSharpDuotone,
    "solid": PaintbrushSlashIconSolidSharpDuotone,
    "thin": PaintbrushSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PaintbrushSlashIconDuoSemiboldUtility,
    "fill-semibold": PaintbrushSlashIconFillSemiboldUtility,
    "semibold": PaintbrushSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PaintbrushSlashIconSemiboldWhiteboard,
  },
};

export const PaintbrushSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

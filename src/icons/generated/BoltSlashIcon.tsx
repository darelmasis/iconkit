import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoltSlashIconLight as BoltSlashIconLightClassic, BoltSlashIconRegular as BoltSlashIconRegularClassic, BoltSlashIconSolid as BoltSlashIconSolidClassic, BoltSlashIconThin as BoltSlashIconThinClassic } from "../static/classic/b.js";
import { BoltSlashIconDefault as BoltSlashIconDefaultDuotone, BoltSlashIconLight as BoltSlashIconLightDuotone, BoltSlashIconRegular as BoltSlashIconRegularDuotone, BoltSlashIconThin as BoltSlashIconThinDuotone } from "../static/duotone/b.js";
import { BoltSlashIconLight as BoltSlashIconLightSharp, BoltSlashIconRegular as BoltSlashIconRegularSharp, BoltSlashIconSolid as BoltSlashIconSolidSharp, BoltSlashIconThin as BoltSlashIconThinSharp } from "../static/sharp/b.js";
import { BoltSlashIconLight as BoltSlashIconLightSharpDuotone, BoltSlashIconRegular as BoltSlashIconRegularSharpDuotone, BoltSlashIconSolid as BoltSlashIconSolidSharpDuotone, BoltSlashIconThin as BoltSlashIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BoltSlashIconDuoSemibold as BoltSlashIconDuoSemiboldUtility, BoltSlashIconFillSemibold as BoltSlashIconFillSemiboldUtility, BoltSlashIconSemibold as BoltSlashIconSemiboldUtility } from "../static/utility/b.js";
import { BoltSlashIconSemibold as BoltSlashIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoltSlashIconLightClassic,
    "regular": BoltSlashIconRegularClassic,
    "solid": BoltSlashIconSolidClassic,
    "thin": BoltSlashIconThinClassic,
  },
  "duotone": {
    "default": BoltSlashIconDefaultDuotone,
    "light": BoltSlashIconLightDuotone,
    "regular": BoltSlashIconRegularDuotone,
    "thin": BoltSlashIconThinDuotone,
  },
  "sharp": {
    "light": BoltSlashIconLightSharp,
    "regular": BoltSlashIconRegularSharp,
    "solid": BoltSlashIconSolidSharp,
    "thin": BoltSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoltSlashIconLightSharpDuotone,
    "regular": BoltSlashIconRegularSharpDuotone,
    "solid": BoltSlashIconSolidSharpDuotone,
    "thin": BoltSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": BoltSlashIconDuoSemiboldUtility,
    "fill-semibold": BoltSlashIconFillSemiboldUtility,
    "semibold": BoltSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BoltSlashIconSemiboldWhiteboard,
  },
};

export const BoltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

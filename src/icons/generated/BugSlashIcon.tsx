import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BugSlashIconLight as BugSlashIconLightClassic, BugSlashIconRegular as BugSlashIconRegularClassic, BugSlashIconSolid as BugSlashIconSolidClassic, BugSlashIconThin as BugSlashIconThinClassic } from "../static/classic/b.js";
import { BugSlashIconDefault as BugSlashIconDefaultDuotone, BugSlashIconLight as BugSlashIconLightDuotone, BugSlashIconRegular as BugSlashIconRegularDuotone, BugSlashIconThin as BugSlashIconThinDuotone } from "../static/duotone/b.js";
import { BugSlashIconLight as BugSlashIconLightSharp, BugSlashIconRegular as BugSlashIconRegularSharp, BugSlashIconSolid as BugSlashIconSolidSharp, BugSlashIconThin as BugSlashIconThinSharp } from "../static/sharp/b.js";
import { BugSlashIconLight as BugSlashIconLightSharpDuotone, BugSlashIconRegular as BugSlashIconRegularSharpDuotone, BugSlashIconSolid as BugSlashIconSolidSharpDuotone, BugSlashIconThin as BugSlashIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BugSlashIconDuoSemibold as BugSlashIconDuoSemiboldUtility, BugSlashIconFillSemibold as BugSlashIconFillSemiboldUtility, BugSlashIconSemibold as BugSlashIconSemiboldUtility } from "../static/utility/b.js";
import { BugSlashIconSemibold as BugSlashIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BugSlashIconLightClassic,
    "regular": BugSlashIconRegularClassic,
    "solid": BugSlashIconSolidClassic,
    "thin": BugSlashIconThinClassic,
  },
  "duotone": {
    "default": BugSlashIconDefaultDuotone,
    "light": BugSlashIconLightDuotone,
    "regular": BugSlashIconRegularDuotone,
    "thin": BugSlashIconThinDuotone,
  },
  "sharp": {
    "light": BugSlashIconLightSharp,
    "regular": BugSlashIconRegularSharp,
    "solid": BugSlashIconSolidSharp,
    "thin": BugSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": BugSlashIconLightSharpDuotone,
    "regular": BugSlashIconRegularSharpDuotone,
    "solid": BugSlashIconSolidSharpDuotone,
    "thin": BugSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": BugSlashIconDuoSemiboldUtility,
    "fill-semibold": BugSlashIconFillSemiboldUtility,
    "semibold": BugSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BugSlashIconSemiboldWhiteboard,
  },
};

export const BugSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

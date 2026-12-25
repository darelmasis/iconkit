import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SchoolUnlockIconLight as SchoolUnlockIconLightClassic, SchoolUnlockIconRegular as SchoolUnlockIconRegularClassic, SchoolUnlockIconSolid as SchoolUnlockIconSolidClassic, SchoolUnlockIconThin as SchoolUnlockIconThinClassic } from "../static/classic/s.js";
import { SchoolUnlockIconDefault as SchoolUnlockIconDefaultDuotone, SchoolUnlockIconLight as SchoolUnlockIconLightDuotone, SchoolUnlockIconRegular as SchoolUnlockIconRegularDuotone, SchoolUnlockIconThin as SchoolUnlockIconThinDuotone } from "../static/duotone/s.js";
import { SchoolUnlockIconLight as SchoolUnlockIconLightSharp, SchoolUnlockIconRegular as SchoolUnlockIconRegularSharp, SchoolUnlockIconSolid as SchoolUnlockIconSolidSharp, SchoolUnlockIconThin as SchoolUnlockIconThinSharp } from "../static/sharp/s.js";
import { SchoolUnlockIconLight as SchoolUnlockIconLightSharpDuotone, SchoolUnlockIconRegular as SchoolUnlockIconRegularSharpDuotone, SchoolUnlockIconSolid as SchoolUnlockIconSolidSharpDuotone, SchoolUnlockIconThin as SchoolUnlockIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SchoolUnlockIconLightClassic,
    "regular": SchoolUnlockIconRegularClassic,
    "solid": SchoolUnlockIconSolidClassic,
    "thin": SchoolUnlockIconThinClassic,
  },
  "duotone": {
    "default": SchoolUnlockIconDefaultDuotone,
    "light": SchoolUnlockIconLightDuotone,
    "regular": SchoolUnlockIconRegularDuotone,
    "thin": SchoolUnlockIconThinDuotone,
  },
  "sharp": {
    "light": SchoolUnlockIconLightSharp,
    "regular": SchoolUnlockIconRegularSharp,
    "solid": SchoolUnlockIconSolidSharp,
    "thin": SchoolUnlockIconThinSharp,
  },
  "sharp-duotone": {
    "light": SchoolUnlockIconLightSharpDuotone,
    "regular": SchoolUnlockIconRegularSharpDuotone,
    "solid": SchoolUnlockIconSolidSharpDuotone,
    "thin": SchoolUnlockIconThinSharpDuotone,
  },
};

export const SchoolUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

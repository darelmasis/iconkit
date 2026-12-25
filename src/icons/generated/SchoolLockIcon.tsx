import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SchoolLockIconLight as SchoolLockIconLightClassic, SchoolLockIconRegular as SchoolLockIconRegularClassic, SchoolLockIconSolid as SchoolLockIconSolidClassic, SchoolLockIconThin as SchoolLockIconThinClassic } from "../static/classic/s.js";
import { SchoolLockIconDefault as SchoolLockIconDefaultDuotone, SchoolLockIconLight as SchoolLockIconLightDuotone, SchoolLockIconRegular as SchoolLockIconRegularDuotone, SchoolLockIconThin as SchoolLockIconThinDuotone } from "../static/duotone/s.js";
import { SchoolLockIconLight as SchoolLockIconLightSharp, SchoolLockIconRegular as SchoolLockIconRegularSharp, SchoolLockIconSolid as SchoolLockIconSolidSharp, SchoolLockIconThin as SchoolLockIconThinSharp } from "../static/sharp/s.js";
import { SchoolLockIconLight as SchoolLockIconLightSharpDuotone, SchoolLockIconRegular as SchoolLockIconRegularSharpDuotone, SchoolLockIconSolid as SchoolLockIconSolidSharpDuotone, SchoolLockIconThin as SchoolLockIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SchoolLockIconLightClassic,
    "regular": SchoolLockIconRegularClassic,
    "solid": SchoolLockIconSolidClassic,
    "thin": SchoolLockIconThinClassic,
  },
  "duotone": {
    "default": SchoolLockIconDefaultDuotone,
    "light": SchoolLockIconLightDuotone,
    "regular": SchoolLockIconRegularDuotone,
    "thin": SchoolLockIconThinDuotone,
  },
  "sharp": {
    "light": SchoolLockIconLightSharp,
    "regular": SchoolLockIconRegularSharp,
    "solid": SchoolLockIconSolidSharp,
    "thin": SchoolLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": SchoolLockIconLightSharpDuotone,
    "regular": SchoolLockIconRegularSharpDuotone,
    "solid": SchoolLockIconSolidSharpDuotone,
    "thin": SchoolLockIconThinSharpDuotone,
  },
};

export const SchoolLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

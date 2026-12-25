import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LockAltIconLight as LockAltIconLightClassic, LockAltIconRegular as LockAltIconRegularClassic, LockAltIconSolid as LockAltIconSolidClassic, LockAltIconThin as LockAltIconThinClassic } from "../static/classic/l.js";
import { LockAltIconDefault as LockAltIconDefaultDuotone, LockAltIconLight as LockAltIconLightDuotone, LockAltIconRegular as LockAltIconRegularDuotone, LockAltIconThin as LockAltIconThinDuotone } from "../static/duotone/l.js";
import { LockAltIconLight as LockAltIconLightSharp, LockAltIconRegular as LockAltIconRegularSharp, LockAltIconSolid as LockAltIconSolidSharp, LockAltIconThin as LockAltIconThinSharp } from "../static/sharp/l.js";
import { LockAltIconLight as LockAltIconLightSharpDuotone, LockAltIconRegular as LockAltIconRegularSharpDuotone, LockAltIconSolid as LockAltIconSolidSharpDuotone, LockAltIconThin as LockAltIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LockAltIconLightClassic,
    "regular": LockAltIconRegularClassic,
    "solid": LockAltIconSolidClassic,
    "thin": LockAltIconThinClassic,
  },
  "duotone": {
    "default": LockAltIconDefaultDuotone,
    "light": LockAltIconLightDuotone,
    "regular": LockAltIconRegularDuotone,
    "thin": LockAltIconThinDuotone,
  },
  "sharp": {
    "light": LockAltIconLightSharp,
    "regular": LockAltIconRegularSharp,
    "solid": LockAltIconSolidSharp,
    "thin": LockAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": LockAltIconLightSharpDuotone,
    "regular": LockAltIconRegularSharpDuotone,
    "solid": LockAltIconSolidSharpDuotone,
    "thin": LockAltIconThinSharpDuotone,
  },
};

export const LockAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

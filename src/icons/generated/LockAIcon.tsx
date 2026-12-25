import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LockAIconLight as LockAIconLightClassic, LockAIconRegular as LockAIconRegularClassic, LockAIconSolid as LockAIconSolidClassic, LockAIconThin as LockAIconThinClassic } from "../static/classic/l.js";
import { LockAIconDefault as LockAIconDefaultDuotone, LockAIconLight as LockAIconLightDuotone, LockAIconRegular as LockAIconRegularDuotone, LockAIconThin as LockAIconThinDuotone } from "../static/duotone/l.js";
import { LockAIconLight as LockAIconLightSharp, LockAIconRegular as LockAIconRegularSharp, LockAIconSolid as LockAIconSolidSharp, LockAIconThin as LockAIconThinSharp } from "../static/sharp/l.js";
import { LockAIconLight as LockAIconLightSharpDuotone, LockAIconRegular as LockAIconRegularSharpDuotone, LockAIconSolid as LockAIconSolidSharpDuotone, LockAIconThin as LockAIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LockAIconLightClassic,
    "regular": LockAIconRegularClassic,
    "solid": LockAIconSolidClassic,
    "thin": LockAIconThinClassic,
  },
  "duotone": {
    "default": LockAIconDefaultDuotone,
    "light": LockAIconLightDuotone,
    "regular": LockAIconRegularDuotone,
    "thin": LockAIconThinDuotone,
  },
  "sharp": {
    "light": LockAIconLightSharp,
    "regular": LockAIconRegularSharp,
    "solid": LockAIconSolidSharp,
    "thin": LockAIconThinSharp,
  },
  "sharp-duotone": {
    "light": LockAIconLightSharpDuotone,
    "regular": LockAIconRegularSharpDuotone,
    "solid": LockAIconSolidSharpDuotone,
    "thin": LockAIconThinSharpDuotone,
  },
};

export const LockAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AnchorLockIconLight as AnchorLockIconLightClassic, AnchorLockIconRegular as AnchorLockIconRegularClassic, AnchorLockIconSolid as AnchorLockIconSolidClassic, AnchorLockIconThin as AnchorLockIconThinClassic } from "../static/classic/a.js";
import { AnchorLockIconDefault as AnchorLockIconDefaultDuotone, AnchorLockIconLight as AnchorLockIconLightDuotone, AnchorLockIconRegular as AnchorLockIconRegularDuotone, AnchorLockIconThin as AnchorLockIconThinDuotone } from "../static/duotone/a.js";
import { AnchorLockIconLight as AnchorLockIconLightSharp, AnchorLockIconRegular as AnchorLockIconRegularSharp, AnchorLockIconSolid as AnchorLockIconSolidSharp, AnchorLockIconThin as AnchorLockIconThinSharp } from "../static/sharp/a.js";
import { AnchorLockIconLight as AnchorLockIconLightSharpDuotone, AnchorLockIconRegular as AnchorLockIconRegularSharpDuotone, AnchorLockIconSolid as AnchorLockIconSolidSharpDuotone, AnchorLockIconThin as AnchorLockIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AnchorLockIconLightClassic,
    "regular": AnchorLockIconRegularClassic,
    "solid": AnchorLockIconSolidClassic,
    "thin": AnchorLockIconThinClassic,
  },
  "duotone": {
    "default": AnchorLockIconDefaultDuotone,
    "light": AnchorLockIconLightDuotone,
    "regular": AnchorLockIconRegularDuotone,
    "thin": AnchorLockIconThinDuotone,
  },
  "sharp": {
    "light": AnchorLockIconLightSharp,
    "regular": AnchorLockIconRegularSharp,
    "solid": AnchorLockIconSolidSharp,
    "thin": AnchorLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": AnchorLockIconLightSharpDuotone,
    "regular": AnchorLockIconRegularSharpDuotone,
    "solid": AnchorLockIconSolidSharpDuotone,
    "thin": AnchorLockIconThinSharpDuotone,
  },
};

export const AnchorLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

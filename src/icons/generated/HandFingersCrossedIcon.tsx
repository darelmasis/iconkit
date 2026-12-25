import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandFingersCrossedIconLight as HandFingersCrossedIconLightClassic, HandFingersCrossedIconRegular as HandFingersCrossedIconRegularClassic, HandFingersCrossedIconSolid as HandFingersCrossedIconSolidClassic, HandFingersCrossedIconThin as HandFingersCrossedIconThinClassic } from "../static/classic/h.js";
import { HandFingersCrossedIconDefault as HandFingersCrossedIconDefaultDuotone, HandFingersCrossedIconLight as HandFingersCrossedIconLightDuotone, HandFingersCrossedIconRegular as HandFingersCrossedIconRegularDuotone, HandFingersCrossedIconThin as HandFingersCrossedIconThinDuotone } from "../static/duotone/h.js";
import { HandFingersCrossedIconLight as HandFingersCrossedIconLightSharp, HandFingersCrossedIconRegular as HandFingersCrossedIconRegularSharp, HandFingersCrossedIconSolid as HandFingersCrossedIconSolidSharp, HandFingersCrossedIconThin as HandFingersCrossedIconThinSharp } from "../static/sharp/h.js";
import { HandFingersCrossedIconLight as HandFingersCrossedIconLightSharpDuotone, HandFingersCrossedIconRegular as HandFingersCrossedIconRegularSharpDuotone, HandFingersCrossedIconSolid as HandFingersCrossedIconSolidSharpDuotone, HandFingersCrossedIconThin as HandFingersCrossedIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandFingersCrossedIconLightClassic,
    "regular": HandFingersCrossedIconRegularClassic,
    "solid": HandFingersCrossedIconSolidClassic,
    "thin": HandFingersCrossedIconThinClassic,
  },
  "duotone": {
    "default": HandFingersCrossedIconDefaultDuotone,
    "light": HandFingersCrossedIconLightDuotone,
    "regular": HandFingersCrossedIconRegularDuotone,
    "thin": HandFingersCrossedIconThinDuotone,
  },
  "sharp": {
    "light": HandFingersCrossedIconLightSharp,
    "regular": HandFingersCrossedIconRegularSharp,
    "solid": HandFingersCrossedIconSolidSharp,
    "thin": HandFingersCrossedIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandFingersCrossedIconLightSharpDuotone,
    "regular": HandFingersCrossedIconRegularSharpDuotone,
    "solid": HandFingersCrossedIconSolidSharpDuotone,
    "thin": HandFingersCrossedIconThinSharpDuotone,
  },
};

export const HandFingersCrossedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

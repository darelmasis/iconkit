import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CapsuleIconLight as CapsuleIconLightClassic, CapsuleIconRegular as CapsuleIconRegularClassic, CapsuleIconSolid as CapsuleIconSolidClassic, CapsuleIconThin as CapsuleIconThinClassic } from "../static/classic/c.js";
import { CapsuleIconDefault as CapsuleIconDefaultDuotone, CapsuleIconLight as CapsuleIconLightDuotone, CapsuleIconRegular as CapsuleIconRegularDuotone, CapsuleIconThin as CapsuleIconThinDuotone } from "../static/duotone/c.js";
import { CapsuleIconLight as CapsuleIconLightSharp, CapsuleIconRegular as CapsuleIconRegularSharp, CapsuleIconSolid as CapsuleIconSolidSharp, CapsuleIconThin as CapsuleIconThinSharp } from "../static/sharp/c.js";
import { CapsuleIconLight as CapsuleIconLightSharpDuotone, CapsuleIconRegular as CapsuleIconRegularSharpDuotone, CapsuleIconSolid as CapsuleIconSolidSharpDuotone, CapsuleIconThin as CapsuleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CapsuleIconLightClassic,
    "regular": CapsuleIconRegularClassic,
    "solid": CapsuleIconSolidClassic,
    "thin": CapsuleIconThinClassic,
  },
  "duotone": {
    "default": CapsuleIconDefaultDuotone,
    "light": CapsuleIconLightDuotone,
    "regular": CapsuleIconRegularDuotone,
    "thin": CapsuleIconThinDuotone,
  },
  "sharp": {
    "light": CapsuleIconLightSharp,
    "regular": CapsuleIconRegularSharp,
    "solid": CapsuleIconSolidSharp,
    "thin": CapsuleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CapsuleIconLightSharpDuotone,
    "regular": CapsuleIconRegularSharpDuotone,
    "solid": CapsuleIconSolidSharpDuotone,
    "thin": CapsuleIconThinSharpDuotone,
  },
};

export const CapsuleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

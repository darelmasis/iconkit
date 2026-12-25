import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CamcorderIconLight as CamcorderIconLightClassic, CamcorderIconRegular as CamcorderIconRegularClassic, CamcorderIconSolid as CamcorderIconSolidClassic, CamcorderIconThin as CamcorderIconThinClassic } from "../static/classic/c.js";
import { CamcorderIconDefault as CamcorderIconDefaultDuotone, CamcorderIconLight as CamcorderIconLightDuotone, CamcorderIconRegular as CamcorderIconRegularDuotone, CamcorderIconThin as CamcorderIconThinDuotone } from "../static/duotone/c.js";
import { CamcorderIconLight as CamcorderIconLightSharp, CamcorderIconRegular as CamcorderIconRegularSharp, CamcorderIconSolid as CamcorderIconSolidSharp, CamcorderIconThin as CamcorderIconThinSharp } from "../static/sharp/c.js";
import { CamcorderIconLight as CamcorderIconLightSharpDuotone, CamcorderIconRegular as CamcorderIconRegularSharpDuotone, CamcorderIconSolid as CamcorderIconSolidSharpDuotone, CamcorderIconThin as CamcorderIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CamcorderIconLightClassic,
    "regular": CamcorderIconRegularClassic,
    "solid": CamcorderIconSolidClassic,
    "thin": CamcorderIconThinClassic,
  },
  "duotone": {
    "default": CamcorderIconDefaultDuotone,
    "light": CamcorderIconLightDuotone,
    "regular": CamcorderIconRegularDuotone,
    "thin": CamcorderIconThinDuotone,
  },
  "sharp": {
    "light": CamcorderIconLightSharp,
    "regular": CamcorderIconRegularSharp,
    "solid": CamcorderIconSolidSharp,
    "thin": CamcorderIconThinSharp,
  },
  "sharp-duotone": {
    "light": CamcorderIconLightSharpDuotone,
    "regular": CamcorderIconRegularSharpDuotone,
    "solid": CamcorderIconSolidSharpDuotone,
    "thin": CamcorderIconThinSharpDuotone,
  },
};

export const CamcorderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

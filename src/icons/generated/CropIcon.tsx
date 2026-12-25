import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CropIconLight as CropIconLightClassic, CropIconRegular as CropIconRegularClassic, CropIconSolid as CropIconSolidClassic, CropIconThin as CropIconThinClassic } from "../static/classic/c.js";
import { CropIconDefault as CropIconDefaultDuotone, CropIconLight as CropIconLightDuotone, CropIconRegular as CropIconRegularDuotone, CropIconThin as CropIconThinDuotone } from "../static/duotone/c.js";
import { CropIconLight as CropIconLightSharp, CropIconRegular as CropIconRegularSharp, CropIconSolid as CropIconSolidSharp, CropIconThin as CropIconThinSharp } from "../static/sharp/c.js";
import { CropIconLight as CropIconLightSharpDuotone, CropIconRegular as CropIconRegularSharpDuotone, CropIconSolid as CropIconSolidSharpDuotone, CropIconThin as CropIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CropIconLightClassic,
    "regular": CropIconRegularClassic,
    "solid": CropIconSolidClassic,
    "thin": CropIconThinClassic,
  },
  "duotone": {
    "default": CropIconDefaultDuotone,
    "light": CropIconLightDuotone,
    "regular": CropIconRegularDuotone,
    "thin": CropIconThinDuotone,
  },
  "sharp": {
    "light": CropIconLightSharp,
    "regular": CropIconRegularSharp,
    "solid": CropIconSolidSharp,
    "thin": CropIconThinSharp,
  },
  "sharp-duotone": {
    "light": CropIconLightSharpDuotone,
    "regular": CropIconRegularSharpDuotone,
    "solid": CropIconSolidSharpDuotone,
    "thin": CropIconThinSharpDuotone,
  },
};

export const CropIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

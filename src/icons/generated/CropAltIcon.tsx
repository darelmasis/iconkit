import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CropAltIconLight as CropAltIconLightClassic, CropAltIconRegular as CropAltIconRegularClassic, CropAltIconSolid as CropAltIconSolidClassic, CropAltIconThin as CropAltIconThinClassic } from "../static/classic/c.js";
import { CropAltIconDefault as CropAltIconDefaultDuotone, CropAltIconLight as CropAltIconLightDuotone, CropAltIconRegular as CropAltIconRegularDuotone, CropAltIconThin as CropAltIconThinDuotone } from "../static/duotone/c.js";
import { CropAltIconLight as CropAltIconLightSharp, CropAltIconRegular as CropAltIconRegularSharp, CropAltIconSolid as CropAltIconSolidSharp, CropAltIconThin as CropAltIconThinSharp } from "../static/sharp/c.js";
import { CropAltIconLight as CropAltIconLightSharpDuotone, CropAltIconRegular as CropAltIconRegularSharpDuotone, CropAltIconSolid as CropAltIconSolidSharpDuotone, CropAltIconThin as CropAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CropAltIconLightClassic,
    "regular": CropAltIconRegularClassic,
    "solid": CropAltIconSolidClassic,
    "thin": CropAltIconThinClassic,
  },
  "duotone": {
    "default": CropAltIconDefaultDuotone,
    "light": CropAltIconLightDuotone,
    "regular": CropAltIconRegularDuotone,
    "thin": CropAltIconThinDuotone,
  },
  "sharp": {
    "light": CropAltIconLightSharp,
    "regular": CropAltIconRegularSharp,
    "solid": CropAltIconSolidSharp,
    "thin": CropAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CropAltIconLightSharpDuotone,
    "regular": CropAltIconRegularSharpDuotone,
    "solid": CropAltIconSolidSharpDuotone,
    "thin": CropAltIconThinSharpDuotone,
  },
};

export const CropAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

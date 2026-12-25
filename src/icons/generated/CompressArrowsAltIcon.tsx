import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CompressArrowsAltIconLight as CompressArrowsAltIconLightClassic, CompressArrowsAltIconRegular as CompressArrowsAltIconRegularClassic, CompressArrowsAltIconSolid as CompressArrowsAltIconSolidClassic, CompressArrowsAltIconThin as CompressArrowsAltIconThinClassic } from "../static/classic/c.js";
import { CompressArrowsAltIconDefault as CompressArrowsAltIconDefaultDuotone, CompressArrowsAltIconLight as CompressArrowsAltIconLightDuotone, CompressArrowsAltIconRegular as CompressArrowsAltIconRegularDuotone, CompressArrowsAltIconThin as CompressArrowsAltIconThinDuotone } from "../static/duotone/c.js";
import { CompressArrowsAltIconLight as CompressArrowsAltIconLightSharp, CompressArrowsAltIconRegular as CompressArrowsAltIconRegularSharp, CompressArrowsAltIconSolid as CompressArrowsAltIconSolidSharp, CompressArrowsAltIconThin as CompressArrowsAltIconThinSharp } from "../static/sharp/c.js";
import { CompressArrowsAltIconLight as CompressArrowsAltIconLightSharpDuotone, CompressArrowsAltIconRegular as CompressArrowsAltIconRegularSharpDuotone, CompressArrowsAltIconSolid as CompressArrowsAltIconSolidSharpDuotone, CompressArrowsAltIconThin as CompressArrowsAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CompressArrowsAltIconLightClassic,
    "regular": CompressArrowsAltIconRegularClassic,
    "solid": CompressArrowsAltIconSolidClassic,
    "thin": CompressArrowsAltIconThinClassic,
  },
  "duotone": {
    "default": CompressArrowsAltIconDefaultDuotone,
    "light": CompressArrowsAltIconLightDuotone,
    "regular": CompressArrowsAltIconRegularDuotone,
    "thin": CompressArrowsAltIconThinDuotone,
  },
  "sharp": {
    "light": CompressArrowsAltIconLightSharp,
    "regular": CompressArrowsAltIconRegularSharp,
    "solid": CompressArrowsAltIconSolidSharp,
    "thin": CompressArrowsAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CompressArrowsAltIconLightSharpDuotone,
    "regular": CompressArrowsAltIconRegularSharpDuotone,
    "solid": CompressArrowsAltIconSolidSharpDuotone,
    "thin": CompressArrowsAltIconThinSharpDuotone,
  },
};

export const CompressArrowsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

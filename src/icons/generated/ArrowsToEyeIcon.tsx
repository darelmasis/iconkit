import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsToEyeIconLight as ArrowsToEyeIconLightClassic, ArrowsToEyeIconRegular as ArrowsToEyeIconRegularClassic, ArrowsToEyeIconSolid as ArrowsToEyeIconSolidClassic, ArrowsToEyeIconThin as ArrowsToEyeIconThinClassic } from "../static/classic/a.js";
import { ArrowsToEyeIconDefault as ArrowsToEyeIconDefaultDuotone, ArrowsToEyeIconLight as ArrowsToEyeIconLightDuotone, ArrowsToEyeIconRegular as ArrowsToEyeIconRegularDuotone, ArrowsToEyeIconThin as ArrowsToEyeIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsToEyeIconLight as ArrowsToEyeIconLightSharp, ArrowsToEyeIconRegular as ArrowsToEyeIconRegularSharp, ArrowsToEyeIconSolid as ArrowsToEyeIconSolidSharp, ArrowsToEyeIconThin as ArrowsToEyeIconThinSharp } from "../static/sharp/a.js";
import { ArrowsToEyeIconLight as ArrowsToEyeIconLightSharpDuotone, ArrowsToEyeIconRegular as ArrowsToEyeIconRegularSharpDuotone, ArrowsToEyeIconSolid as ArrowsToEyeIconSolidSharpDuotone, ArrowsToEyeIconThin as ArrowsToEyeIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsToEyeIconLightClassic,
    "regular": ArrowsToEyeIconRegularClassic,
    "solid": ArrowsToEyeIconSolidClassic,
    "thin": ArrowsToEyeIconThinClassic,
  },
  "duotone": {
    "default": ArrowsToEyeIconDefaultDuotone,
    "light": ArrowsToEyeIconLightDuotone,
    "regular": ArrowsToEyeIconRegularDuotone,
    "thin": ArrowsToEyeIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsToEyeIconLightSharp,
    "regular": ArrowsToEyeIconRegularSharp,
    "solid": ArrowsToEyeIconSolidSharp,
    "thin": ArrowsToEyeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsToEyeIconLightSharpDuotone,
    "regular": ArrowsToEyeIconRegularSharpDuotone,
    "solid": ArrowsToEyeIconSolidSharpDuotone,
    "thin": ArrowsToEyeIconThinSharpDuotone,
  },
};

export const ArrowsToEyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

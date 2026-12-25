import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BicepIconLight as BicepIconLightClassic, BicepIconRegular as BicepIconRegularClassic, BicepIconSolid as BicepIconSolidClassic, BicepIconThin as BicepIconThinClassic } from "../static/classic/b.js";
import { BicepIconDefault as BicepIconDefaultDuotone, BicepIconLight as BicepIconLightDuotone, BicepIconRegular as BicepIconRegularDuotone, BicepIconThin as BicepIconThinDuotone } from "../static/duotone/b.js";
import { BicepIconLight as BicepIconLightSharp, BicepIconRegular as BicepIconRegularSharp, BicepIconSolid as BicepIconSolidSharp, BicepIconThin as BicepIconThinSharp } from "../static/sharp/b.js";
import { BicepIconLight as BicepIconLightSharpDuotone, BicepIconRegular as BicepIconRegularSharpDuotone, BicepIconSolid as BicepIconSolidSharpDuotone, BicepIconThin as BicepIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BicepIconLightClassic,
    "regular": BicepIconRegularClassic,
    "solid": BicepIconSolidClassic,
    "thin": BicepIconThinClassic,
  },
  "duotone": {
    "default": BicepIconDefaultDuotone,
    "light": BicepIconLightDuotone,
    "regular": BicepIconRegularDuotone,
    "thin": BicepIconThinDuotone,
  },
  "sharp": {
    "light": BicepIconLightSharp,
    "regular": BicepIconRegularSharp,
    "solid": BicepIconSolidSharp,
    "thin": BicepIconThinSharp,
  },
  "sharp-duotone": {
    "light": BicepIconLightSharpDuotone,
    "regular": BicepIconRegularSharpDuotone,
    "solid": BicepIconSolidSharpDuotone,
    "thin": BicepIconThinSharpDuotone,
  },
};

export const BicepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

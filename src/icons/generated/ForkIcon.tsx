import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ForkIconLight as ForkIconLightClassic, ForkIconRegular as ForkIconRegularClassic, ForkIconSolid as ForkIconSolidClassic, ForkIconThin as ForkIconThinClassic } from "../static/classic/f.js";
import { ForkIconDefault as ForkIconDefaultDuotone, ForkIconLight as ForkIconLightDuotone, ForkIconRegular as ForkIconRegularDuotone, ForkIconThin as ForkIconThinDuotone } from "../static/duotone/f.js";
import { ForkIconLight as ForkIconLightSharp, ForkIconRegular as ForkIconRegularSharp, ForkIconSolid as ForkIconSolidSharp, ForkIconThin as ForkIconThinSharp } from "../static/sharp/f.js";
import { ForkIconLight as ForkIconLightSharpDuotone, ForkIconRegular as ForkIconRegularSharpDuotone, ForkIconSolid as ForkIconSolidSharpDuotone, ForkIconThin as ForkIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ForkIconLightClassic,
    "regular": ForkIconRegularClassic,
    "solid": ForkIconSolidClassic,
    "thin": ForkIconThinClassic,
  },
  "duotone": {
    "default": ForkIconDefaultDuotone,
    "light": ForkIconLightDuotone,
    "regular": ForkIconRegularDuotone,
    "thin": ForkIconThinDuotone,
  },
  "sharp": {
    "light": ForkIconLightSharp,
    "regular": ForkIconRegularSharp,
    "solid": ForkIconSolidSharp,
    "thin": ForkIconThinSharp,
  },
  "sharp-duotone": {
    "light": ForkIconLightSharpDuotone,
    "regular": ForkIconRegularSharpDuotone,
    "solid": ForkIconSolidSharpDuotone,
    "thin": ForkIconThinSharpDuotone,
  },
};

export const ForkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

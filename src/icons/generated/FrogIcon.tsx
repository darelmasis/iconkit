import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FrogIconLight as FrogIconLightClassic, FrogIconRegular as FrogIconRegularClassic, FrogIconSolid as FrogIconSolidClassic, FrogIconThin as FrogIconThinClassic } from "../static/classic/f.js";
import { FrogIconDefault as FrogIconDefaultDuotone, FrogIconLight as FrogIconLightDuotone, FrogIconRegular as FrogIconRegularDuotone, FrogIconThin as FrogIconThinDuotone } from "../static/duotone/f.js";
import { FrogIconLight as FrogIconLightSharp, FrogIconRegular as FrogIconRegularSharp, FrogIconSolid as FrogIconSolidSharp, FrogIconThin as FrogIconThinSharp } from "../static/sharp/f.js";
import { FrogIconLight as FrogIconLightSharpDuotone, FrogIconRegular as FrogIconRegularSharpDuotone, FrogIconSolid as FrogIconSolidSharpDuotone, FrogIconThin as FrogIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FrogIconLightClassic,
    "regular": FrogIconRegularClassic,
    "solid": FrogIconSolidClassic,
    "thin": FrogIconThinClassic,
  },
  "duotone": {
    "default": FrogIconDefaultDuotone,
    "light": FrogIconLightDuotone,
    "regular": FrogIconRegularDuotone,
    "thin": FrogIconThinDuotone,
  },
  "sharp": {
    "light": FrogIconLightSharp,
    "regular": FrogIconRegularSharp,
    "solid": FrogIconSolidSharp,
    "thin": FrogIconThinSharp,
  },
  "sharp-duotone": {
    "light": FrogIconLightSharpDuotone,
    "regular": FrogIconRegularSharpDuotone,
    "solid": FrogIconSolidSharpDuotone,
    "thin": FrogIconThinSharpDuotone,
  },
};

export const FrogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

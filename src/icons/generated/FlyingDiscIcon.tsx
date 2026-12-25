import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlyingDiscIconLight as FlyingDiscIconLightClassic, FlyingDiscIconRegular as FlyingDiscIconRegularClassic, FlyingDiscIconSolid as FlyingDiscIconSolidClassic, FlyingDiscIconThin as FlyingDiscIconThinClassic } from "../static/classic/f.js";
import { FlyingDiscIconDefault as FlyingDiscIconDefaultDuotone, FlyingDiscIconLight as FlyingDiscIconLightDuotone, FlyingDiscIconRegular as FlyingDiscIconRegularDuotone, FlyingDiscIconThin as FlyingDiscIconThinDuotone } from "../static/duotone/f.js";
import { FlyingDiscIconLight as FlyingDiscIconLightSharp, FlyingDiscIconRegular as FlyingDiscIconRegularSharp, FlyingDiscIconSolid as FlyingDiscIconSolidSharp, FlyingDiscIconThin as FlyingDiscIconThinSharp } from "../static/sharp/f.js";
import { FlyingDiscIconLight as FlyingDiscIconLightSharpDuotone, FlyingDiscIconRegular as FlyingDiscIconRegularSharpDuotone, FlyingDiscIconSolid as FlyingDiscIconSolidSharpDuotone, FlyingDiscIconThin as FlyingDiscIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlyingDiscIconLightClassic,
    "regular": FlyingDiscIconRegularClassic,
    "solid": FlyingDiscIconSolidClassic,
    "thin": FlyingDiscIconThinClassic,
  },
  "duotone": {
    "default": FlyingDiscIconDefaultDuotone,
    "light": FlyingDiscIconLightDuotone,
    "regular": FlyingDiscIconRegularDuotone,
    "thin": FlyingDiscIconThinDuotone,
  },
  "sharp": {
    "light": FlyingDiscIconLightSharp,
    "regular": FlyingDiscIconRegularSharp,
    "solid": FlyingDiscIconSolidSharp,
    "thin": FlyingDiscIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlyingDiscIconLightSharpDuotone,
    "regular": FlyingDiscIconRegularSharpDuotone,
    "solid": FlyingDiscIconSolidSharpDuotone,
    "thin": FlyingDiscIconThinSharpDuotone,
  },
};

export const FlyingDiscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

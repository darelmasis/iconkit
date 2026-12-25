import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ForkKnifeIconLight as ForkKnifeIconLightClassic, ForkKnifeIconRegular as ForkKnifeIconRegularClassic, ForkKnifeIconSolid as ForkKnifeIconSolidClassic, ForkKnifeIconThin as ForkKnifeIconThinClassic } from "../static/classic/f.js";
import { ForkKnifeIconDefault as ForkKnifeIconDefaultDuotone, ForkKnifeIconLight as ForkKnifeIconLightDuotone, ForkKnifeIconRegular as ForkKnifeIconRegularDuotone, ForkKnifeIconThin as ForkKnifeIconThinDuotone } from "../static/duotone/f.js";
import { ForkKnifeIconLight as ForkKnifeIconLightSharp, ForkKnifeIconRegular as ForkKnifeIconRegularSharp, ForkKnifeIconSolid as ForkKnifeIconSolidSharp, ForkKnifeIconThin as ForkKnifeIconThinSharp } from "../static/sharp/f.js";
import { ForkKnifeIconLight as ForkKnifeIconLightSharpDuotone, ForkKnifeIconRegular as ForkKnifeIconRegularSharpDuotone, ForkKnifeIconSolid as ForkKnifeIconSolidSharpDuotone, ForkKnifeIconThin as ForkKnifeIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ForkKnifeIconLightClassic,
    "regular": ForkKnifeIconRegularClassic,
    "solid": ForkKnifeIconSolidClassic,
    "thin": ForkKnifeIconThinClassic,
  },
  "duotone": {
    "default": ForkKnifeIconDefaultDuotone,
    "light": ForkKnifeIconLightDuotone,
    "regular": ForkKnifeIconRegularDuotone,
    "thin": ForkKnifeIconThinDuotone,
  },
  "sharp": {
    "light": ForkKnifeIconLightSharp,
    "regular": ForkKnifeIconRegularSharp,
    "solid": ForkKnifeIconSolidSharp,
    "thin": ForkKnifeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ForkKnifeIconLightSharpDuotone,
    "regular": ForkKnifeIconRegularSharpDuotone,
    "solid": ForkKnifeIconSolidSharpDuotone,
    "thin": ForkKnifeIconThinSharpDuotone,
  },
};

export const ForkKnifeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoothCurtainIconLight as BoothCurtainIconLightClassic, BoothCurtainIconRegular as BoothCurtainIconRegularClassic, BoothCurtainIconSolid as BoothCurtainIconSolidClassic, BoothCurtainIconThin as BoothCurtainIconThinClassic } from "../static/classic/b.js";
import { BoothCurtainIconDefault as BoothCurtainIconDefaultDuotone, BoothCurtainIconLight as BoothCurtainIconLightDuotone, BoothCurtainIconRegular as BoothCurtainIconRegularDuotone, BoothCurtainIconThin as BoothCurtainIconThinDuotone } from "../static/duotone/b.js";
import { BoothCurtainIconLight as BoothCurtainIconLightSharp, BoothCurtainIconRegular as BoothCurtainIconRegularSharp, BoothCurtainIconSolid as BoothCurtainIconSolidSharp, BoothCurtainIconThin as BoothCurtainIconThinSharp } from "../static/sharp/b.js";
import { BoothCurtainIconLight as BoothCurtainIconLightSharpDuotone, BoothCurtainIconRegular as BoothCurtainIconRegularSharpDuotone, BoothCurtainIconSolid as BoothCurtainIconSolidSharpDuotone, BoothCurtainIconThin as BoothCurtainIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoothCurtainIconLightClassic,
    "regular": BoothCurtainIconRegularClassic,
    "solid": BoothCurtainIconSolidClassic,
    "thin": BoothCurtainIconThinClassic,
  },
  "duotone": {
    "default": BoothCurtainIconDefaultDuotone,
    "light": BoothCurtainIconLightDuotone,
    "regular": BoothCurtainIconRegularDuotone,
    "thin": BoothCurtainIconThinDuotone,
  },
  "sharp": {
    "light": BoothCurtainIconLightSharp,
    "regular": BoothCurtainIconRegularSharp,
    "solid": BoothCurtainIconSolidSharp,
    "thin": BoothCurtainIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoothCurtainIconLightSharpDuotone,
    "regular": BoothCurtainIconRegularSharpDuotone,
    "solid": BoothCurtainIconSolidSharpDuotone,
    "thin": BoothCurtainIconThinSharpDuotone,
  },
};

export const BoothCurtainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

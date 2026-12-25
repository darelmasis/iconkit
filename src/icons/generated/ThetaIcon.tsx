import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ThetaIconLight as ThetaIconLightClassic, ThetaIconRegular as ThetaIconRegularClassic, ThetaIconSolid as ThetaIconSolidClassic, ThetaIconThin as ThetaIconThinClassic } from "../static/classic/t.js";
import { ThetaIconDefault as ThetaIconDefaultDuotone, ThetaIconLight as ThetaIconLightDuotone, ThetaIconRegular as ThetaIconRegularDuotone, ThetaIconThin as ThetaIconThinDuotone } from "../static/duotone/t.js";
import { ThetaIconLight as ThetaIconLightSharp, ThetaIconRegular as ThetaIconRegularSharp, ThetaIconSolid as ThetaIconSolidSharp, ThetaIconThin as ThetaIconThinSharp } from "../static/sharp/t.js";
import { ThetaIconLight as ThetaIconLightSharpDuotone, ThetaIconRegular as ThetaIconRegularSharpDuotone, ThetaIconSolid as ThetaIconSolidSharpDuotone, ThetaIconThin as ThetaIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ThetaIconLightClassic,
    "regular": ThetaIconRegularClassic,
    "solid": ThetaIconSolidClassic,
    "thin": ThetaIconThinClassic,
  },
  "duotone": {
    "default": ThetaIconDefaultDuotone,
    "light": ThetaIconLightDuotone,
    "regular": ThetaIconRegularDuotone,
    "thin": ThetaIconThinDuotone,
  },
  "sharp": {
    "light": ThetaIconLightSharp,
    "regular": ThetaIconRegularSharp,
    "solid": ThetaIconSolidSharp,
    "thin": ThetaIconThinSharp,
  },
  "sharp-duotone": {
    "light": ThetaIconLightSharpDuotone,
    "regular": ThetaIconRegularSharpDuotone,
    "solid": ThetaIconSolidSharpDuotone,
    "thin": ThetaIconThinSharpDuotone,
  },
};

export const ThetaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

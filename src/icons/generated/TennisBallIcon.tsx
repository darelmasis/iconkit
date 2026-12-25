import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TennisBallIconLight as TennisBallIconLightClassic, TennisBallIconRegular as TennisBallIconRegularClassic, TennisBallIconSolid as TennisBallIconSolidClassic, TennisBallIconThin as TennisBallIconThinClassic } from "../static/classic/t.js";
import { TennisBallIconDefault as TennisBallIconDefaultDuotone, TennisBallIconLight as TennisBallIconLightDuotone, TennisBallIconRegular as TennisBallIconRegularDuotone, TennisBallIconThin as TennisBallIconThinDuotone } from "../static/duotone/t.js";
import { TennisBallIconLight as TennisBallIconLightSharp, TennisBallIconRegular as TennisBallIconRegularSharp, TennisBallIconSolid as TennisBallIconSolidSharp, TennisBallIconThin as TennisBallIconThinSharp } from "../static/sharp/t.js";
import { TennisBallIconLight as TennisBallIconLightSharpDuotone, TennisBallIconRegular as TennisBallIconRegularSharpDuotone, TennisBallIconSolid as TennisBallIconSolidSharpDuotone, TennisBallIconThin as TennisBallIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TennisBallIconLightClassic,
    "regular": TennisBallIconRegularClassic,
    "solid": TennisBallIconSolidClassic,
    "thin": TennisBallIconThinClassic,
  },
  "duotone": {
    "default": TennisBallIconDefaultDuotone,
    "light": TennisBallIconLightDuotone,
    "regular": TennisBallIconRegularDuotone,
    "thin": TennisBallIconThinDuotone,
  },
  "sharp": {
    "light": TennisBallIconLightSharp,
    "regular": TennisBallIconRegularSharp,
    "solid": TennisBallIconSolidSharp,
    "thin": TennisBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": TennisBallIconLightSharpDuotone,
    "regular": TennisBallIconRegularSharpDuotone,
    "solid": TennisBallIconSolidSharpDuotone,
    "thin": TennisBallIconThinSharpDuotone,
  },
};

export const TennisBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

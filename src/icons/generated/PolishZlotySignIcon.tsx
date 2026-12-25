import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PolishZlotySignIconLight as PolishZlotySignIconLightClassic, PolishZlotySignIconRegular as PolishZlotySignIconRegularClassic, PolishZlotySignIconSolid as PolishZlotySignIconSolidClassic, PolishZlotySignIconThin as PolishZlotySignIconThinClassic } from "../static/classic/p.js";
import { PolishZlotySignIconDefault as PolishZlotySignIconDefaultDuotone, PolishZlotySignIconLight as PolishZlotySignIconLightDuotone, PolishZlotySignIconRegular as PolishZlotySignIconRegularDuotone, PolishZlotySignIconThin as PolishZlotySignIconThinDuotone } from "../static/duotone/p.js";
import { PolishZlotySignIconLight as PolishZlotySignIconLightSharp, PolishZlotySignIconRegular as PolishZlotySignIconRegularSharp, PolishZlotySignIconSolid as PolishZlotySignIconSolidSharp, PolishZlotySignIconThin as PolishZlotySignIconThinSharp } from "../static/sharp/p.js";
import { PolishZlotySignIconLight as PolishZlotySignIconLightSharpDuotone, PolishZlotySignIconRegular as PolishZlotySignIconRegularSharpDuotone, PolishZlotySignIconSolid as PolishZlotySignIconSolidSharpDuotone, PolishZlotySignIconThin as PolishZlotySignIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PolishZlotySignIconLightClassic,
    "regular": PolishZlotySignIconRegularClassic,
    "solid": PolishZlotySignIconSolidClassic,
    "thin": PolishZlotySignIconThinClassic,
  },
  "duotone": {
    "default": PolishZlotySignIconDefaultDuotone,
    "light": PolishZlotySignIconLightDuotone,
    "regular": PolishZlotySignIconRegularDuotone,
    "thin": PolishZlotySignIconThinDuotone,
  },
  "sharp": {
    "light": PolishZlotySignIconLightSharp,
    "regular": PolishZlotySignIconRegularSharp,
    "solid": PolishZlotySignIconSolidSharp,
    "thin": PolishZlotySignIconThinSharp,
  },
  "sharp-duotone": {
    "light": PolishZlotySignIconLightSharpDuotone,
    "regular": PolishZlotySignIconRegularSharpDuotone,
    "solid": PolishZlotySignIconSolidSharpDuotone,
    "thin": PolishZlotySignIconThinSharpDuotone,
  },
};

export const PolishZlotySignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

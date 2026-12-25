import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquarePesoIconLight as SquarePesoIconLightClassic, SquarePesoIconRegular as SquarePesoIconRegularClassic, SquarePesoIconSolid as SquarePesoIconSolidClassic, SquarePesoIconThin as SquarePesoIconThinClassic } from "../static/classic/s.js";
import { SquarePesoIconDefault as SquarePesoIconDefaultDuotone, SquarePesoIconLight as SquarePesoIconLightDuotone, SquarePesoIconRegular as SquarePesoIconRegularDuotone, SquarePesoIconThin as SquarePesoIconThinDuotone } from "../static/duotone/s.js";
import { SquarePesoIconLight as SquarePesoIconLightSharp, SquarePesoIconRegular as SquarePesoIconRegularSharp, SquarePesoIconSolid as SquarePesoIconSolidSharp, SquarePesoIconThin as SquarePesoIconThinSharp } from "../static/sharp/s.js";
import { SquarePesoIconLight as SquarePesoIconLightSharpDuotone, SquarePesoIconRegular as SquarePesoIconRegularSharpDuotone, SquarePesoIconSolid as SquarePesoIconSolidSharpDuotone, SquarePesoIconThin as SquarePesoIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquarePesoIconLightClassic,
    "regular": SquarePesoIconRegularClassic,
    "solid": SquarePesoIconSolidClassic,
    "thin": SquarePesoIconThinClassic,
  },
  "duotone": {
    "default": SquarePesoIconDefaultDuotone,
    "light": SquarePesoIconLightDuotone,
    "regular": SquarePesoIconRegularDuotone,
    "thin": SquarePesoIconThinDuotone,
  },
  "sharp": {
    "light": SquarePesoIconLightSharp,
    "regular": SquarePesoIconRegularSharp,
    "solid": SquarePesoIconSolidSharp,
    "thin": SquarePesoIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquarePesoIconLightSharpDuotone,
    "regular": SquarePesoIconRegularSharpDuotone,
    "solid": SquarePesoIconSolidSharpDuotone,
    "thin": SquarePesoIconThinSharpDuotone,
  },
};

export const SquarePesoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

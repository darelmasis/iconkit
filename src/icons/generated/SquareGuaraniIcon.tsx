import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareGuaraniIconLight as SquareGuaraniIconLightClassic, SquareGuaraniIconRegular as SquareGuaraniIconRegularClassic, SquareGuaraniIconSolid as SquareGuaraniIconSolidClassic, SquareGuaraniIconThin as SquareGuaraniIconThinClassic } from "../static/classic/s.js";
import { SquareGuaraniIconDefault as SquareGuaraniIconDefaultDuotone, SquareGuaraniIconLight as SquareGuaraniIconLightDuotone, SquareGuaraniIconRegular as SquareGuaraniIconRegularDuotone, SquareGuaraniIconThin as SquareGuaraniIconThinDuotone } from "../static/duotone/s.js";
import { SquareGuaraniIconLight as SquareGuaraniIconLightSharp, SquareGuaraniIconRegular as SquareGuaraniIconRegularSharp, SquareGuaraniIconSolid as SquareGuaraniIconSolidSharp, SquareGuaraniIconThin as SquareGuaraniIconThinSharp } from "../static/sharp/s.js";
import { SquareGuaraniIconLight as SquareGuaraniIconLightSharpDuotone, SquareGuaraniIconRegular as SquareGuaraniIconRegularSharpDuotone, SquareGuaraniIconSolid as SquareGuaraniIconSolidSharpDuotone, SquareGuaraniIconThin as SquareGuaraniIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareGuaraniIconLightClassic,
    "regular": SquareGuaraniIconRegularClassic,
    "solid": SquareGuaraniIconSolidClassic,
    "thin": SquareGuaraniIconThinClassic,
  },
  "duotone": {
    "default": SquareGuaraniIconDefaultDuotone,
    "light": SquareGuaraniIconLightDuotone,
    "regular": SquareGuaraniIconRegularDuotone,
    "thin": SquareGuaraniIconThinDuotone,
  },
  "sharp": {
    "light": SquareGuaraniIconLightSharp,
    "regular": SquareGuaraniIconRegularSharp,
    "solid": SquareGuaraniIconSolidSharp,
    "thin": SquareGuaraniIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareGuaraniIconLightSharpDuotone,
    "regular": SquareGuaraniIconRegularSharpDuotone,
    "solid": SquareGuaraniIconSolidSharpDuotone,
    "thin": SquareGuaraniIconThinSharpDuotone,
  },
};

export const SquareGuaraniIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

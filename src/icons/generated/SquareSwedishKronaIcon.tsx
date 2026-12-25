import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareSwedishKronaIconLight as SquareSwedishKronaIconLightClassic, SquareSwedishKronaIconRegular as SquareSwedishKronaIconRegularClassic, SquareSwedishKronaIconSolid as SquareSwedishKronaIconSolidClassic, SquareSwedishKronaIconThin as SquareSwedishKronaIconThinClassic } from "../static/classic/s.js";
import { SquareSwedishKronaIconDefault as SquareSwedishKronaIconDefaultDuotone, SquareSwedishKronaIconLight as SquareSwedishKronaIconLightDuotone, SquareSwedishKronaIconRegular as SquareSwedishKronaIconRegularDuotone, SquareSwedishKronaIconThin as SquareSwedishKronaIconThinDuotone } from "../static/duotone/s.js";
import { SquareSwedishKronaIconLight as SquareSwedishKronaIconLightSharp, SquareSwedishKronaIconRegular as SquareSwedishKronaIconRegularSharp, SquareSwedishKronaIconSolid as SquareSwedishKronaIconSolidSharp, SquareSwedishKronaIconThin as SquareSwedishKronaIconThinSharp } from "../static/sharp/s.js";
import { SquareSwedishKronaIconLight as SquareSwedishKronaIconLightSharpDuotone, SquareSwedishKronaIconRegular as SquareSwedishKronaIconRegularSharpDuotone, SquareSwedishKronaIconSolid as SquareSwedishKronaIconSolidSharpDuotone, SquareSwedishKronaIconThin as SquareSwedishKronaIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareSwedishKronaIconLightClassic,
    "regular": SquareSwedishKronaIconRegularClassic,
    "solid": SquareSwedishKronaIconSolidClassic,
    "thin": SquareSwedishKronaIconThinClassic,
  },
  "duotone": {
    "default": SquareSwedishKronaIconDefaultDuotone,
    "light": SquareSwedishKronaIconLightDuotone,
    "regular": SquareSwedishKronaIconRegularDuotone,
    "thin": SquareSwedishKronaIconThinDuotone,
  },
  "sharp": {
    "light": SquareSwedishKronaIconLightSharp,
    "regular": SquareSwedishKronaIconRegularSharp,
    "solid": SquareSwedishKronaIconSolidSharp,
    "thin": SquareSwedishKronaIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareSwedishKronaIconLightSharpDuotone,
    "regular": SquareSwedishKronaIconRegularSharpDuotone,
    "solid": SquareSwedishKronaIconSolidSharpDuotone,
    "thin": SquareSwedishKronaIconThinSharpDuotone,
  },
};

export const SquareSwedishKronaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

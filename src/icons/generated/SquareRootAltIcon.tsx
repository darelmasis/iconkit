import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareRootAltIconLight as SquareRootAltIconLightClassic, SquareRootAltIconRegular as SquareRootAltIconRegularClassic, SquareRootAltIconSolid as SquareRootAltIconSolidClassic, SquareRootAltIconThin as SquareRootAltIconThinClassic } from "../static/classic/s.js";
import { SquareRootAltIconDefault as SquareRootAltIconDefaultDuotone, SquareRootAltIconLight as SquareRootAltIconLightDuotone, SquareRootAltIconRegular as SquareRootAltIconRegularDuotone, SquareRootAltIconThin as SquareRootAltIconThinDuotone } from "../static/duotone/s.js";
import { SquareRootAltIconLight as SquareRootAltIconLightSharp, SquareRootAltIconRegular as SquareRootAltIconRegularSharp, SquareRootAltIconSolid as SquareRootAltIconSolidSharp, SquareRootAltIconThin as SquareRootAltIconThinSharp } from "../static/sharp/s.js";
import { SquareRootAltIconLight as SquareRootAltIconLightSharpDuotone, SquareRootAltIconRegular as SquareRootAltIconRegularSharpDuotone, SquareRootAltIconSolid as SquareRootAltIconSolidSharpDuotone, SquareRootAltIconThin as SquareRootAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareRootAltIconLightClassic,
    "regular": SquareRootAltIconRegularClassic,
    "solid": SquareRootAltIconSolidClassic,
    "thin": SquareRootAltIconThinClassic,
  },
  "duotone": {
    "default": SquareRootAltIconDefaultDuotone,
    "light": SquareRootAltIconLightDuotone,
    "regular": SquareRootAltIconRegularDuotone,
    "thin": SquareRootAltIconThinDuotone,
  },
  "sharp": {
    "light": SquareRootAltIconLightSharp,
    "regular": SquareRootAltIconRegularSharp,
    "solid": SquareRootAltIconSolidSharp,
    "thin": SquareRootAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareRootAltIconLightSharpDuotone,
    "regular": SquareRootAltIconRegularSharpDuotone,
    "solid": SquareRootAltIconSolidSharpDuotone,
    "thin": SquareRootAltIconThinSharpDuotone,
  },
};

export const SquareRootAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

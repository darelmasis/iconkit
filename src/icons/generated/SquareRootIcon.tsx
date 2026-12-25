import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareRootIconLight as SquareRootIconLightClassic, SquareRootIconRegular as SquareRootIconRegularClassic, SquareRootIconSolid as SquareRootIconSolidClassic, SquareRootIconThin as SquareRootIconThinClassic } from "../static/classic/s.js";
import { SquareRootIconLight as SquareRootIconLightDuotone, SquareRootIconRegular as SquareRootIconRegularDuotone, SquareRootIconThin as SquareRootIconThinDuotone } from "../static/duotone/s.js";
import { SquareRootIconLight as SquareRootIconLightSharp, SquareRootIconRegular as SquareRootIconRegularSharp, SquareRootIconSolid as SquareRootIconSolidSharp, SquareRootIconThin as SquareRootIconThinSharp } from "../static/sharp/s.js";
import { SquareRootIconLight as SquareRootIconLightSharpDuotone, SquareRootIconRegular as SquareRootIconRegularSharpDuotone, SquareRootIconThin as SquareRootIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareRootIconLightClassic,
    "regular": SquareRootIconRegularClassic,
    "solid": SquareRootIconSolidClassic,
    "thin": SquareRootIconThinClassic,
  },
  "duotone": {
    "light": SquareRootIconLightDuotone,
    "regular": SquareRootIconRegularDuotone,
    "thin": SquareRootIconThinDuotone,
  },
  "sharp": {
    "light": SquareRootIconLightSharp,
    "regular": SquareRootIconRegularSharp,
    "solid": SquareRootIconSolidSharp,
    "thin": SquareRootIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareRootIconLightSharpDuotone,
    "regular": SquareRootIconRegularSharpDuotone,
    "thin": SquareRootIconThinSharpDuotone,
  },
};

export const SquareRootIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

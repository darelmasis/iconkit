import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareHryvniaIconLight as SquareHryvniaIconLightClassic, SquareHryvniaIconRegular as SquareHryvniaIconRegularClassic, SquareHryvniaIconSolid as SquareHryvniaIconSolidClassic, SquareHryvniaIconThin as SquareHryvniaIconThinClassic } from "../static/classic/s.js";
import { SquareHryvniaIconDefault as SquareHryvniaIconDefaultDuotone, SquareHryvniaIconLight as SquareHryvniaIconLightDuotone, SquareHryvniaIconRegular as SquareHryvniaIconRegularDuotone, SquareHryvniaIconThin as SquareHryvniaIconThinDuotone } from "../static/duotone/s.js";
import { SquareHryvniaIconLight as SquareHryvniaIconLightSharp, SquareHryvniaIconRegular as SquareHryvniaIconRegularSharp, SquareHryvniaIconSolid as SquareHryvniaIconSolidSharp, SquareHryvniaIconThin as SquareHryvniaIconThinSharp } from "../static/sharp/s.js";
import { SquareHryvniaIconLight as SquareHryvniaIconLightSharpDuotone, SquareHryvniaIconRegular as SquareHryvniaIconRegularSharpDuotone, SquareHryvniaIconSolid as SquareHryvniaIconSolidSharpDuotone, SquareHryvniaIconThin as SquareHryvniaIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareHryvniaIconLightClassic,
    "regular": SquareHryvniaIconRegularClassic,
    "solid": SquareHryvniaIconSolidClassic,
    "thin": SquareHryvniaIconThinClassic,
  },
  "duotone": {
    "default": SquareHryvniaIconDefaultDuotone,
    "light": SquareHryvniaIconLightDuotone,
    "regular": SquareHryvniaIconRegularDuotone,
    "thin": SquareHryvniaIconThinDuotone,
  },
  "sharp": {
    "light": SquareHryvniaIconLightSharp,
    "regular": SquareHryvniaIconRegularSharp,
    "solid": SquareHryvniaIconSolidSharp,
    "thin": SquareHryvniaIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareHryvniaIconLightSharpDuotone,
    "regular": SquareHryvniaIconRegularSharpDuotone,
    "solid": SquareHryvniaIconSolidSharpDuotone,
    "thin": SquareHryvniaIconThinSharpDuotone,
  },
};

export const SquareHryvniaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

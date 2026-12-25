import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ComputerMouseIconLight as ComputerMouseIconLightClassic, ComputerMouseIconRegular as ComputerMouseIconRegularClassic, ComputerMouseIconSolid as ComputerMouseIconSolidClassic, ComputerMouseIconThin as ComputerMouseIconThinClassic } from "../static/classic/c.js";
import { ComputerMouseIconDefault as ComputerMouseIconDefaultDuotone, ComputerMouseIconLight as ComputerMouseIconLightDuotone, ComputerMouseIconRegular as ComputerMouseIconRegularDuotone, ComputerMouseIconThin as ComputerMouseIconThinDuotone } from "../static/duotone/c.js";
import { ComputerMouseIconLight as ComputerMouseIconLightSharp, ComputerMouseIconRegular as ComputerMouseIconRegularSharp, ComputerMouseIconSolid as ComputerMouseIconSolidSharp, ComputerMouseIconThin as ComputerMouseIconThinSharp } from "../static/sharp/c.js";
import { ComputerMouseIconLight as ComputerMouseIconLightSharpDuotone, ComputerMouseIconRegular as ComputerMouseIconRegularSharpDuotone, ComputerMouseIconSolid as ComputerMouseIconSolidSharpDuotone, ComputerMouseIconThin as ComputerMouseIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ComputerMouseIconLightClassic,
    "regular": ComputerMouseIconRegularClassic,
    "solid": ComputerMouseIconSolidClassic,
    "thin": ComputerMouseIconThinClassic,
  },
  "duotone": {
    "default": ComputerMouseIconDefaultDuotone,
    "light": ComputerMouseIconLightDuotone,
    "regular": ComputerMouseIconRegularDuotone,
    "thin": ComputerMouseIconThinDuotone,
  },
  "sharp": {
    "light": ComputerMouseIconLightSharp,
    "regular": ComputerMouseIconRegularSharp,
    "solid": ComputerMouseIconSolidSharp,
    "thin": ComputerMouseIconThinSharp,
  },
  "sharp-duotone": {
    "light": ComputerMouseIconLightSharpDuotone,
    "regular": ComputerMouseIconRegularSharpDuotone,
    "solid": ComputerMouseIconSolidSharpDuotone,
    "thin": ComputerMouseIconThinSharpDuotone,
  },
};

export const ComputerMouseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

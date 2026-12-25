import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ComputerIconLight as ComputerIconLightClassic, ComputerIconRegular as ComputerIconRegularClassic, ComputerIconSolid as ComputerIconSolidClassic, ComputerIconThin as ComputerIconThinClassic } from "../static/classic/c.js";
import { ComputerIconDefault as ComputerIconDefaultDuotone, ComputerIconLight as ComputerIconLightDuotone, ComputerIconRegular as ComputerIconRegularDuotone, ComputerIconThin as ComputerIconThinDuotone } from "../static/duotone/c.js";
import { ComputerIconLight as ComputerIconLightSharp, ComputerIconRegular as ComputerIconRegularSharp, ComputerIconSolid as ComputerIconSolidSharp, ComputerIconThin as ComputerIconThinSharp } from "../static/sharp/c.js";
import { ComputerIconLight as ComputerIconLightSharpDuotone, ComputerIconRegular as ComputerIconRegularSharpDuotone, ComputerIconSolid as ComputerIconSolidSharpDuotone, ComputerIconThin as ComputerIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ComputerIconLightClassic,
    "regular": ComputerIconRegularClassic,
    "solid": ComputerIconSolidClassic,
    "thin": ComputerIconThinClassic,
  },
  "duotone": {
    "default": ComputerIconDefaultDuotone,
    "light": ComputerIconLightDuotone,
    "regular": ComputerIconRegularDuotone,
    "thin": ComputerIconThinDuotone,
  },
  "sharp": {
    "light": ComputerIconLightSharp,
    "regular": ComputerIconRegularSharp,
    "solid": ComputerIconSolidSharp,
    "thin": ComputerIconThinSharp,
  },
  "sharp-duotone": {
    "light": ComputerIconLightSharpDuotone,
    "regular": ComputerIconRegularSharpDuotone,
    "solid": ComputerIconSolidSharpDuotone,
    "thin": ComputerIconThinSharpDuotone,
  },
};

export const ComputerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

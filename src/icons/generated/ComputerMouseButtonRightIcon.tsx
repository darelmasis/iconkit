import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ComputerMouseButtonRightIconLight as ComputerMouseButtonRightIconLightClassic, ComputerMouseButtonRightIconRegular as ComputerMouseButtonRightIconRegularClassic, ComputerMouseButtonRightIconSolid as ComputerMouseButtonRightIconSolidClassic, ComputerMouseButtonRightIconThin as ComputerMouseButtonRightIconThinClassic } from "../static/classic/c.js";
import { ComputerMouseButtonRightIconDefault as ComputerMouseButtonRightIconDefaultDuotone, ComputerMouseButtonRightIconLight as ComputerMouseButtonRightIconLightDuotone, ComputerMouseButtonRightIconRegular as ComputerMouseButtonRightIconRegularDuotone, ComputerMouseButtonRightIconThin as ComputerMouseButtonRightIconThinDuotone } from "../static/duotone/c.js";
import { ComputerMouseButtonRightIconLight as ComputerMouseButtonRightIconLightSharp, ComputerMouseButtonRightIconRegular as ComputerMouseButtonRightIconRegularSharp, ComputerMouseButtonRightIconSolid as ComputerMouseButtonRightIconSolidSharp, ComputerMouseButtonRightIconThin as ComputerMouseButtonRightIconThinSharp } from "../static/sharp/c.js";
import { ComputerMouseButtonRightIconLight as ComputerMouseButtonRightIconLightSharpDuotone, ComputerMouseButtonRightIconRegular as ComputerMouseButtonRightIconRegularSharpDuotone, ComputerMouseButtonRightIconSolid as ComputerMouseButtonRightIconSolidSharpDuotone, ComputerMouseButtonRightIconThin as ComputerMouseButtonRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ComputerMouseButtonRightIconLightClassic,
    "regular": ComputerMouseButtonRightIconRegularClassic,
    "solid": ComputerMouseButtonRightIconSolidClassic,
    "thin": ComputerMouseButtonRightIconThinClassic,
  },
  "duotone": {
    "default": ComputerMouseButtonRightIconDefaultDuotone,
    "light": ComputerMouseButtonRightIconLightDuotone,
    "regular": ComputerMouseButtonRightIconRegularDuotone,
    "thin": ComputerMouseButtonRightIconThinDuotone,
  },
  "sharp": {
    "light": ComputerMouseButtonRightIconLightSharp,
    "regular": ComputerMouseButtonRightIconRegularSharp,
    "solid": ComputerMouseButtonRightIconSolidSharp,
    "thin": ComputerMouseButtonRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ComputerMouseButtonRightIconLightSharpDuotone,
    "regular": ComputerMouseButtonRightIconRegularSharpDuotone,
    "solid": ComputerMouseButtonRightIconSolidSharpDuotone,
    "thin": ComputerMouseButtonRightIconThinSharpDuotone,
  },
};

export const ComputerMouseButtonRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

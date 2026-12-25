import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ComputerMouseButtonLeftIconLight as ComputerMouseButtonLeftIconLightClassic, ComputerMouseButtonLeftIconRegular as ComputerMouseButtonLeftIconRegularClassic, ComputerMouseButtonLeftIconSolid as ComputerMouseButtonLeftIconSolidClassic, ComputerMouseButtonLeftIconThin as ComputerMouseButtonLeftIconThinClassic } from "../static/classic/c.js";
import { ComputerMouseButtonLeftIconDefault as ComputerMouseButtonLeftIconDefaultDuotone, ComputerMouseButtonLeftIconLight as ComputerMouseButtonLeftIconLightDuotone, ComputerMouseButtonLeftIconRegular as ComputerMouseButtonLeftIconRegularDuotone, ComputerMouseButtonLeftIconThin as ComputerMouseButtonLeftIconThinDuotone } from "../static/duotone/c.js";
import { ComputerMouseButtonLeftIconLight as ComputerMouseButtonLeftIconLightSharp, ComputerMouseButtonLeftIconRegular as ComputerMouseButtonLeftIconRegularSharp, ComputerMouseButtonLeftIconSolid as ComputerMouseButtonLeftIconSolidSharp, ComputerMouseButtonLeftIconThin as ComputerMouseButtonLeftIconThinSharp } from "../static/sharp/c.js";
import { ComputerMouseButtonLeftIconLight as ComputerMouseButtonLeftIconLightSharpDuotone, ComputerMouseButtonLeftIconRegular as ComputerMouseButtonLeftIconRegularSharpDuotone, ComputerMouseButtonLeftIconSolid as ComputerMouseButtonLeftIconSolidSharpDuotone, ComputerMouseButtonLeftIconThin as ComputerMouseButtonLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ComputerMouseButtonLeftIconLightClassic,
    "regular": ComputerMouseButtonLeftIconRegularClassic,
    "solid": ComputerMouseButtonLeftIconSolidClassic,
    "thin": ComputerMouseButtonLeftIconThinClassic,
  },
  "duotone": {
    "default": ComputerMouseButtonLeftIconDefaultDuotone,
    "light": ComputerMouseButtonLeftIconLightDuotone,
    "regular": ComputerMouseButtonLeftIconRegularDuotone,
    "thin": ComputerMouseButtonLeftIconThinDuotone,
  },
  "sharp": {
    "light": ComputerMouseButtonLeftIconLightSharp,
    "regular": ComputerMouseButtonLeftIconRegularSharp,
    "solid": ComputerMouseButtonLeftIconSolidSharp,
    "thin": ComputerMouseButtonLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ComputerMouseButtonLeftIconLightSharpDuotone,
    "regular": ComputerMouseButtonLeftIconRegularSharpDuotone,
    "solid": ComputerMouseButtonLeftIconSolidSharpDuotone,
    "thin": ComputerMouseButtonLeftIconThinSharpDuotone,
  },
};

export const ComputerMouseButtonLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

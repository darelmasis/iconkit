import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ComputerMouseScrollwheelIconLight as ComputerMouseScrollwheelIconLightClassic, ComputerMouseScrollwheelIconRegular as ComputerMouseScrollwheelIconRegularClassic, ComputerMouseScrollwheelIconSolid as ComputerMouseScrollwheelIconSolidClassic, ComputerMouseScrollwheelIconThin as ComputerMouseScrollwheelIconThinClassic } from "../static/classic/c.js";
import { ComputerMouseScrollwheelIconDefault as ComputerMouseScrollwheelIconDefaultDuotone, ComputerMouseScrollwheelIconLight as ComputerMouseScrollwheelIconLightDuotone, ComputerMouseScrollwheelIconRegular as ComputerMouseScrollwheelIconRegularDuotone, ComputerMouseScrollwheelIconThin as ComputerMouseScrollwheelIconThinDuotone } from "../static/duotone/c.js";
import { ComputerMouseScrollwheelIconLight as ComputerMouseScrollwheelIconLightSharp, ComputerMouseScrollwheelIconRegular as ComputerMouseScrollwheelIconRegularSharp, ComputerMouseScrollwheelIconSolid as ComputerMouseScrollwheelIconSolidSharp, ComputerMouseScrollwheelIconThin as ComputerMouseScrollwheelIconThinSharp } from "../static/sharp/c.js";
import { ComputerMouseScrollwheelIconLight as ComputerMouseScrollwheelIconLightSharpDuotone, ComputerMouseScrollwheelIconRegular as ComputerMouseScrollwheelIconRegularSharpDuotone, ComputerMouseScrollwheelIconSolid as ComputerMouseScrollwheelIconSolidSharpDuotone, ComputerMouseScrollwheelIconThin as ComputerMouseScrollwheelIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ComputerMouseScrollwheelIconLightClassic,
    "regular": ComputerMouseScrollwheelIconRegularClassic,
    "solid": ComputerMouseScrollwheelIconSolidClassic,
    "thin": ComputerMouseScrollwheelIconThinClassic,
  },
  "duotone": {
    "default": ComputerMouseScrollwheelIconDefaultDuotone,
    "light": ComputerMouseScrollwheelIconLightDuotone,
    "regular": ComputerMouseScrollwheelIconRegularDuotone,
    "thin": ComputerMouseScrollwheelIconThinDuotone,
  },
  "sharp": {
    "light": ComputerMouseScrollwheelIconLightSharp,
    "regular": ComputerMouseScrollwheelIconRegularSharp,
    "solid": ComputerMouseScrollwheelIconSolidSharp,
    "thin": ComputerMouseScrollwheelIconThinSharp,
  },
  "sharp-duotone": {
    "light": ComputerMouseScrollwheelIconLightSharpDuotone,
    "regular": ComputerMouseScrollwheelIconRegularSharpDuotone,
    "solid": ComputerMouseScrollwheelIconSolidSharpDuotone,
    "thin": ComputerMouseScrollwheelIconThinSharpDuotone,
  },
};

export const ComputerMouseScrollwheelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

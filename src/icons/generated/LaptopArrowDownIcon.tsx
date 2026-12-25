import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LaptopArrowDownIconLight as LaptopArrowDownIconLightClassic, LaptopArrowDownIconRegular as LaptopArrowDownIconRegularClassic, LaptopArrowDownIconSolid as LaptopArrowDownIconSolidClassic, LaptopArrowDownIconThin as LaptopArrowDownIconThinClassic } from "../static/classic/l.js";
import { LaptopArrowDownIconDefault as LaptopArrowDownIconDefaultDuotone, LaptopArrowDownIconLight as LaptopArrowDownIconLightDuotone, LaptopArrowDownIconRegular as LaptopArrowDownIconRegularDuotone, LaptopArrowDownIconThin as LaptopArrowDownIconThinDuotone } from "../static/duotone/l.js";
import { LaptopArrowDownIconLight as LaptopArrowDownIconLightSharp, LaptopArrowDownIconRegular as LaptopArrowDownIconRegularSharp, LaptopArrowDownIconSolid as LaptopArrowDownIconSolidSharp, LaptopArrowDownIconThin as LaptopArrowDownIconThinSharp } from "../static/sharp/l.js";
import { LaptopArrowDownIconLight as LaptopArrowDownIconLightSharpDuotone, LaptopArrowDownIconRegular as LaptopArrowDownIconRegularSharpDuotone, LaptopArrowDownIconSolid as LaptopArrowDownIconSolidSharpDuotone, LaptopArrowDownIconThin as LaptopArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LaptopArrowDownIconLightClassic,
    "regular": LaptopArrowDownIconRegularClassic,
    "solid": LaptopArrowDownIconSolidClassic,
    "thin": LaptopArrowDownIconThinClassic,
  },
  "duotone": {
    "default": LaptopArrowDownIconDefaultDuotone,
    "light": LaptopArrowDownIconLightDuotone,
    "regular": LaptopArrowDownIconRegularDuotone,
    "thin": LaptopArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": LaptopArrowDownIconLightSharp,
    "regular": LaptopArrowDownIconRegularSharp,
    "solid": LaptopArrowDownIconSolidSharp,
    "thin": LaptopArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": LaptopArrowDownIconLightSharpDuotone,
    "regular": LaptopArrowDownIconRegularSharpDuotone,
    "solid": LaptopArrowDownIconSolidSharpDuotone,
    "thin": LaptopArrowDownIconThinSharpDuotone,
  },
};

export const LaptopArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

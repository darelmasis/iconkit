import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GripDotsIconLight as GripDotsIconLightClassic, GripDotsIconRegular as GripDotsIconRegularClassic, GripDotsIconSolid as GripDotsIconSolidClassic, GripDotsIconThin as GripDotsIconThinClassic } from "../static/classic/g.js";
import { GripDotsIconDefault as GripDotsIconDefaultDuotone, GripDotsIconLight as GripDotsIconLightDuotone, GripDotsIconRegular as GripDotsIconRegularDuotone, GripDotsIconThin as GripDotsIconThinDuotone } from "../static/duotone/g.js";
import { GripDotsIconLight as GripDotsIconLightSharp, GripDotsIconRegular as GripDotsIconRegularSharp, GripDotsIconSolid as GripDotsIconSolidSharp, GripDotsIconThin as GripDotsIconThinSharp } from "../static/sharp/g.js";
import { GripDotsIconLight as GripDotsIconLightSharpDuotone, GripDotsIconRegular as GripDotsIconRegularSharpDuotone, GripDotsIconSolid as GripDotsIconSolidSharpDuotone, GripDotsIconThin as GripDotsIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GripDotsIconLightClassic,
    "regular": GripDotsIconRegularClassic,
    "solid": GripDotsIconSolidClassic,
    "thin": GripDotsIconThinClassic,
  },
  "duotone": {
    "default": GripDotsIconDefaultDuotone,
    "light": GripDotsIconLightDuotone,
    "regular": GripDotsIconRegularDuotone,
    "thin": GripDotsIconThinDuotone,
  },
  "sharp": {
    "light": GripDotsIconLightSharp,
    "regular": GripDotsIconRegularSharp,
    "solid": GripDotsIconSolidSharp,
    "thin": GripDotsIconThinSharp,
  },
  "sharp-duotone": {
    "light": GripDotsIconLightSharpDuotone,
    "regular": GripDotsIconRegularSharpDuotone,
    "solid": GripDotsIconSolidSharpDuotone,
    "thin": GripDotsIconThinSharpDuotone,
  },
};

export const GripDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

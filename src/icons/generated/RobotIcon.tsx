import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RobotIconLight as RobotIconLightClassic, RobotIconRegular as RobotIconRegularClassic, RobotIconSolid as RobotIconSolidClassic, RobotIconThin as RobotIconThinClassic } from "../static/classic/r.js";
import { RobotIconDefault as RobotIconDefaultDuotone, RobotIconLight as RobotIconLightDuotone, RobotIconRegular as RobotIconRegularDuotone, RobotIconThin as RobotIconThinDuotone } from "../static/duotone/r.js";
import { RobotIconLight as RobotIconLightSharp, RobotIconRegular as RobotIconRegularSharp, RobotIconSolid as RobotIconSolidSharp, RobotIconThin as RobotIconThinSharp } from "../static/sharp/r.js";
import { RobotIconLight as RobotIconLightSharpDuotone, RobotIconRegular as RobotIconRegularSharpDuotone, RobotIconSolid as RobotIconSolidSharpDuotone, RobotIconThin as RobotIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RobotIconLightClassic,
    "regular": RobotIconRegularClassic,
    "solid": RobotIconSolidClassic,
    "thin": RobotIconThinClassic,
  },
  "duotone": {
    "default": RobotIconDefaultDuotone,
    "light": RobotIconLightDuotone,
    "regular": RobotIconRegularDuotone,
    "thin": RobotIconThinDuotone,
  },
  "sharp": {
    "light": RobotIconLightSharp,
    "regular": RobotIconRegularSharp,
    "solid": RobotIconSolidSharp,
    "thin": RobotIconThinSharp,
  },
  "sharp-duotone": {
    "light": RobotIconLightSharpDuotone,
    "regular": RobotIconRegularSharpDuotone,
    "solid": RobotIconSolidSharpDuotone,
    "thin": RobotIconThinSharpDuotone,
  },
};

export const RobotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

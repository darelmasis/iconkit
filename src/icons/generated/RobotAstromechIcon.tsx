import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RobotAstromechIconLight as RobotAstromechIconLightClassic, RobotAstromechIconRegular as RobotAstromechIconRegularClassic, RobotAstromechIconSolid as RobotAstromechIconSolidClassic, RobotAstromechIconThin as RobotAstromechIconThinClassic } from "../static/classic/r.js";
import { RobotAstromechIconDefault as RobotAstromechIconDefaultDuotone, RobotAstromechIconLight as RobotAstromechIconLightDuotone, RobotAstromechIconRegular as RobotAstromechIconRegularDuotone, RobotAstromechIconThin as RobotAstromechIconThinDuotone } from "../static/duotone/r.js";
import { RobotAstromechIconLight as RobotAstromechIconLightSharp, RobotAstromechIconRegular as RobotAstromechIconRegularSharp, RobotAstromechIconSolid as RobotAstromechIconSolidSharp, RobotAstromechIconThin as RobotAstromechIconThinSharp } from "../static/sharp/r.js";
import { RobotAstromechIconLight as RobotAstromechIconLightSharpDuotone, RobotAstromechIconRegular as RobotAstromechIconRegularSharpDuotone, RobotAstromechIconSolid as RobotAstromechIconSolidSharpDuotone, RobotAstromechIconThin as RobotAstromechIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RobotAstromechIconLightClassic,
    "regular": RobotAstromechIconRegularClassic,
    "solid": RobotAstromechIconSolidClassic,
    "thin": RobotAstromechIconThinClassic,
  },
  "duotone": {
    "default": RobotAstromechIconDefaultDuotone,
    "light": RobotAstromechIconLightDuotone,
    "regular": RobotAstromechIconRegularDuotone,
    "thin": RobotAstromechIconThinDuotone,
  },
  "sharp": {
    "light": RobotAstromechIconLightSharp,
    "regular": RobotAstromechIconRegularSharp,
    "solid": RobotAstromechIconSolidSharp,
    "thin": RobotAstromechIconThinSharp,
  },
  "sharp-duotone": {
    "light": RobotAstromechIconLightSharpDuotone,
    "regular": RobotAstromechIconRegularSharpDuotone,
    "solid": RobotAstromechIconSolidSharpDuotone,
    "thin": RobotAstromechIconThinSharpDuotone,
  },
};

export const RobotAstromechIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

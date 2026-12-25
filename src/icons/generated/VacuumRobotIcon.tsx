import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VacuumRobotIconLight as VacuumRobotIconLightClassic, VacuumRobotIconRegular as VacuumRobotIconRegularClassic, VacuumRobotIconSolid as VacuumRobotIconSolidClassic, VacuumRobotIconThin as VacuumRobotIconThinClassic } from "../static/classic/v.js";
import { VacuumRobotIconDefault as VacuumRobotIconDefaultDuotone, VacuumRobotIconLight as VacuumRobotIconLightDuotone, VacuumRobotIconRegular as VacuumRobotIconRegularDuotone, VacuumRobotIconThin as VacuumRobotIconThinDuotone } from "../static/duotone/v.js";
import { VacuumRobotIconLight as VacuumRobotIconLightSharp, VacuumRobotIconRegular as VacuumRobotIconRegularSharp, VacuumRobotIconSolid as VacuumRobotIconSolidSharp, VacuumRobotIconThin as VacuumRobotIconThinSharp } from "../static/sharp/v.js";
import { VacuumRobotIconLight as VacuumRobotIconLightSharpDuotone, VacuumRobotIconRegular as VacuumRobotIconRegularSharpDuotone, VacuumRobotIconSolid as VacuumRobotIconSolidSharpDuotone, VacuumRobotIconThin as VacuumRobotIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VacuumRobotIconLightClassic,
    "regular": VacuumRobotIconRegularClassic,
    "solid": VacuumRobotIconSolidClassic,
    "thin": VacuumRobotIconThinClassic,
  },
  "duotone": {
    "default": VacuumRobotIconDefaultDuotone,
    "light": VacuumRobotIconLightDuotone,
    "regular": VacuumRobotIconRegularDuotone,
    "thin": VacuumRobotIconThinDuotone,
  },
  "sharp": {
    "light": VacuumRobotIconLightSharp,
    "regular": VacuumRobotIconRegularSharp,
    "solid": VacuumRobotIconSolidSharp,
    "thin": VacuumRobotIconThinSharp,
  },
  "sharp-duotone": {
    "light": VacuumRobotIconLightSharpDuotone,
    "regular": VacuumRobotIconRegularSharpDuotone,
    "solid": VacuumRobotIconSolidSharpDuotone,
    "thin": VacuumRobotIconThinSharpDuotone,
  },
};

export const VacuumRobotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

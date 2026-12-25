import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VacuumIconLight as VacuumIconLightClassic, VacuumIconRegular as VacuumIconRegularClassic, VacuumIconSolid as VacuumIconSolidClassic, VacuumIconThin as VacuumIconThinClassic } from "../static/classic/v.js";
import { VacuumIconDefault as VacuumIconDefaultDuotone, VacuumIconLight as VacuumIconLightDuotone, VacuumIconRegular as VacuumIconRegularDuotone, VacuumIconThin as VacuumIconThinDuotone } from "../static/duotone/v.js";
import { VacuumIconLight as VacuumIconLightSharp, VacuumIconRegular as VacuumIconRegularSharp, VacuumIconSolid as VacuumIconSolidSharp, VacuumIconThin as VacuumIconThinSharp } from "../static/sharp/v.js";
import { VacuumIconLight as VacuumIconLightSharpDuotone, VacuumIconRegular as VacuumIconRegularSharpDuotone, VacuumIconSolid as VacuumIconSolidSharpDuotone, VacuumIconThin as VacuumIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VacuumIconLightClassic,
    "regular": VacuumIconRegularClassic,
    "solid": VacuumIconSolidClassic,
    "thin": VacuumIconThinClassic,
  },
  "duotone": {
    "default": VacuumIconDefaultDuotone,
    "light": VacuumIconLightDuotone,
    "regular": VacuumIconRegularDuotone,
    "thin": VacuumIconThinDuotone,
  },
  "sharp": {
    "light": VacuumIconLightSharp,
    "regular": VacuumIconRegularSharp,
    "solid": VacuumIconSolidSharp,
    "thin": VacuumIconThinSharp,
  },
  "sharp-duotone": {
    "light": VacuumIconLightSharpDuotone,
    "regular": VacuumIconRegularSharpDuotone,
    "solid": VacuumIconSolidSharpDuotone,
    "thin": VacuumIconThinSharpDuotone,
  },
};

export const VacuumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

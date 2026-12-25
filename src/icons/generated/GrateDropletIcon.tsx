import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GrateDropletIconLight as GrateDropletIconLightClassic, GrateDropletIconRegular as GrateDropletIconRegularClassic, GrateDropletIconSolid as GrateDropletIconSolidClassic, GrateDropletIconThin as GrateDropletIconThinClassic } from "../static/classic/g.js";
import { GrateDropletIconDefault as GrateDropletIconDefaultDuotone, GrateDropletIconLight as GrateDropletIconLightDuotone, GrateDropletIconRegular as GrateDropletIconRegularDuotone, GrateDropletIconThin as GrateDropletIconThinDuotone } from "../static/duotone/g.js";
import { GrateDropletIconLight as GrateDropletIconLightSharp, GrateDropletIconRegular as GrateDropletIconRegularSharp, GrateDropletIconSolid as GrateDropletIconSolidSharp, GrateDropletIconThin as GrateDropletIconThinSharp } from "../static/sharp/g.js";
import { GrateDropletIconLight as GrateDropletIconLightSharpDuotone, GrateDropletIconRegular as GrateDropletIconRegularSharpDuotone, GrateDropletIconSolid as GrateDropletIconSolidSharpDuotone, GrateDropletIconThin as GrateDropletIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GrateDropletIconLightClassic,
    "regular": GrateDropletIconRegularClassic,
    "solid": GrateDropletIconSolidClassic,
    "thin": GrateDropletIconThinClassic,
  },
  "duotone": {
    "default": GrateDropletIconDefaultDuotone,
    "light": GrateDropletIconLightDuotone,
    "regular": GrateDropletIconRegularDuotone,
    "thin": GrateDropletIconThinDuotone,
  },
  "sharp": {
    "light": GrateDropletIconLightSharp,
    "regular": GrateDropletIconRegularSharp,
    "solid": GrateDropletIconSolidSharp,
    "thin": GrateDropletIconThinSharp,
  },
  "sharp-duotone": {
    "light": GrateDropletIconLightSharpDuotone,
    "regular": GrateDropletIconRegularSharpDuotone,
    "solid": GrateDropletIconSolidSharpDuotone,
    "thin": GrateDropletIconThinSharpDuotone,
  },
};

export const GrateDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

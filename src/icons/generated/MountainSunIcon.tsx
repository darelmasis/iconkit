import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MountainSunIconLight as MountainSunIconLightClassic, MountainSunIconRegular as MountainSunIconRegularClassic, MountainSunIconSolid as MountainSunIconSolidClassic, MountainSunIconThin as MountainSunIconThinClassic } from "../static/classic/m.js";
import { MountainSunIconDefault as MountainSunIconDefaultDuotone, MountainSunIconLight as MountainSunIconLightDuotone, MountainSunIconRegular as MountainSunIconRegularDuotone, MountainSunIconThin as MountainSunIconThinDuotone } from "../static/duotone/m.js";
import { MountainSunIconLight as MountainSunIconLightSharp, MountainSunIconRegular as MountainSunIconRegularSharp, MountainSunIconSolid as MountainSunIconSolidSharp, MountainSunIconThin as MountainSunIconThinSharp } from "../static/sharp/m.js";
import { MountainSunIconLight as MountainSunIconLightSharpDuotone, MountainSunIconRegular as MountainSunIconRegularSharpDuotone, MountainSunIconSolid as MountainSunIconSolidSharpDuotone, MountainSunIconThin as MountainSunIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MountainSunIconLightClassic,
    "regular": MountainSunIconRegularClassic,
    "solid": MountainSunIconSolidClassic,
    "thin": MountainSunIconThinClassic,
  },
  "duotone": {
    "default": MountainSunIconDefaultDuotone,
    "light": MountainSunIconLightDuotone,
    "regular": MountainSunIconRegularDuotone,
    "thin": MountainSunIconThinDuotone,
  },
  "sharp": {
    "light": MountainSunIconLightSharp,
    "regular": MountainSunIconRegularSharp,
    "solid": MountainSunIconSolidSharp,
    "thin": MountainSunIconThinSharp,
  },
  "sharp-duotone": {
    "light": MountainSunIconLightSharpDuotone,
    "regular": MountainSunIconRegularSharpDuotone,
    "solid": MountainSunIconSolidSharpDuotone,
    "thin": MountainSunIconThinSharpDuotone,
  },
};

export const MountainSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MountainIconLight as MountainIconLightClassic, MountainIconRegular as MountainIconRegularClassic, MountainIconSolid as MountainIconSolidClassic, MountainIconThin as MountainIconThinClassic } from "../static/classic/m.js";
import { MountainIconDefault as MountainIconDefaultDuotone, MountainIconLight as MountainIconLightDuotone, MountainIconRegular as MountainIconRegularDuotone, MountainIconThin as MountainIconThinDuotone } from "../static/duotone/m.js";
import { MountainIconLight as MountainIconLightSharp, MountainIconRegular as MountainIconRegularSharp, MountainIconSolid as MountainIconSolidSharp, MountainIconThin as MountainIconThinSharp } from "../static/sharp/m.js";
import { MountainIconLight as MountainIconLightSharpDuotone, MountainIconRegular as MountainIconRegularSharpDuotone, MountainIconSolid as MountainIconSolidSharpDuotone, MountainIconThin as MountainIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MountainIconLightClassic,
    "regular": MountainIconRegularClassic,
    "solid": MountainIconSolidClassic,
    "thin": MountainIconThinClassic,
  },
  "duotone": {
    "default": MountainIconDefaultDuotone,
    "light": MountainIconLightDuotone,
    "regular": MountainIconRegularDuotone,
    "thin": MountainIconThinDuotone,
  },
  "sharp": {
    "light": MountainIconLightSharp,
    "regular": MountainIconRegularSharp,
    "solid": MountainIconSolidSharp,
    "thin": MountainIconThinSharp,
  },
  "sharp-duotone": {
    "light": MountainIconLightSharpDuotone,
    "regular": MountainIconRegularSharpDuotone,
    "solid": MountainIconSolidSharpDuotone,
    "thin": MountainIconThinSharpDuotone,
  },
};

export const MountainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

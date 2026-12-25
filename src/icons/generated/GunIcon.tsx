import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GunIconLight as GunIconLightClassic, GunIconRegular as GunIconRegularClassic, GunIconSolid as GunIconSolidClassic, GunIconThin as GunIconThinClassic } from "../static/classic/g.js";
import { GunIconDefault as GunIconDefaultDuotone, GunIconLight as GunIconLightDuotone, GunIconRegular as GunIconRegularDuotone, GunIconThin as GunIconThinDuotone } from "../static/duotone/g.js";
import { GunIconLight as GunIconLightSharp, GunIconRegular as GunIconRegularSharp, GunIconSolid as GunIconSolidSharp, GunIconThin as GunIconThinSharp } from "../static/sharp/g.js";
import { GunIconLight as GunIconLightSharpDuotone, GunIconRegular as GunIconRegularSharpDuotone, GunIconSolid as GunIconSolidSharpDuotone, GunIconThin as GunIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GunIconLightClassic,
    "regular": GunIconRegularClassic,
    "solid": GunIconSolidClassic,
    "thin": GunIconThinClassic,
  },
  "duotone": {
    "default": GunIconDefaultDuotone,
    "light": GunIconLightDuotone,
    "regular": GunIconRegularDuotone,
    "thin": GunIconThinDuotone,
  },
  "sharp": {
    "light": GunIconLightSharp,
    "regular": GunIconRegularSharp,
    "solid": GunIconSolidSharp,
    "thin": GunIconThinSharp,
  },
  "sharp-duotone": {
    "light": GunIconLightSharpDuotone,
    "regular": GunIconRegularSharpDuotone,
    "solid": GunIconSolidSharpDuotone,
    "thin": GunIconThinSharpDuotone,
  },
};

export const GunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

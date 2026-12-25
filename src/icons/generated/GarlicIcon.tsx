import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GarlicIconLight as GarlicIconLightClassic, GarlicIconRegular as GarlicIconRegularClassic, GarlicIconSolid as GarlicIconSolidClassic, GarlicIconThin as GarlicIconThinClassic } from "../static/classic/g.js";
import { GarlicIconDefault as GarlicIconDefaultDuotone, GarlicIconLight as GarlicIconLightDuotone, GarlicIconRegular as GarlicIconRegularDuotone, GarlicIconThin as GarlicIconThinDuotone } from "../static/duotone/g.js";
import { GarlicIconLight as GarlicIconLightSharp, GarlicIconRegular as GarlicIconRegularSharp, GarlicIconSolid as GarlicIconSolidSharp, GarlicIconThin as GarlicIconThinSharp } from "../static/sharp/g.js";
import { GarlicIconLight as GarlicIconLightSharpDuotone, GarlicIconRegular as GarlicIconRegularSharpDuotone, GarlicIconSolid as GarlicIconSolidSharpDuotone, GarlicIconThin as GarlicIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GarlicIconLightClassic,
    "regular": GarlicIconRegularClassic,
    "solid": GarlicIconSolidClassic,
    "thin": GarlicIconThinClassic,
  },
  "duotone": {
    "default": GarlicIconDefaultDuotone,
    "light": GarlicIconLightDuotone,
    "regular": GarlicIconRegularDuotone,
    "thin": GarlicIconThinDuotone,
  },
  "sharp": {
    "light": GarlicIconLightSharp,
    "regular": GarlicIconRegularSharp,
    "solid": GarlicIconSolidSharp,
    "thin": GarlicIconThinSharp,
  },
  "sharp-duotone": {
    "light": GarlicIconLightSharpDuotone,
    "regular": GarlicIconRegularSharpDuotone,
    "solid": GarlicIconSolidSharpDuotone,
    "thin": GarlicIconThinSharpDuotone,
  },
};

export const GarlicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

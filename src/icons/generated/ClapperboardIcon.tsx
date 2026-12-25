import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClapperboardIconLight as ClapperboardIconLightClassic, ClapperboardIconRegular as ClapperboardIconRegularClassic, ClapperboardIconSolid as ClapperboardIconSolidClassic, ClapperboardIconThin as ClapperboardIconThinClassic } from "../static/classic/c.js";
import { ClapperboardIconDefault as ClapperboardIconDefaultDuotone, ClapperboardIconLight as ClapperboardIconLightDuotone, ClapperboardIconRegular as ClapperboardIconRegularDuotone, ClapperboardIconThin as ClapperboardIconThinDuotone } from "../static/duotone/c.js";
import { ClapperboardIconLight as ClapperboardIconLightSharp, ClapperboardIconRegular as ClapperboardIconRegularSharp, ClapperboardIconSolid as ClapperboardIconSolidSharp, ClapperboardIconThin as ClapperboardIconThinSharp } from "../static/sharp/c.js";
import { ClapperboardIconLight as ClapperboardIconLightSharpDuotone, ClapperboardIconRegular as ClapperboardIconRegularSharpDuotone, ClapperboardIconSolid as ClapperboardIconSolidSharpDuotone, ClapperboardIconThin as ClapperboardIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClapperboardIconLightClassic,
    "regular": ClapperboardIconRegularClassic,
    "solid": ClapperboardIconSolidClassic,
    "thin": ClapperboardIconThinClassic,
  },
  "duotone": {
    "default": ClapperboardIconDefaultDuotone,
    "light": ClapperboardIconLightDuotone,
    "regular": ClapperboardIconRegularDuotone,
    "thin": ClapperboardIconThinDuotone,
  },
  "sharp": {
    "light": ClapperboardIconLightSharp,
    "regular": ClapperboardIconRegularSharp,
    "solid": ClapperboardIconSolidSharp,
    "thin": ClapperboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClapperboardIconLightSharpDuotone,
    "regular": ClapperboardIconRegularSharpDuotone,
    "solid": ClapperboardIconSolidSharpDuotone,
    "thin": ClapperboardIconThinSharpDuotone,
  },
};

export const ClapperboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

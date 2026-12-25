import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClapperboardPlayIconLight as ClapperboardPlayIconLightClassic, ClapperboardPlayIconRegular as ClapperboardPlayIconRegularClassic, ClapperboardPlayIconSolid as ClapperboardPlayIconSolidClassic, ClapperboardPlayIconThin as ClapperboardPlayIconThinClassic } from "../static/classic/c.js";
import { ClapperboardPlayIconDefault as ClapperboardPlayIconDefaultDuotone, ClapperboardPlayIconLight as ClapperboardPlayIconLightDuotone, ClapperboardPlayIconRegular as ClapperboardPlayIconRegularDuotone, ClapperboardPlayIconThin as ClapperboardPlayIconThinDuotone } from "../static/duotone/c.js";
import { ClapperboardPlayIconLight as ClapperboardPlayIconLightSharp, ClapperboardPlayIconRegular as ClapperboardPlayIconRegularSharp, ClapperboardPlayIconSolid as ClapperboardPlayIconSolidSharp, ClapperboardPlayIconThin as ClapperboardPlayIconThinSharp } from "../static/sharp/c.js";
import { ClapperboardPlayIconLight as ClapperboardPlayIconLightSharpDuotone, ClapperboardPlayIconRegular as ClapperboardPlayIconRegularSharpDuotone, ClapperboardPlayIconSolid as ClapperboardPlayIconSolidSharpDuotone, ClapperboardPlayIconThin as ClapperboardPlayIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClapperboardPlayIconLightClassic,
    "regular": ClapperboardPlayIconRegularClassic,
    "solid": ClapperboardPlayIconSolidClassic,
    "thin": ClapperboardPlayIconThinClassic,
  },
  "duotone": {
    "default": ClapperboardPlayIconDefaultDuotone,
    "light": ClapperboardPlayIconLightDuotone,
    "regular": ClapperboardPlayIconRegularDuotone,
    "thin": ClapperboardPlayIconThinDuotone,
  },
  "sharp": {
    "light": ClapperboardPlayIconLightSharp,
    "regular": ClapperboardPlayIconRegularSharp,
    "solid": ClapperboardPlayIconSolidSharp,
    "thin": ClapperboardPlayIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClapperboardPlayIconLightSharpDuotone,
    "regular": ClapperboardPlayIconRegularSharpDuotone,
    "solid": ClapperboardPlayIconSolidSharpDuotone,
    "thin": ClapperboardPlayIconThinSharpDuotone,
  },
};

export const ClapperboardPlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

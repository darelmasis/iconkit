import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CowbellIconLight as CowbellIconLightClassic, CowbellIconRegular as CowbellIconRegularClassic, CowbellIconSolid as CowbellIconSolidClassic, CowbellIconThin as CowbellIconThinClassic } from "../static/classic/c.js";
import { CowbellIconDefault as CowbellIconDefaultDuotone, CowbellIconLight as CowbellIconLightDuotone, CowbellIconRegular as CowbellIconRegularDuotone, CowbellIconThin as CowbellIconThinDuotone } from "../static/duotone/c.js";
import { CowbellIconLight as CowbellIconLightSharp, CowbellIconRegular as CowbellIconRegularSharp, CowbellIconSolid as CowbellIconSolidSharp, CowbellIconThin as CowbellIconThinSharp } from "../static/sharp/c.js";
import { CowbellIconLight as CowbellIconLightSharpDuotone, CowbellIconRegular as CowbellIconRegularSharpDuotone, CowbellIconSolid as CowbellIconSolidSharpDuotone, CowbellIconThin as CowbellIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CowbellIconLightClassic,
    "regular": CowbellIconRegularClassic,
    "solid": CowbellIconSolidClassic,
    "thin": CowbellIconThinClassic,
  },
  "duotone": {
    "default": CowbellIconDefaultDuotone,
    "light": CowbellIconLightDuotone,
    "regular": CowbellIconRegularDuotone,
    "thin": CowbellIconThinDuotone,
  },
  "sharp": {
    "light": CowbellIconLightSharp,
    "regular": CowbellIconRegularSharp,
    "solid": CowbellIconSolidSharp,
    "thin": CowbellIconThinSharp,
  },
  "sharp-duotone": {
    "light": CowbellIconLightSharpDuotone,
    "regular": CowbellIconRegularSharpDuotone,
    "solid": CowbellIconSolidSharpDuotone,
    "thin": CowbellIconThinSharpDuotone,
  },
};

export const CowbellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

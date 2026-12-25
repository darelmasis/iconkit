import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CowIconLight as CowIconLightClassic, CowIconRegular as CowIconRegularClassic, CowIconSolid as CowIconSolidClassic, CowIconThin as CowIconThinClassic } from "../static/classic/c.js";
import { CowIconDefault as CowIconDefaultDuotone, CowIconLight as CowIconLightDuotone, CowIconRegular as CowIconRegularDuotone, CowIconThin as CowIconThinDuotone } from "../static/duotone/c.js";
import { CowIconLight as CowIconLightSharp, CowIconRegular as CowIconRegularSharp, CowIconSolid as CowIconSolidSharp, CowIconThin as CowIconThinSharp } from "../static/sharp/c.js";
import { CowIconLight as CowIconLightSharpDuotone, CowIconRegular as CowIconRegularSharpDuotone, CowIconSolid as CowIconSolidSharpDuotone, CowIconThin as CowIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CowIconLightClassic,
    "regular": CowIconRegularClassic,
    "solid": CowIconSolidClassic,
    "thin": CowIconThinClassic,
  },
  "duotone": {
    "default": CowIconDefaultDuotone,
    "light": CowIconLightDuotone,
    "regular": CowIconRegularDuotone,
    "thin": CowIconThinDuotone,
  },
  "sharp": {
    "light": CowIconLightSharp,
    "regular": CowIconRegularSharp,
    "solid": CowIconSolidSharp,
    "thin": CowIconThinSharp,
  },
  "sharp-duotone": {
    "light": CowIconLightSharpDuotone,
    "regular": CowIconRegularSharpDuotone,
    "solid": CowIconSolidSharpDuotone,
    "thin": CowIconThinSharpDuotone,
  },
};

export const CowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

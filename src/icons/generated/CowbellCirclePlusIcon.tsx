import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CowbellCirclePlusIconLight as CowbellCirclePlusIconLightClassic, CowbellCirclePlusIconRegular as CowbellCirclePlusIconRegularClassic, CowbellCirclePlusIconSolid as CowbellCirclePlusIconSolidClassic, CowbellCirclePlusIconThin as CowbellCirclePlusIconThinClassic } from "../static/classic/c.js";
import { CowbellCirclePlusIconDefault as CowbellCirclePlusIconDefaultDuotone, CowbellCirclePlusIconLight as CowbellCirclePlusIconLightDuotone, CowbellCirclePlusIconRegular as CowbellCirclePlusIconRegularDuotone, CowbellCirclePlusIconThin as CowbellCirclePlusIconThinDuotone } from "../static/duotone/c.js";
import { CowbellCirclePlusIconLight as CowbellCirclePlusIconLightSharp, CowbellCirclePlusIconRegular as CowbellCirclePlusIconRegularSharp, CowbellCirclePlusIconSolid as CowbellCirclePlusIconSolidSharp, CowbellCirclePlusIconThin as CowbellCirclePlusIconThinSharp } from "../static/sharp/c.js";
import { CowbellCirclePlusIconLight as CowbellCirclePlusIconLightSharpDuotone, CowbellCirclePlusIconRegular as CowbellCirclePlusIconRegularSharpDuotone, CowbellCirclePlusIconSolid as CowbellCirclePlusIconSolidSharpDuotone, CowbellCirclePlusIconThin as CowbellCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CowbellCirclePlusIconLightClassic,
    "regular": CowbellCirclePlusIconRegularClassic,
    "solid": CowbellCirclePlusIconSolidClassic,
    "thin": CowbellCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": CowbellCirclePlusIconDefaultDuotone,
    "light": CowbellCirclePlusIconLightDuotone,
    "regular": CowbellCirclePlusIconRegularDuotone,
    "thin": CowbellCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": CowbellCirclePlusIconLightSharp,
    "regular": CowbellCirclePlusIconRegularSharp,
    "solid": CowbellCirclePlusIconSolidSharp,
    "thin": CowbellCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CowbellCirclePlusIconLightSharpDuotone,
    "regular": CowbellCirclePlusIconRegularSharpDuotone,
    "solid": CowbellCirclePlusIconSolidSharpDuotone,
    "thin": CowbellCirclePlusIconThinSharpDuotone,
  },
};

export const CowbellCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

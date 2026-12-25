import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LaptopMobileIconLight as LaptopMobileIconLightClassic, LaptopMobileIconRegular as LaptopMobileIconRegularClassic, LaptopMobileIconSolid as LaptopMobileIconSolidClassic, LaptopMobileIconThin as LaptopMobileIconThinClassic } from "../static/classic/l.js";
import { LaptopMobileIconDefault as LaptopMobileIconDefaultDuotone, LaptopMobileIconLight as LaptopMobileIconLightDuotone, LaptopMobileIconRegular as LaptopMobileIconRegularDuotone, LaptopMobileIconThin as LaptopMobileIconThinDuotone } from "../static/duotone/l.js";
import { LaptopMobileIconLight as LaptopMobileIconLightSharp, LaptopMobileIconRegular as LaptopMobileIconRegularSharp, LaptopMobileIconSolid as LaptopMobileIconSolidSharp, LaptopMobileIconThin as LaptopMobileIconThinSharp } from "../static/sharp/l.js";
import { LaptopMobileIconLight as LaptopMobileIconLightSharpDuotone, LaptopMobileIconRegular as LaptopMobileIconRegularSharpDuotone, LaptopMobileIconSolid as LaptopMobileIconSolidSharpDuotone, LaptopMobileIconThin as LaptopMobileIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LaptopMobileIconLightClassic,
    "regular": LaptopMobileIconRegularClassic,
    "solid": LaptopMobileIconSolidClassic,
    "thin": LaptopMobileIconThinClassic,
  },
  "duotone": {
    "default": LaptopMobileIconDefaultDuotone,
    "light": LaptopMobileIconLightDuotone,
    "regular": LaptopMobileIconRegularDuotone,
    "thin": LaptopMobileIconThinDuotone,
  },
  "sharp": {
    "light": LaptopMobileIconLightSharp,
    "regular": LaptopMobileIconRegularSharp,
    "solid": LaptopMobileIconSolidSharp,
    "thin": LaptopMobileIconThinSharp,
  },
  "sharp-duotone": {
    "light": LaptopMobileIconLightSharpDuotone,
    "regular": LaptopMobileIconRegularSharpDuotone,
    "solid": LaptopMobileIconSolidSharpDuotone,
    "thin": LaptopMobileIconThinSharpDuotone,
  },
};

export const LaptopMobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

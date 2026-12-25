import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LaptopCodeIconLight as LaptopCodeIconLightClassic, LaptopCodeIconRegular as LaptopCodeIconRegularClassic, LaptopCodeIconSolid as LaptopCodeIconSolidClassic, LaptopCodeIconThin as LaptopCodeIconThinClassic } from "../static/classic/l.js";
import { LaptopCodeIconDefault as LaptopCodeIconDefaultDuotone, LaptopCodeIconLight as LaptopCodeIconLightDuotone, LaptopCodeIconRegular as LaptopCodeIconRegularDuotone, LaptopCodeIconThin as LaptopCodeIconThinDuotone } from "../static/duotone/l.js";
import { LaptopCodeIconLight as LaptopCodeIconLightSharp, LaptopCodeIconRegular as LaptopCodeIconRegularSharp, LaptopCodeIconSolid as LaptopCodeIconSolidSharp, LaptopCodeIconThin as LaptopCodeIconThinSharp } from "../static/sharp/l.js";
import { LaptopCodeIconLight as LaptopCodeIconLightSharpDuotone, LaptopCodeIconRegular as LaptopCodeIconRegularSharpDuotone, LaptopCodeIconSolid as LaptopCodeIconSolidSharpDuotone, LaptopCodeIconThin as LaptopCodeIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LaptopCodeIconLightClassic,
    "regular": LaptopCodeIconRegularClassic,
    "solid": LaptopCodeIconSolidClassic,
    "thin": LaptopCodeIconThinClassic,
  },
  "duotone": {
    "default": LaptopCodeIconDefaultDuotone,
    "light": LaptopCodeIconLightDuotone,
    "regular": LaptopCodeIconRegularDuotone,
    "thin": LaptopCodeIconThinDuotone,
  },
  "sharp": {
    "light": LaptopCodeIconLightSharp,
    "regular": LaptopCodeIconRegularSharp,
    "solid": LaptopCodeIconSolidSharp,
    "thin": LaptopCodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": LaptopCodeIconLightSharpDuotone,
    "regular": LaptopCodeIconRegularSharpDuotone,
    "solid": LaptopCodeIconSolidSharpDuotone,
    "thin": LaptopCodeIconThinSharpDuotone,
  },
};

export const LaptopCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

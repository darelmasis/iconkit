import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LaptopBinaryIconLight as LaptopBinaryIconLightClassic, LaptopBinaryIconRegular as LaptopBinaryIconRegularClassic, LaptopBinaryIconSolid as LaptopBinaryIconSolidClassic, LaptopBinaryIconThin as LaptopBinaryIconThinClassic } from "../static/classic/l.js";
import { LaptopBinaryIconDefault as LaptopBinaryIconDefaultDuotone, LaptopBinaryIconLight as LaptopBinaryIconLightDuotone, LaptopBinaryIconRegular as LaptopBinaryIconRegularDuotone, LaptopBinaryIconThin as LaptopBinaryIconThinDuotone } from "../static/duotone/l.js";
import { LaptopBinaryIconLight as LaptopBinaryIconLightSharp, LaptopBinaryIconRegular as LaptopBinaryIconRegularSharp, LaptopBinaryIconSolid as LaptopBinaryIconSolidSharp, LaptopBinaryIconThin as LaptopBinaryIconThinSharp } from "../static/sharp/l.js";
import { LaptopBinaryIconLight as LaptopBinaryIconLightSharpDuotone, LaptopBinaryIconRegular as LaptopBinaryIconRegularSharpDuotone, LaptopBinaryIconSolid as LaptopBinaryIconSolidSharpDuotone, LaptopBinaryIconThin as LaptopBinaryIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LaptopBinaryIconLightClassic,
    "regular": LaptopBinaryIconRegularClassic,
    "solid": LaptopBinaryIconSolidClassic,
    "thin": LaptopBinaryIconThinClassic,
  },
  "duotone": {
    "default": LaptopBinaryIconDefaultDuotone,
    "light": LaptopBinaryIconLightDuotone,
    "regular": LaptopBinaryIconRegularDuotone,
    "thin": LaptopBinaryIconThinDuotone,
  },
  "sharp": {
    "light": LaptopBinaryIconLightSharp,
    "regular": LaptopBinaryIconRegularSharp,
    "solid": LaptopBinaryIconSolidSharp,
    "thin": LaptopBinaryIconThinSharp,
  },
  "sharp-duotone": {
    "light": LaptopBinaryIconLightSharpDuotone,
    "regular": LaptopBinaryIconRegularSharpDuotone,
    "solid": LaptopBinaryIconSolidSharpDuotone,
    "thin": LaptopBinaryIconThinSharpDuotone,
  },
};

export const LaptopBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LaptopFileIconLight as LaptopFileIconLightClassic, LaptopFileIconRegular as LaptopFileIconRegularClassic, LaptopFileIconSolid as LaptopFileIconSolidClassic, LaptopFileIconThin as LaptopFileIconThinClassic } from "../static/classic/l.js";
import { LaptopFileIconDefault as LaptopFileIconDefaultDuotone, LaptopFileIconLight as LaptopFileIconLightDuotone, LaptopFileIconRegular as LaptopFileIconRegularDuotone, LaptopFileIconThin as LaptopFileIconThinDuotone } from "../static/duotone/l.js";
import { LaptopFileIconLight as LaptopFileIconLightSharp, LaptopFileIconRegular as LaptopFileIconRegularSharp, LaptopFileIconSolid as LaptopFileIconSolidSharp, LaptopFileIconThin as LaptopFileIconThinSharp } from "../static/sharp/l.js";
import { LaptopFileIconLight as LaptopFileIconLightSharpDuotone, LaptopFileIconRegular as LaptopFileIconRegularSharpDuotone, LaptopFileIconSolid as LaptopFileIconSolidSharpDuotone, LaptopFileIconThin as LaptopFileIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LaptopFileIconLightClassic,
    "regular": LaptopFileIconRegularClassic,
    "solid": LaptopFileIconSolidClassic,
    "thin": LaptopFileIconThinClassic,
  },
  "duotone": {
    "default": LaptopFileIconDefaultDuotone,
    "light": LaptopFileIconLightDuotone,
    "regular": LaptopFileIconRegularDuotone,
    "thin": LaptopFileIconThinDuotone,
  },
  "sharp": {
    "light": LaptopFileIconLightSharp,
    "regular": LaptopFileIconRegularSharp,
    "solid": LaptopFileIconSolidSharp,
    "thin": LaptopFileIconThinSharp,
  },
  "sharp-duotone": {
    "light": LaptopFileIconLightSharpDuotone,
    "regular": LaptopFileIconRegularSharpDuotone,
    "solid": LaptopFileIconSolidSharpDuotone,
    "thin": LaptopFileIconThinSharpDuotone,
  },
};

export const LaptopFileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

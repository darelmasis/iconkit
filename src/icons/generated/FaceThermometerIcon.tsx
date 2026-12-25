import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceThermometerIconLight as FaceThermometerIconLightClassic, FaceThermometerIconRegular as FaceThermometerIconRegularClassic, FaceThermometerIconSolid as FaceThermometerIconSolidClassic, FaceThermometerIconThin as FaceThermometerIconThinClassic } from "../static/classic/f.js";
import { FaceThermometerIconDefault as FaceThermometerIconDefaultDuotone, FaceThermometerIconLight as FaceThermometerIconLightDuotone, FaceThermometerIconRegular as FaceThermometerIconRegularDuotone, FaceThermometerIconThin as FaceThermometerIconThinDuotone } from "../static/duotone/f.js";
import { FaceThermometerIconLight as FaceThermometerIconLightSharp, FaceThermometerIconRegular as FaceThermometerIconRegularSharp, FaceThermometerIconSolid as FaceThermometerIconSolidSharp, FaceThermometerIconThin as FaceThermometerIconThinSharp } from "../static/sharp/f.js";
import { FaceThermometerIconLight as FaceThermometerIconLightSharpDuotone, FaceThermometerIconRegular as FaceThermometerIconRegularSharpDuotone, FaceThermometerIconSolid as FaceThermometerIconSolidSharpDuotone, FaceThermometerIconThin as FaceThermometerIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceThermometerIconLightClassic,
    "regular": FaceThermometerIconRegularClassic,
    "solid": FaceThermometerIconSolidClassic,
    "thin": FaceThermometerIconThinClassic,
  },
  "duotone": {
    "default": FaceThermometerIconDefaultDuotone,
    "light": FaceThermometerIconLightDuotone,
    "regular": FaceThermometerIconRegularDuotone,
    "thin": FaceThermometerIconThinDuotone,
  },
  "sharp": {
    "light": FaceThermometerIconLightSharp,
    "regular": FaceThermometerIconRegularSharp,
    "solid": FaceThermometerIconSolidSharp,
    "thin": FaceThermometerIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceThermometerIconLightSharpDuotone,
    "regular": FaceThermometerIconRegularSharpDuotone,
    "solid": FaceThermometerIconSolidSharpDuotone,
    "thin": FaceThermometerIconThinSharpDuotone,
  },
};

export const FaceThermometerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

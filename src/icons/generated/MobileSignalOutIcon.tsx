import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileSignalOutIconLight as MobileSignalOutIconLightClassic, MobileSignalOutIconRegular as MobileSignalOutIconRegularClassic, MobileSignalOutIconSolid as MobileSignalOutIconSolidClassic, MobileSignalOutIconThin as MobileSignalOutIconThinClassic } from "../static/classic/m.js";
import { MobileSignalOutIconDefault as MobileSignalOutIconDefaultDuotone, MobileSignalOutIconLight as MobileSignalOutIconLightDuotone, MobileSignalOutIconRegular as MobileSignalOutIconRegularDuotone, MobileSignalOutIconThin as MobileSignalOutIconThinDuotone } from "../static/duotone/m.js";
import { MobileSignalOutIconLight as MobileSignalOutIconLightSharp, MobileSignalOutIconRegular as MobileSignalOutIconRegularSharp, MobileSignalOutIconSolid as MobileSignalOutIconSolidSharp, MobileSignalOutIconThin as MobileSignalOutIconThinSharp } from "../static/sharp/m.js";
import { MobileSignalOutIconLight as MobileSignalOutIconLightSharpDuotone, MobileSignalOutIconRegular as MobileSignalOutIconRegularSharpDuotone, MobileSignalOutIconSolid as MobileSignalOutIconSolidSharpDuotone, MobileSignalOutIconThin as MobileSignalOutIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileSignalOutIconLightClassic,
    "regular": MobileSignalOutIconRegularClassic,
    "solid": MobileSignalOutIconSolidClassic,
    "thin": MobileSignalOutIconThinClassic,
  },
  "duotone": {
    "default": MobileSignalOutIconDefaultDuotone,
    "light": MobileSignalOutIconLightDuotone,
    "regular": MobileSignalOutIconRegularDuotone,
    "thin": MobileSignalOutIconThinDuotone,
  },
  "sharp": {
    "light": MobileSignalOutIconLightSharp,
    "regular": MobileSignalOutIconRegularSharp,
    "solid": MobileSignalOutIconSolidSharp,
    "thin": MobileSignalOutIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileSignalOutIconLightSharpDuotone,
    "regular": MobileSignalOutIconRegularSharpDuotone,
    "solid": MobileSignalOutIconSolidSharpDuotone,
    "thin": MobileSignalOutIconThinSharpDuotone,
  },
};

export const MobileSignalOutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

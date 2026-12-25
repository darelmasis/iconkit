import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileSignalIconLight as MobileSignalIconLightClassic, MobileSignalIconRegular as MobileSignalIconRegularClassic, MobileSignalIconSolid as MobileSignalIconSolidClassic, MobileSignalIconThin as MobileSignalIconThinClassic } from "../static/classic/m.js";
import { MobileSignalIconDefault as MobileSignalIconDefaultDuotone, MobileSignalIconLight as MobileSignalIconLightDuotone, MobileSignalIconRegular as MobileSignalIconRegularDuotone, MobileSignalIconThin as MobileSignalIconThinDuotone } from "../static/duotone/m.js";
import { MobileSignalIconLight as MobileSignalIconLightSharp, MobileSignalIconRegular as MobileSignalIconRegularSharp, MobileSignalIconSolid as MobileSignalIconSolidSharp, MobileSignalIconThin as MobileSignalIconThinSharp } from "../static/sharp/m.js";
import { MobileSignalIconLight as MobileSignalIconLightSharpDuotone, MobileSignalIconRegular as MobileSignalIconRegularSharpDuotone, MobileSignalIconSolid as MobileSignalIconSolidSharpDuotone, MobileSignalIconThin as MobileSignalIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileSignalIconLightClassic,
    "regular": MobileSignalIconRegularClassic,
    "solid": MobileSignalIconSolidClassic,
    "thin": MobileSignalIconThinClassic,
  },
  "duotone": {
    "default": MobileSignalIconDefaultDuotone,
    "light": MobileSignalIconLightDuotone,
    "regular": MobileSignalIconRegularDuotone,
    "thin": MobileSignalIconThinDuotone,
  },
  "sharp": {
    "light": MobileSignalIconLightSharp,
    "regular": MobileSignalIconRegularSharp,
    "solid": MobileSignalIconSolidSharp,
    "thin": MobileSignalIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileSignalIconLightSharpDuotone,
    "regular": MobileSignalIconRegularSharpDuotone,
    "solid": MobileSignalIconSolidSharpDuotone,
    "thin": MobileSignalIconThinSharpDuotone,
  },
};

export const MobileSignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

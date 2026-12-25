import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SimCardIconLight as SimCardIconLightClassic, SimCardIconRegular as SimCardIconRegularClassic, SimCardIconSolid as SimCardIconSolidClassic, SimCardIconThin as SimCardIconThinClassic } from "../static/classic/s.js";
import { SimCardIconDefault as SimCardIconDefaultDuotone, SimCardIconLight as SimCardIconLightDuotone, SimCardIconRegular as SimCardIconRegularDuotone, SimCardIconThin as SimCardIconThinDuotone } from "../static/duotone/s.js";
import { SimCardIconLight as SimCardIconLightSharp, SimCardIconRegular as SimCardIconRegularSharp, SimCardIconSolid as SimCardIconSolidSharp, SimCardIconThin as SimCardIconThinSharp } from "../static/sharp/s.js";
import { SimCardIconLight as SimCardIconLightSharpDuotone, SimCardIconRegular as SimCardIconRegularSharpDuotone, SimCardIconSolid as SimCardIconSolidSharpDuotone, SimCardIconThin as SimCardIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SimCardIconLightClassic,
    "regular": SimCardIconRegularClassic,
    "solid": SimCardIconSolidClassic,
    "thin": SimCardIconThinClassic,
  },
  "duotone": {
    "default": SimCardIconDefaultDuotone,
    "light": SimCardIconLightDuotone,
    "regular": SimCardIconRegularDuotone,
    "thin": SimCardIconThinDuotone,
  },
  "sharp": {
    "light": SimCardIconLightSharp,
    "regular": SimCardIconRegularSharp,
    "solid": SimCardIconSolidSharp,
    "thin": SimCardIconThinSharp,
  },
  "sharp-duotone": {
    "light": SimCardIconLightSharpDuotone,
    "regular": SimCardIconRegularSharpDuotone,
    "solid": SimCardIconSolidSharpDuotone,
    "thin": SimCardIconThinSharpDuotone,
  },
};

export const SimCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

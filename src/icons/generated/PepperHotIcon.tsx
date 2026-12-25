import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PepperHotIconLight as PepperHotIconLightClassic, PepperHotIconRegular as PepperHotIconRegularClassic, PepperHotIconSolid as PepperHotIconSolidClassic, PepperHotIconThin as PepperHotIconThinClassic } from "../static/classic/p.js";
import { PepperHotIconDefault as PepperHotIconDefaultDuotone, PepperHotIconLight as PepperHotIconLightDuotone, PepperHotIconRegular as PepperHotIconRegularDuotone, PepperHotIconThin as PepperHotIconThinDuotone } from "../static/duotone/p.js";
import { PepperHotIconLight as PepperHotIconLightSharp, PepperHotIconRegular as PepperHotIconRegularSharp, PepperHotIconSolid as PepperHotIconSolidSharp, PepperHotIconThin as PepperHotIconThinSharp } from "../static/sharp/p.js";
import { PepperHotIconLight as PepperHotIconLightSharpDuotone, PepperHotIconRegular as PepperHotIconRegularSharpDuotone, PepperHotIconSolid as PepperHotIconSolidSharpDuotone, PepperHotIconThin as PepperHotIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PepperHotIconLightClassic,
    "regular": PepperHotIconRegularClassic,
    "solid": PepperHotIconSolidClassic,
    "thin": PepperHotIconThinClassic,
  },
  "duotone": {
    "default": PepperHotIconDefaultDuotone,
    "light": PepperHotIconLightDuotone,
    "regular": PepperHotIconRegularDuotone,
    "thin": PepperHotIconThinDuotone,
  },
  "sharp": {
    "light": PepperHotIconLightSharp,
    "regular": PepperHotIconRegularSharp,
    "solid": PepperHotIconSolidSharp,
    "thin": PepperHotIconThinSharp,
  },
  "sharp-duotone": {
    "light": PepperHotIconLightSharpDuotone,
    "regular": PepperHotIconRegularSharpDuotone,
    "solid": PepperHotIconSolidSharpDuotone,
    "thin": PepperHotIconThinSharpDuotone,
  },
};

export const PepperHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

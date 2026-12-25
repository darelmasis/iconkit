import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AllergiesIconLight as AllergiesIconLightClassic, AllergiesIconRegular as AllergiesIconRegularClassic, AllergiesIconSolid as AllergiesIconSolidClassic, AllergiesIconThin as AllergiesIconThinClassic } from "../static/classic/a.js";
import { AllergiesIconDefault as AllergiesIconDefaultDuotone, AllergiesIconLight as AllergiesIconLightDuotone, AllergiesIconRegular as AllergiesIconRegularDuotone, AllergiesIconThin as AllergiesIconThinDuotone } from "../static/duotone/a.js";
import { AllergiesIconLight as AllergiesIconLightSharp, AllergiesIconRegular as AllergiesIconRegularSharp, AllergiesIconSolid as AllergiesIconSolidSharp, AllergiesIconThin as AllergiesIconThinSharp } from "../static/sharp/a.js";
import { AllergiesIconLight as AllergiesIconLightSharpDuotone, AllergiesIconRegular as AllergiesIconRegularSharpDuotone, AllergiesIconSolid as AllergiesIconSolidSharpDuotone, AllergiesIconThin as AllergiesIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AllergiesIconLightClassic,
    "regular": AllergiesIconRegularClassic,
    "solid": AllergiesIconSolidClassic,
    "thin": AllergiesIconThinClassic,
  },
  "duotone": {
    "default": AllergiesIconDefaultDuotone,
    "light": AllergiesIconLightDuotone,
    "regular": AllergiesIconRegularDuotone,
    "thin": AllergiesIconThinDuotone,
  },
  "sharp": {
    "light": AllergiesIconLightSharp,
    "regular": AllergiesIconRegularSharp,
    "solid": AllergiesIconSolidSharp,
    "thin": AllergiesIconThinSharp,
  },
  "sharp-duotone": {
    "light": AllergiesIconLightSharpDuotone,
    "regular": AllergiesIconRegularSharpDuotone,
    "solid": AllergiesIconSolidSharpDuotone,
    "thin": AllergiesIconThinSharpDuotone,
  },
};

export const AllergiesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

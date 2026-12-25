import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScrewdriverWrenchIconLight as ScrewdriverWrenchIconLightClassic, ScrewdriverWrenchIconRegular as ScrewdriverWrenchIconRegularClassic, ScrewdriverWrenchIconSolid as ScrewdriverWrenchIconSolidClassic, ScrewdriverWrenchIconThin as ScrewdriverWrenchIconThinClassic } from "../static/classic/s.js";
import { ScrewdriverWrenchIconDefault as ScrewdriverWrenchIconDefaultDuotone, ScrewdriverWrenchIconLight as ScrewdriverWrenchIconLightDuotone, ScrewdriverWrenchIconRegular as ScrewdriverWrenchIconRegularDuotone, ScrewdriverWrenchIconThin as ScrewdriverWrenchIconThinDuotone } from "../static/duotone/s.js";
import { ScrewdriverWrenchIconLight as ScrewdriverWrenchIconLightSharp, ScrewdriverWrenchIconRegular as ScrewdriverWrenchIconRegularSharp, ScrewdriverWrenchIconSolid as ScrewdriverWrenchIconSolidSharp, ScrewdriverWrenchIconThin as ScrewdriverWrenchIconThinSharp } from "../static/sharp/s.js";
import { ScrewdriverWrenchIconLight as ScrewdriverWrenchIconLightSharpDuotone, ScrewdriverWrenchIconRegular as ScrewdriverWrenchIconRegularSharpDuotone, ScrewdriverWrenchIconSolid as ScrewdriverWrenchIconSolidSharpDuotone, ScrewdriverWrenchIconThin as ScrewdriverWrenchIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScrewdriverWrenchIconLightClassic,
    "regular": ScrewdriverWrenchIconRegularClassic,
    "solid": ScrewdriverWrenchIconSolidClassic,
    "thin": ScrewdriverWrenchIconThinClassic,
  },
  "duotone": {
    "default": ScrewdriverWrenchIconDefaultDuotone,
    "light": ScrewdriverWrenchIconLightDuotone,
    "regular": ScrewdriverWrenchIconRegularDuotone,
    "thin": ScrewdriverWrenchIconThinDuotone,
  },
  "sharp": {
    "light": ScrewdriverWrenchIconLightSharp,
    "regular": ScrewdriverWrenchIconRegularSharp,
    "solid": ScrewdriverWrenchIconSolidSharp,
    "thin": ScrewdriverWrenchIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScrewdriverWrenchIconLightSharpDuotone,
    "regular": ScrewdriverWrenchIconRegularSharpDuotone,
    "solid": ScrewdriverWrenchIconSolidSharpDuotone,
    "thin": ScrewdriverWrenchIconThinSharpDuotone,
  },
};

export const ScrewdriverWrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

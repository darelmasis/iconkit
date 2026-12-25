import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandLizardIconLight as HandLizardIconLightClassic, HandLizardIconRegular as HandLizardIconRegularClassic, HandLizardIconSolid as HandLizardIconSolidClassic, HandLizardIconThin as HandLizardIconThinClassic } from "../static/classic/h.js";
import { HandLizardIconLight as HandLizardIconLightDuotone, HandLizardIconRegular as HandLizardIconRegularDuotone, HandLizardIconThin as HandLizardIconThinDuotone } from "../static/duotone/h.js";
import { HandLizardIconLight as HandLizardIconLightSharp, HandLizardIconRegular as HandLizardIconRegularSharp, HandLizardIconSolid as HandLizardIconSolidSharp, HandLizardIconThin as HandLizardIconThinSharp } from "../static/sharp/h.js";
import { HandLizardIconLight as HandLizardIconLightSharpDuotone, HandLizardIconRegular as HandLizardIconRegularSharpDuotone, HandLizardIconThin as HandLizardIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandLizardIconLightClassic,
    "regular": HandLizardIconRegularClassic,
    "solid": HandLizardIconSolidClassic,
    "thin": HandLizardIconThinClassic,
  },
  "duotone": {
    "light": HandLizardIconLightDuotone,
    "regular": HandLizardIconRegularDuotone,
    "thin": HandLizardIconThinDuotone,
  },
  "sharp": {
    "light": HandLizardIconLightSharp,
    "regular": HandLizardIconRegularSharp,
    "solid": HandLizardIconSolidSharp,
    "thin": HandLizardIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandLizardIconLightSharpDuotone,
    "regular": HandLizardIconRegularSharpDuotone,
    "thin": HandLizardIconThinSharpDuotone,
  },
};

export const HandLizardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

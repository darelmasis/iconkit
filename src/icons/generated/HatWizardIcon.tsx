import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HatWizardIconLight as HatWizardIconLightClassic, HatWizardIconRegular as HatWizardIconRegularClassic, HatWizardIconSolid as HatWizardIconSolidClassic, HatWizardIconThin as HatWizardIconThinClassic } from "../static/classic/h.js";
import { HatWizardIconDefault as HatWizardIconDefaultDuotone, HatWizardIconLight as HatWizardIconLightDuotone, HatWizardIconRegular as HatWizardIconRegularDuotone, HatWizardIconThin as HatWizardIconThinDuotone } from "../static/duotone/h.js";
import { HatWizardIconLight as HatWizardIconLightSharp, HatWizardIconRegular as HatWizardIconRegularSharp, HatWizardIconSolid as HatWizardIconSolidSharp, HatWizardIconThin as HatWizardIconThinSharp } from "../static/sharp/h.js";
import { HatWizardIconLight as HatWizardIconLightSharpDuotone, HatWizardIconRegular as HatWizardIconRegularSharpDuotone, HatWizardIconSolid as HatWizardIconSolidSharpDuotone, HatWizardIconThin as HatWizardIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HatWizardIconLightClassic,
    "regular": HatWizardIconRegularClassic,
    "solid": HatWizardIconSolidClassic,
    "thin": HatWizardIconThinClassic,
  },
  "duotone": {
    "default": HatWizardIconDefaultDuotone,
    "light": HatWizardIconLightDuotone,
    "regular": HatWizardIconRegularDuotone,
    "thin": HatWizardIconThinDuotone,
  },
  "sharp": {
    "light": HatWizardIconLightSharp,
    "regular": HatWizardIconRegularSharp,
    "solid": HatWizardIconSolidSharp,
    "thin": HatWizardIconThinSharp,
  },
  "sharp-duotone": {
    "light": HatWizardIconLightSharpDuotone,
    "regular": HatWizardIconRegularSharpDuotone,
    "solid": HatWizardIconSolidSharpDuotone,
    "thin": HatWizardIconThinSharpDuotone,
  },
};

export const HatWizardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

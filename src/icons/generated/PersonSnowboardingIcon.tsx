import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSnowboardingIconLight as PersonSnowboardingIconLightClassic, PersonSnowboardingIconRegular as PersonSnowboardingIconRegularClassic, PersonSnowboardingIconSolid as PersonSnowboardingIconSolidClassic, PersonSnowboardingIconThin as PersonSnowboardingIconThinClassic } from "../static/classic/p.js";
import { PersonSnowboardingIconDefault as PersonSnowboardingIconDefaultDuotone, PersonSnowboardingIconLight as PersonSnowboardingIconLightDuotone, PersonSnowboardingIconRegular as PersonSnowboardingIconRegularDuotone, PersonSnowboardingIconThin as PersonSnowboardingIconThinDuotone } from "../static/duotone/p.js";
import { PersonSnowboardingIconLight as PersonSnowboardingIconLightSharp, PersonSnowboardingIconRegular as PersonSnowboardingIconRegularSharp, PersonSnowboardingIconSolid as PersonSnowboardingIconSolidSharp, PersonSnowboardingIconThin as PersonSnowboardingIconThinSharp } from "../static/sharp/p.js";
import { PersonSnowboardingIconLight as PersonSnowboardingIconLightSharpDuotone, PersonSnowboardingIconRegular as PersonSnowboardingIconRegularSharpDuotone, PersonSnowboardingIconSolid as PersonSnowboardingIconSolidSharpDuotone, PersonSnowboardingIconThin as PersonSnowboardingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSnowboardingIconLightClassic,
    "regular": PersonSnowboardingIconRegularClassic,
    "solid": PersonSnowboardingIconSolidClassic,
    "thin": PersonSnowboardingIconThinClassic,
  },
  "duotone": {
    "default": PersonSnowboardingIconDefaultDuotone,
    "light": PersonSnowboardingIconLightDuotone,
    "regular": PersonSnowboardingIconRegularDuotone,
    "thin": PersonSnowboardingIconThinDuotone,
  },
  "sharp": {
    "light": PersonSnowboardingIconLightSharp,
    "regular": PersonSnowboardingIconRegularSharp,
    "solid": PersonSnowboardingIconSolidSharp,
    "thin": PersonSnowboardingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSnowboardingIconLightSharpDuotone,
    "regular": PersonSnowboardingIconRegularSharpDuotone,
    "solid": PersonSnowboardingIconSolidSharpDuotone,
    "thin": PersonSnowboardingIconThinSharpDuotone,
  },
};

export const PersonSnowboardingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

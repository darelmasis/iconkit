import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonBreastfeedingIconLight as PersonBreastfeedingIconLightClassic, PersonBreastfeedingIconRegular as PersonBreastfeedingIconRegularClassic, PersonBreastfeedingIconSolid as PersonBreastfeedingIconSolidClassic, PersonBreastfeedingIconThin as PersonBreastfeedingIconThinClassic } from "../static/classic/p.js";
import { PersonBreastfeedingIconDefault as PersonBreastfeedingIconDefaultDuotone, PersonBreastfeedingIconLight as PersonBreastfeedingIconLightDuotone, PersonBreastfeedingIconRegular as PersonBreastfeedingIconRegularDuotone, PersonBreastfeedingIconThin as PersonBreastfeedingIconThinDuotone } from "../static/duotone/p.js";
import { PersonBreastfeedingIconLight as PersonBreastfeedingIconLightSharp, PersonBreastfeedingIconRegular as PersonBreastfeedingIconRegularSharp, PersonBreastfeedingIconSolid as PersonBreastfeedingIconSolidSharp, PersonBreastfeedingIconThin as PersonBreastfeedingIconThinSharp } from "../static/sharp/p.js";
import { PersonBreastfeedingIconLight as PersonBreastfeedingIconLightSharpDuotone, PersonBreastfeedingIconRegular as PersonBreastfeedingIconRegularSharpDuotone, PersonBreastfeedingIconSolid as PersonBreastfeedingIconSolidSharpDuotone, PersonBreastfeedingIconThin as PersonBreastfeedingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonBreastfeedingIconLightClassic,
    "regular": PersonBreastfeedingIconRegularClassic,
    "solid": PersonBreastfeedingIconSolidClassic,
    "thin": PersonBreastfeedingIconThinClassic,
  },
  "duotone": {
    "default": PersonBreastfeedingIconDefaultDuotone,
    "light": PersonBreastfeedingIconLightDuotone,
    "regular": PersonBreastfeedingIconRegularDuotone,
    "thin": PersonBreastfeedingIconThinDuotone,
  },
  "sharp": {
    "light": PersonBreastfeedingIconLightSharp,
    "regular": PersonBreastfeedingIconRegularSharp,
    "solid": PersonBreastfeedingIconSolidSharp,
    "thin": PersonBreastfeedingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonBreastfeedingIconLightSharpDuotone,
    "regular": PersonBreastfeedingIconRegularSharpDuotone,
    "solid": PersonBreastfeedingIconSolidSharpDuotone,
    "thin": PersonBreastfeedingIconThinSharpDuotone,
  },
};

export const PersonBreastfeedingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

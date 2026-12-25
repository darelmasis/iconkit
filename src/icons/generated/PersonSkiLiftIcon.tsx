import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSkiLiftIconLight as PersonSkiLiftIconLightClassic, PersonSkiLiftIconRegular as PersonSkiLiftIconRegularClassic, PersonSkiLiftIconSolid as PersonSkiLiftIconSolidClassic, PersonSkiLiftIconThin as PersonSkiLiftIconThinClassic } from "../static/classic/p.js";
import { PersonSkiLiftIconDefault as PersonSkiLiftIconDefaultDuotone, PersonSkiLiftIconLight as PersonSkiLiftIconLightDuotone, PersonSkiLiftIconRegular as PersonSkiLiftIconRegularDuotone, PersonSkiLiftIconThin as PersonSkiLiftIconThinDuotone } from "../static/duotone/p.js";
import { PersonSkiLiftIconLight as PersonSkiLiftIconLightSharp, PersonSkiLiftIconRegular as PersonSkiLiftIconRegularSharp, PersonSkiLiftIconSolid as PersonSkiLiftIconSolidSharp, PersonSkiLiftIconThin as PersonSkiLiftIconThinSharp } from "../static/sharp/p.js";
import { PersonSkiLiftIconLight as PersonSkiLiftIconLightSharpDuotone, PersonSkiLiftIconRegular as PersonSkiLiftIconRegularSharpDuotone, PersonSkiLiftIconSolid as PersonSkiLiftIconSolidSharpDuotone, PersonSkiLiftIconThin as PersonSkiLiftIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSkiLiftIconLightClassic,
    "regular": PersonSkiLiftIconRegularClassic,
    "solid": PersonSkiLiftIconSolidClassic,
    "thin": PersonSkiLiftIconThinClassic,
  },
  "duotone": {
    "default": PersonSkiLiftIconDefaultDuotone,
    "light": PersonSkiLiftIconLightDuotone,
    "regular": PersonSkiLiftIconRegularDuotone,
    "thin": PersonSkiLiftIconThinDuotone,
  },
  "sharp": {
    "light": PersonSkiLiftIconLightSharp,
    "regular": PersonSkiLiftIconRegularSharp,
    "solid": PersonSkiLiftIconSolidSharp,
    "thin": PersonSkiLiftIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSkiLiftIconLightSharpDuotone,
    "regular": PersonSkiLiftIconRegularSharpDuotone,
    "solid": PersonSkiLiftIconSolidSharpDuotone,
    "thin": PersonSkiLiftIconThinSharpDuotone,
  },
};

export const PersonSkiLiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

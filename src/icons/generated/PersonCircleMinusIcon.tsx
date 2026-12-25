import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonCircleMinusIconLight as PersonCircleMinusIconLightClassic, PersonCircleMinusIconRegular as PersonCircleMinusIconRegularClassic, PersonCircleMinusIconSolid as PersonCircleMinusIconSolidClassic, PersonCircleMinusIconThin as PersonCircleMinusIconThinClassic } from "../static/classic/p.js";
import { PersonCircleMinusIconDefault as PersonCircleMinusIconDefaultDuotone, PersonCircleMinusIconLight as PersonCircleMinusIconLightDuotone, PersonCircleMinusIconRegular as PersonCircleMinusIconRegularDuotone, PersonCircleMinusIconThin as PersonCircleMinusIconThinDuotone } from "../static/duotone/p.js";
import { PersonCircleMinusIconLight as PersonCircleMinusIconLightSharp, PersonCircleMinusIconRegular as PersonCircleMinusIconRegularSharp, PersonCircleMinusIconSolid as PersonCircleMinusIconSolidSharp, PersonCircleMinusIconThin as PersonCircleMinusIconThinSharp } from "../static/sharp/p.js";
import { PersonCircleMinusIconLight as PersonCircleMinusIconLightSharpDuotone, PersonCircleMinusIconRegular as PersonCircleMinusIconRegularSharpDuotone, PersonCircleMinusIconSolid as PersonCircleMinusIconSolidSharpDuotone, PersonCircleMinusIconThin as PersonCircleMinusIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonCircleMinusIconLightClassic,
    "regular": PersonCircleMinusIconRegularClassic,
    "solid": PersonCircleMinusIconSolidClassic,
    "thin": PersonCircleMinusIconThinClassic,
  },
  "duotone": {
    "default": PersonCircleMinusIconDefaultDuotone,
    "light": PersonCircleMinusIconLightDuotone,
    "regular": PersonCircleMinusIconRegularDuotone,
    "thin": PersonCircleMinusIconThinDuotone,
  },
  "sharp": {
    "light": PersonCircleMinusIconLightSharp,
    "regular": PersonCircleMinusIconRegularSharp,
    "solid": PersonCircleMinusIconSolidSharp,
    "thin": PersonCircleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonCircleMinusIconLightSharpDuotone,
    "regular": PersonCircleMinusIconRegularSharpDuotone,
    "solid": PersonCircleMinusIconSolidSharpDuotone,
    "thin": PersonCircleMinusIconThinSharpDuotone,
  },
};

export const PersonCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

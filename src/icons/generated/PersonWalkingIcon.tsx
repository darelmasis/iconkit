import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonWalkingIconLight as PersonWalkingIconLightClassic, PersonWalkingIconRegular as PersonWalkingIconRegularClassic, PersonWalkingIconSolid as PersonWalkingIconSolidClassic, PersonWalkingIconThin as PersonWalkingIconThinClassic } from "../static/classic/p.js";
import { PersonWalkingIconDefault as PersonWalkingIconDefaultDuotone, PersonWalkingIconLight as PersonWalkingIconLightDuotone, PersonWalkingIconRegular as PersonWalkingIconRegularDuotone, PersonWalkingIconThin as PersonWalkingIconThinDuotone } from "../static/duotone/p.js";
import { PersonWalkingIconLight as PersonWalkingIconLightSharp, PersonWalkingIconRegular as PersonWalkingIconRegularSharp, PersonWalkingIconSolid as PersonWalkingIconSolidSharp, PersonWalkingIconThin as PersonWalkingIconThinSharp } from "../static/sharp/p.js";
import { PersonWalkingIconLight as PersonWalkingIconLightSharpDuotone, PersonWalkingIconRegular as PersonWalkingIconRegularSharpDuotone, PersonWalkingIconSolid as PersonWalkingIconSolidSharpDuotone, PersonWalkingIconThin as PersonWalkingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonWalkingIconLightClassic,
    "regular": PersonWalkingIconRegularClassic,
    "solid": PersonWalkingIconSolidClassic,
    "thin": PersonWalkingIconThinClassic,
  },
  "duotone": {
    "default": PersonWalkingIconDefaultDuotone,
    "light": PersonWalkingIconLightDuotone,
    "regular": PersonWalkingIconRegularDuotone,
    "thin": PersonWalkingIconThinDuotone,
  },
  "sharp": {
    "light": PersonWalkingIconLightSharp,
    "regular": PersonWalkingIconRegularSharp,
    "solid": PersonWalkingIconSolidSharp,
    "thin": PersonWalkingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonWalkingIconLightSharpDuotone,
    "regular": PersonWalkingIconRegularSharpDuotone,
    "solid": PersonWalkingIconSolidSharpDuotone,
    "thin": PersonWalkingIconThinSharpDuotone,
  },
};

export const PersonWalkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

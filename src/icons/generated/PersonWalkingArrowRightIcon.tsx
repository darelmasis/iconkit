import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonWalkingArrowRightIconLight as PersonWalkingArrowRightIconLightClassic, PersonWalkingArrowRightIconRegular as PersonWalkingArrowRightIconRegularClassic, PersonWalkingArrowRightIconSolid as PersonWalkingArrowRightIconSolidClassic, PersonWalkingArrowRightIconThin as PersonWalkingArrowRightIconThinClassic } from "../static/classic/p.js";
import { PersonWalkingArrowRightIconDefault as PersonWalkingArrowRightIconDefaultDuotone, PersonWalkingArrowRightIconLight as PersonWalkingArrowRightIconLightDuotone, PersonWalkingArrowRightIconRegular as PersonWalkingArrowRightIconRegularDuotone, PersonWalkingArrowRightIconThin as PersonWalkingArrowRightIconThinDuotone } from "../static/duotone/p.js";
import { PersonWalkingArrowRightIconLight as PersonWalkingArrowRightIconLightSharp, PersonWalkingArrowRightIconRegular as PersonWalkingArrowRightIconRegularSharp, PersonWalkingArrowRightIconSolid as PersonWalkingArrowRightIconSolidSharp, PersonWalkingArrowRightIconThin as PersonWalkingArrowRightIconThinSharp } from "../static/sharp/p.js";
import { PersonWalkingArrowRightIconLight as PersonWalkingArrowRightIconLightSharpDuotone, PersonWalkingArrowRightIconRegular as PersonWalkingArrowRightIconRegularSharpDuotone, PersonWalkingArrowRightIconSolid as PersonWalkingArrowRightIconSolidSharpDuotone, PersonWalkingArrowRightIconThin as PersonWalkingArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonWalkingArrowRightIconLightClassic,
    "regular": PersonWalkingArrowRightIconRegularClassic,
    "solid": PersonWalkingArrowRightIconSolidClassic,
    "thin": PersonWalkingArrowRightIconThinClassic,
  },
  "duotone": {
    "default": PersonWalkingArrowRightIconDefaultDuotone,
    "light": PersonWalkingArrowRightIconLightDuotone,
    "regular": PersonWalkingArrowRightIconRegularDuotone,
    "thin": PersonWalkingArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": PersonWalkingArrowRightIconLightSharp,
    "regular": PersonWalkingArrowRightIconRegularSharp,
    "solid": PersonWalkingArrowRightIconSolidSharp,
    "thin": PersonWalkingArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonWalkingArrowRightIconLightSharpDuotone,
    "regular": PersonWalkingArrowRightIconRegularSharpDuotone,
    "solid": PersonWalkingArrowRightIconSolidSharpDuotone,
    "thin": PersonWalkingArrowRightIconThinSharpDuotone,
  },
};

export const PersonWalkingArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

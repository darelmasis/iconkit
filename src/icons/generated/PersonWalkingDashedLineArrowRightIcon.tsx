import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonWalkingDashedLineArrowRightIconLight as PersonWalkingDashedLineArrowRightIconLightClassic, PersonWalkingDashedLineArrowRightIconRegular as PersonWalkingDashedLineArrowRightIconRegularClassic, PersonWalkingDashedLineArrowRightIconSolid as PersonWalkingDashedLineArrowRightIconSolidClassic, PersonWalkingDashedLineArrowRightIconThin as PersonWalkingDashedLineArrowRightIconThinClassic } from "../static/classic/p.js";
import { PersonWalkingDashedLineArrowRightIconDefault as PersonWalkingDashedLineArrowRightIconDefaultDuotone, PersonWalkingDashedLineArrowRightIconLight as PersonWalkingDashedLineArrowRightIconLightDuotone, PersonWalkingDashedLineArrowRightIconRegular as PersonWalkingDashedLineArrowRightIconRegularDuotone, PersonWalkingDashedLineArrowRightIconThin as PersonWalkingDashedLineArrowRightIconThinDuotone } from "../static/duotone/p.js";
import { PersonWalkingDashedLineArrowRightIconLight as PersonWalkingDashedLineArrowRightIconLightSharp, PersonWalkingDashedLineArrowRightIconRegular as PersonWalkingDashedLineArrowRightIconRegularSharp, PersonWalkingDashedLineArrowRightIconSolid as PersonWalkingDashedLineArrowRightIconSolidSharp, PersonWalkingDashedLineArrowRightIconThin as PersonWalkingDashedLineArrowRightIconThinSharp } from "../static/sharp/p.js";
import { PersonWalkingDashedLineArrowRightIconLight as PersonWalkingDashedLineArrowRightIconLightSharpDuotone, PersonWalkingDashedLineArrowRightIconRegular as PersonWalkingDashedLineArrowRightIconRegularSharpDuotone, PersonWalkingDashedLineArrowRightIconSolid as PersonWalkingDashedLineArrowRightIconSolidSharpDuotone, PersonWalkingDashedLineArrowRightIconThin as PersonWalkingDashedLineArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonWalkingDashedLineArrowRightIconLightClassic,
    "regular": PersonWalkingDashedLineArrowRightIconRegularClassic,
    "solid": PersonWalkingDashedLineArrowRightIconSolidClassic,
    "thin": PersonWalkingDashedLineArrowRightIconThinClassic,
  },
  "duotone": {
    "default": PersonWalkingDashedLineArrowRightIconDefaultDuotone,
    "light": PersonWalkingDashedLineArrowRightIconLightDuotone,
    "regular": PersonWalkingDashedLineArrowRightIconRegularDuotone,
    "thin": PersonWalkingDashedLineArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": PersonWalkingDashedLineArrowRightIconLightSharp,
    "regular": PersonWalkingDashedLineArrowRightIconRegularSharp,
    "solid": PersonWalkingDashedLineArrowRightIconSolidSharp,
    "thin": PersonWalkingDashedLineArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonWalkingDashedLineArrowRightIconLightSharpDuotone,
    "regular": PersonWalkingDashedLineArrowRightIconRegularSharpDuotone,
    "solid": PersonWalkingDashedLineArrowRightIconSolidSharpDuotone,
    "thin": PersonWalkingDashedLineArrowRightIconThinSharpDuotone,
  },
};

export const PersonWalkingDashedLineArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

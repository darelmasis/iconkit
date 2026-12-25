import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonWalkingArrowLoopLeftIconLight as PersonWalkingArrowLoopLeftIconLightClassic, PersonWalkingArrowLoopLeftIconRegular as PersonWalkingArrowLoopLeftIconRegularClassic, PersonWalkingArrowLoopLeftIconSolid as PersonWalkingArrowLoopLeftIconSolidClassic, PersonWalkingArrowLoopLeftIconThin as PersonWalkingArrowLoopLeftIconThinClassic } from "../static/classic/p.js";
import { PersonWalkingArrowLoopLeftIconDefault as PersonWalkingArrowLoopLeftIconDefaultDuotone, PersonWalkingArrowLoopLeftIconLight as PersonWalkingArrowLoopLeftIconLightDuotone, PersonWalkingArrowLoopLeftIconRegular as PersonWalkingArrowLoopLeftIconRegularDuotone, PersonWalkingArrowLoopLeftIconThin as PersonWalkingArrowLoopLeftIconThinDuotone } from "../static/duotone/p.js";
import { PersonWalkingArrowLoopLeftIconLight as PersonWalkingArrowLoopLeftIconLightSharp, PersonWalkingArrowLoopLeftIconRegular as PersonWalkingArrowLoopLeftIconRegularSharp, PersonWalkingArrowLoopLeftIconSolid as PersonWalkingArrowLoopLeftIconSolidSharp, PersonWalkingArrowLoopLeftIconThin as PersonWalkingArrowLoopLeftIconThinSharp } from "../static/sharp/p.js";
import { PersonWalkingArrowLoopLeftIconLight as PersonWalkingArrowLoopLeftIconLightSharpDuotone, PersonWalkingArrowLoopLeftIconRegular as PersonWalkingArrowLoopLeftIconRegularSharpDuotone, PersonWalkingArrowLoopLeftIconSolid as PersonWalkingArrowLoopLeftIconSolidSharpDuotone, PersonWalkingArrowLoopLeftIconThin as PersonWalkingArrowLoopLeftIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonWalkingArrowLoopLeftIconLightClassic,
    "regular": PersonWalkingArrowLoopLeftIconRegularClassic,
    "solid": PersonWalkingArrowLoopLeftIconSolidClassic,
    "thin": PersonWalkingArrowLoopLeftIconThinClassic,
  },
  "duotone": {
    "default": PersonWalkingArrowLoopLeftIconDefaultDuotone,
    "light": PersonWalkingArrowLoopLeftIconLightDuotone,
    "regular": PersonWalkingArrowLoopLeftIconRegularDuotone,
    "thin": PersonWalkingArrowLoopLeftIconThinDuotone,
  },
  "sharp": {
    "light": PersonWalkingArrowLoopLeftIconLightSharp,
    "regular": PersonWalkingArrowLoopLeftIconRegularSharp,
    "solid": PersonWalkingArrowLoopLeftIconSolidSharp,
    "thin": PersonWalkingArrowLoopLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonWalkingArrowLoopLeftIconLightSharpDuotone,
    "regular": PersonWalkingArrowLoopLeftIconRegularSharpDuotone,
    "solid": PersonWalkingArrowLoopLeftIconSolidSharpDuotone,
    "thin": PersonWalkingArrowLoopLeftIconThinSharpDuotone,
  },
};

export const PersonWalkingArrowLoopLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

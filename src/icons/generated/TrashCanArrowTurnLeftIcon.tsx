import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashCanArrowTurnLeftIconLight as TrashCanArrowTurnLeftIconLightClassic, TrashCanArrowTurnLeftIconRegular as TrashCanArrowTurnLeftIconRegularClassic, TrashCanArrowTurnLeftIconSolid as TrashCanArrowTurnLeftIconSolidClassic, TrashCanArrowTurnLeftIconThin as TrashCanArrowTurnLeftIconThinClassic } from "../static/classic/t.js";
import { TrashCanArrowTurnLeftIconDefault as TrashCanArrowTurnLeftIconDefaultDuotone, TrashCanArrowTurnLeftIconLight as TrashCanArrowTurnLeftIconLightDuotone, TrashCanArrowTurnLeftIconRegular as TrashCanArrowTurnLeftIconRegularDuotone, TrashCanArrowTurnLeftIconThin as TrashCanArrowTurnLeftIconThinDuotone } from "../static/duotone/t.js";
import { TrashCanArrowTurnLeftIconLight as TrashCanArrowTurnLeftIconLightSharp, TrashCanArrowTurnLeftIconRegular as TrashCanArrowTurnLeftIconRegularSharp, TrashCanArrowTurnLeftIconSolid as TrashCanArrowTurnLeftIconSolidSharp, TrashCanArrowTurnLeftIconThin as TrashCanArrowTurnLeftIconThinSharp } from "../static/sharp/t.js";
import { TrashCanArrowTurnLeftIconLight as TrashCanArrowTurnLeftIconLightSharpDuotone, TrashCanArrowTurnLeftIconRegular as TrashCanArrowTurnLeftIconRegularSharpDuotone, TrashCanArrowTurnLeftIconSolid as TrashCanArrowTurnLeftIconSolidSharpDuotone, TrashCanArrowTurnLeftIconThin as TrashCanArrowTurnLeftIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashCanArrowTurnLeftIconLightClassic,
    "regular": TrashCanArrowTurnLeftIconRegularClassic,
    "solid": TrashCanArrowTurnLeftIconSolidClassic,
    "thin": TrashCanArrowTurnLeftIconThinClassic,
  },
  "duotone": {
    "default": TrashCanArrowTurnLeftIconDefaultDuotone,
    "light": TrashCanArrowTurnLeftIconLightDuotone,
    "regular": TrashCanArrowTurnLeftIconRegularDuotone,
    "thin": TrashCanArrowTurnLeftIconThinDuotone,
  },
  "sharp": {
    "light": TrashCanArrowTurnLeftIconLightSharp,
    "regular": TrashCanArrowTurnLeftIconRegularSharp,
    "solid": TrashCanArrowTurnLeftIconSolidSharp,
    "thin": TrashCanArrowTurnLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashCanArrowTurnLeftIconLightSharpDuotone,
    "regular": TrashCanArrowTurnLeftIconRegularSharpDuotone,
    "solid": TrashCanArrowTurnLeftIconSolidSharpDuotone,
    "thin": TrashCanArrowTurnLeftIconThinSharpDuotone,
  },
};

export const TrashCanArrowTurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashArrowTurnLeftIconLight as TrashArrowTurnLeftIconLightClassic, TrashArrowTurnLeftIconRegular as TrashArrowTurnLeftIconRegularClassic, TrashArrowTurnLeftIconSolid as TrashArrowTurnLeftIconSolidClassic, TrashArrowTurnLeftIconThin as TrashArrowTurnLeftIconThinClassic } from "../static/classic/t.js";
import { TrashArrowTurnLeftIconDefault as TrashArrowTurnLeftIconDefaultDuotone, TrashArrowTurnLeftIconLight as TrashArrowTurnLeftIconLightDuotone, TrashArrowTurnLeftIconRegular as TrashArrowTurnLeftIconRegularDuotone, TrashArrowTurnLeftIconThin as TrashArrowTurnLeftIconThinDuotone } from "../static/duotone/t.js";
import { TrashArrowTurnLeftIconLight as TrashArrowTurnLeftIconLightSharp, TrashArrowTurnLeftIconRegular as TrashArrowTurnLeftIconRegularSharp, TrashArrowTurnLeftIconSolid as TrashArrowTurnLeftIconSolidSharp, TrashArrowTurnLeftIconThin as TrashArrowTurnLeftIconThinSharp } from "../static/sharp/t.js";
import { TrashArrowTurnLeftIconLight as TrashArrowTurnLeftIconLightSharpDuotone, TrashArrowTurnLeftIconRegular as TrashArrowTurnLeftIconRegularSharpDuotone, TrashArrowTurnLeftIconSolid as TrashArrowTurnLeftIconSolidSharpDuotone, TrashArrowTurnLeftIconThin as TrashArrowTurnLeftIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashArrowTurnLeftIconLightClassic,
    "regular": TrashArrowTurnLeftIconRegularClassic,
    "solid": TrashArrowTurnLeftIconSolidClassic,
    "thin": TrashArrowTurnLeftIconThinClassic,
  },
  "duotone": {
    "default": TrashArrowTurnLeftIconDefaultDuotone,
    "light": TrashArrowTurnLeftIconLightDuotone,
    "regular": TrashArrowTurnLeftIconRegularDuotone,
    "thin": TrashArrowTurnLeftIconThinDuotone,
  },
  "sharp": {
    "light": TrashArrowTurnLeftIconLightSharp,
    "regular": TrashArrowTurnLeftIconRegularSharp,
    "solid": TrashArrowTurnLeftIconSolidSharp,
    "thin": TrashArrowTurnLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashArrowTurnLeftIconLightSharpDuotone,
    "regular": TrashArrowTurnLeftIconRegularSharpDuotone,
    "solid": TrashArrowTurnLeftIconSolidSharpDuotone,
    "thin": TrashArrowTurnLeftIconThinSharpDuotone,
  },
};

export const TrashArrowTurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
